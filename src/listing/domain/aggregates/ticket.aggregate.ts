import { AggregateRoot } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { Price } from '@/shared/value-objects/price.vo';
import { TicketStatus } from '@/listing/domain/value-objects/ticket-status.vo';
import { TicketCreatedEvent } from '@/listing/domain/events/ticket-created.event';
import { TicketListedEvent } from '@/listing/domain/events/ticket-listed.event';
import { TicketSoldEvent } from '@/listing/domain/events/ticket-sold.event';

export class TicketAggregate extends AggregateRoot {
  private constructor(
    private readonly id: Uuid,
    private readonly eventId: Uuid,
    private readonly type: string,
    private readonly faceValue: Price,
    private readonly listingPrice: Price,
    private readonly currency: string,
    private status: TicketStatus = TicketStatus.UPLOADED,
    private readonly sellerId: Uuid,
    private buyerId?: Uuid,
  ) {
    super();
  }

  static create(
    id: Uuid,
    eventId: Uuid,
    type: string,
    faceValue: Price,
    listingPrice: Price,
    currency: string,
    sellerId: Uuid,
  ): TicketAggregate {
    if (!type?.trim()) {
      throw new Error('Ticket type is required');
    }

    if (!currency?.trim()) {
      throw new Error('Currency is required');
    }

    if (faceValue.currency !== currency) {
      throw new Error('Face value currency must match ticket currency');
    }

    if (listingPrice.currency !== currency) {
      throw new Error('Listing price currency must match ticket currency');
    }

    if (listingPrice.amount > faceValue.amount * 10) {
      throw new Error('Listing price cannot exceed 10x the face value');
    }

    const trimmedType = type.trim();
    
    const ticket = new TicketAggregate(
      id,
      eventId,
      trimmedType,
      faceValue,
      listingPrice,
      currency.trim().toUpperCase(),
      TicketStatus.UPLOADED,
      sellerId,
    );

    ticket.apply(new TicketCreatedEvent(
      id,
      eventId,
      trimmedType,
      faceValue,
      listingPrice,
      currency.trim().toUpperCase(),
      sellerId,
    ));

    return ticket;
  }

  /**
   * Reconstruct aggregate from persistence
   */
  static fromPersistence(
    id: Uuid,
    eventId: Uuid,
    type: string,
    faceValue: Price,
    listingPrice: Price,
    currency: string,
    sellerId: Uuid,
    status?: TicketStatus,
    buyerId?: Uuid,
  ): TicketAggregate {
    return new TicketAggregate(
      id, 
      eventId, 
      type, 
      faceValue, 
      listingPrice, 
      currency,
      status || TicketStatus.UPLOADED,
      sellerId,
      buyerId
    );
  }

  getId(): Uuid {
    return this.id;
  }

  getEventId(): Uuid {
    return this.eventId;
  }

  getType(): string {
    return this.type;
  }

  getFaceValue(): Price {
    return this.faceValue;
  }

  getListingPrice(): Price {
    return this.listingPrice;
  }

  getCurrency(): string {
    return this.currency;
  }

  getStatus(): TicketStatus {
    return this.status;
  }

  getSellerId(): Uuid {
    return this.sellerId;
  }

  getBuyerId(): Uuid | undefined {
    return this.buyerId;
  }

  isReasonablyPriced(): boolean {
    return this.listingPrice.amount <= this.faceValue.amount * 2;
  }

  getMarkupPercentage(): number {
    if (this.faceValue.amount === 0) {
      return 0;
    }
    return ((this.listingPrice.amount - this.faceValue.amount) / this.faceValue.amount) * 100;
  }

  /**
   * Transition guard: Check if ticket can be listed
   */
  private canList(): boolean {
    return this.status.canTransitionTo(TicketStatus.LISTED);
  }

  /**
   * Transition guard: Check if ticket can be sold
   */
  private canSell(): boolean {
    return this.status.canTransitionTo(TicketStatus.SOLD);
  }

  /**
   * List the ticket (uploaded -> listed)
   */
  list(): void {
    if (!this.canList()) {
      throw new Error(`Cannot list ticket in ${this.status.value} status`);
    }

    this.status = TicketStatus.LISTED;
    this.apply(new TicketListedEvent(
      this.id, 
      this.eventId, 
      this.type, 
      this.faceValue, 
      this.listingPrice, 
      this.currency, 
      this.sellerId
    ));
  }

  /**
   * Sell the ticket (listed -> sold)
   */
  sell(buyerId: Uuid, soldPrice?: Price): void {
    if (!this.canSell()) {
      throw new Error(`Cannot sell ticket in ${this.status.value} status`);
    }

    // Use listing price if no sold price provided
    const finalPrice = soldPrice || this.listingPrice;

    // Validate sold price currency matches ticket currency
    if (finalPrice.currency !== this.currency) {
      throw new Error('Sold price currency must match ticket currency');
    }

    this.status = TicketStatus.SOLD;
    this.buyerId = buyerId;

    this.apply(new TicketSoldEvent(
      this.id,
      this.eventId,
      buyerId,
      this.sellerId,
      finalPrice
    ));
  }

  /**
   * Get available actions based on current state
   */
  getAvailableActions(): string[] {
    const actions: string[] = [];
    
    if (this.canList()) actions.push('list');
    if (this.canSell()) actions.push('sell');
    
    return actions;
  }

  /**
   * Check if ticket has been sold
   */
  hasBuyer(): boolean {
    return this.buyerId !== undefined;
  }

  /**
   * Check if a specific user is the seller of this ticket
   */
  isSellerUser(userId: Uuid): boolean {
    return this.sellerId.equals(userId);
  }

  /**
   * Check if a specific user is the buyer of this ticket
   */
  isBuyerUser(userId: Uuid): boolean {
    return this.buyerId?.equals(userId) ?? false;
  }

  /**
   * Check if a specific user owns this ticket (either as seller or buyer)
   */
  isOwnedByUser(userId: Uuid): boolean {
    return this.isSellerUser(userId) || this.isBuyerUser(userId);
  }
}
