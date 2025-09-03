export class TicketStatus {
  public static readonly VALID_STATUSES = [
    'uploaded',
    'listed', 
    'sold'
  ] as const;

  private static readonly TRANSITIONS: Record<TicketStatusType, TicketStatusType[]> = {
    uploaded: ['listed'],
    listed: ['sold'],
    sold: []
  };

  public static readonly UPLOADED = new TicketStatus('uploaded');
  public static readonly LISTED = new TicketStatus('listed');
  public static readonly SOLD = new TicketStatus('sold');

  private constructor(private readonly _value: TicketStatusType) {
    if (!TicketStatus.VALID_STATUSES.includes(_value)) {
      throw new Error(`Invalid ticket status: ${_value}`);
    }
  }

  static create(value: string): TicketStatus {
    const normalizedValue = value.toLowerCase().trim();
    
    if (!TicketStatus.VALID_STATUSES.includes(normalizedValue as TicketStatusType)) {
      throw new Error(`Invalid ticket status: ${value}. Valid statuses are: ${TicketStatus.VALID_STATUSES.join(', ')}`);
    }

    return new TicketStatus(normalizedValue as TicketStatusType);
  }

  get value(): TicketStatusType {
    return this._value;
  }

  canTransitionTo(targetStatus: TicketStatus): boolean {
    return TicketStatus.TRANSITIONS[this._value].includes(targetStatus._value);
  }

  getValidTransitions(): TicketStatus[] {
    return TicketStatus.TRANSITIONS[this._value].map(status => TicketStatus.create(status));
  }

  equals(other: TicketStatus): boolean {
    return this._value === other._value;
  }

  isUploaded(): boolean {
    return this._value === 'uploaded';
  }

  isListed(): boolean {
    return this._value === 'listed';
  }



  isSold(): boolean {
    return this._value === 'sold';
  }

  isAvailable(): boolean {
    return this._value === 'listed';
  }

  isFinal(): boolean {
    return this.isSold();
  }

  toString(): string {
    return this._value;
  }

  toJSON(): { status: string } {
    return {
      status: this._value
    };
  }

  static fromJSON(data: { status: string }): TicketStatus {
    return TicketStatus.create(data.status);
  }
}

export type TicketStatusType = typeof TicketStatus.VALID_STATUSES[number];
