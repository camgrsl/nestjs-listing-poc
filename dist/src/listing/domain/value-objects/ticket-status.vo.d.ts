export declare class TicketStatus {
    private readonly _value;
    static readonly VALID_STATUSES: readonly ["uploaded", "listed", "sold"];
    private static readonly TRANSITIONS;
    static readonly UPLOADED: TicketStatus;
    static readonly LISTED: TicketStatus;
    static readonly SOLD: TicketStatus;
    private constructor();
    static create(value: string): TicketStatus;
    get value(): TicketStatusType;
    canTransitionTo(targetStatus: TicketStatus): boolean;
    getValidTransitions(): TicketStatus[];
    equals(other: TicketStatus): boolean;
    isUploaded(): boolean;
    isListed(): boolean;
    isSold(): boolean;
    isAvailable(): boolean;
    isFinal(): boolean;
    toString(): string;
    toJSON(): {
        status: string;
    };
    static fromJSON(data: {
        status: string;
    }): TicketStatus;
}
export type TicketStatusType = typeof TicketStatus.VALID_STATUSES[number];
