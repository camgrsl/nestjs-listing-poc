import { Uuid } from '@/shared/value-objects/uuid.vo';
import { TicketAggregate } from '@/listing/domain/aggregates/ticket.aggregate';
export interface TicketRepository {
    save(ticket: TicketAggregate): Promise<void>;
    findById(id: Uuid): Promise<TicketAggregate | null>;
    findByEventId(eventId: Uuid): Promise<TicketAggregate[]>;
    findByType(type: string): Promise<TicketAggregate[]>;
    findByPriceRange(minPrice: number, maxPrice: number, currency: string): Promise<TicketAggregate[]>;
    findMany(criteria?: TicketSearchCriteria): Promise<TicketAggregate[]>;
    delete(id: Uuid): Promise<void>;
    exists(id: Uuid): Promise<boolean>;
}
export interface TicketSearchCriteria {
    eventId?: Uuid;
    type?: string;
    minPrice?: number;
    maxPrice?: number;
    currency?: string;
    status?: import('../value-objects/ticket-status.vo').TicketStatus;
    sellerId?: Uuid;
    buyerId?: Uuid;
    onlyReasonablyPriced?: boolean;
    limit?: number;
    offset?: number;
}
export declare const TICKET_REPOSITORY: unique symbol;
