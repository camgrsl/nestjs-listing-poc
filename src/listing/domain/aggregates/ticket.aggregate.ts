import { AggregateRoot } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { Price } from '@/shared/value-objects/price.vo';
import { TicketStatus } from '@/listing/domain/value-objects/ticket-status.vo';
import { TicketCreatedEvent } from '@/listing/domain/events/ticket-created.event';
import { TicketListedEvent } from '@/listing/domain/events/ticket-listed.event';
import { TicketSoldEvent } from '@/listing/domain/events/ticket-sold.event';

export class TicketAggregate extends AggregateRoot {
  private constructor(
    private readonly _id: Uuid,
    private readonly _eventId: Uuid,
    private readonly _type: string,
    private readonly _faceValue: Price,
    private readonly _listingPrice: Price,
    private readonly _currency: string,
    private _status: TicketStatus = TicketStatus.UPLOADED,
    private readonly _sellerId: Uuid,
    private _buyerId?: Uuid,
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

  // Getters
  get id(): Uuid {
    return this._id;
  }

  get eventId(): Uuid {
    return this._eventId;
  }

  get type(): string {
    return this._type;
  }

  get faceValue(): Price {
    return this._faceValue;
  }

  get listingPrice(): Price {
    return this._listingPrice;
  }

  get currency(): string {
    return this._currency;
  }

  get status(): TicketStatus {
    return this._status;
  }



  get sellerId(): Uuid {
    return this._sellerId;
  }

  get buyerId(): Uuid | undefined {
    return this._buyerId;
  }

  isReasonablyPriced(): boolean {
    return this._listingPrice.amount <= this._faceValue.amount * 2;
  }

  getMarkupPercentage(): number {
    if (this._faceValue.amount === 0) {
      return 0;
    }
    return ((this._listingPrice.amount - this._faceValue.amount) / this._faceValue.amount) * 100;
  }

  // State Machine Methods

  /**
   * Transition guard: Check if ticket can be listed
   */
  private canList(): boolean {
    return this._status.canTransitionTo(TicketStatus.LISTED);
  }

  /**
   * Transition guard: Check if ticket can be sold
   */
  private canSell(): boolean {
    return this._status.canTransitionTo(TicketStatus.SOLD);
  }

  /**
   * List the ticket (uploaded -> listed)
   */
  list(): void {
    if (!this.canList()) {
      throw new Error(`Cannot list ticket in ${this._status.value} status`);
    }

    this._status = TicketStatus.LISTED;
    this.apply(new TicketListedEvent(
      this._id, 
      this._eventId, 
      this._type, 
      this._faceValue, 
      this._listingPrice, 
      this._currency, 
      this._sellerId
    ));
  }

  /**
   * Sell the ticket (listed -> sold)
   */
  sell(buyerId: Uuid, soldPrice?: Price): void {
    if (!this.canSell()) {
      throw new Error(`Cannot sell ticket in ${this._status.value} status`);
    }

    // Use listing price if no sold price provided
    const finalPrice = soldPrice || this._listingPrice;

    // Validate sold price currency matches ticket currency
    if (finalPrice.currency !== this._currency) {
      throw new Error('Sold price currency must match ticket currency');
    }

    this._status = TicketStatus.SOLD;
    this._buyerId = buyerId;

    this.apply(new TicketSoldEvent(
      this._id,
      this._eventId,
      buyerId,
      this._sellerId,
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
    return this._buyerId !== undefined;
  }

  /**
   * Check if a specific user is the seller of this ticket
   */
  isSellerUser(userId: Uuid): boolean {
    return this._sellerId.equals(userId);
  }

  /**
   * Check if a specific user is the buyer of this ticket
   */
  isBuyerUser(userId: Uuid): boolean {
    return this._buyerId?.equals(userId) ?? false;
  }

  /**
   * Check if a specific user owns this ticket (either as seller or buyer)
   */
  isOwnedByUser(userId: Uuid): boolean {
    return this.isSellerUser(userId) || this.isBuyerUser(userId);
  }
}
