/**
 * Price Value Object
 * 
 * Represents a monetary amount with currency.
 * Immutable value object that ensures price validity.
 */
export class Price {
  private constructor(
    private readonly _amount: number,
    private readonly _currency: string,
  ) {
    this.validateAmount(_amount);
    this.validateCurrency(_currency);
  }

  static create(amount: number, currency: string): Price {
    return new Price(amount, currency);
  }

  get amount(): number {
    return this._amount;
  }

  get currency(): string {
    return this._currency;
  }

  /**
   * Check if this price equals another price
   */
  equals(other: Price): boolean {
    return this._amount === other._amount && this._currency === other._currency;
  }

  /**
   * Convert to string representation
   */
  toString(): string {
    return `${this._amount} ${this._currency}`;
  }

  /**
   * Convert to plain object for serialization
   */
  toJSON(): { amount: number; currency: string } {
    return {
      amount: this._amount,
      currency: this._currency,
    };
  }

  /**
   * Create Price from plain object
   */
  static fromJSON(data: { amount: number; currency: string }): Price {
    return Price.create(data.amount, data.currency);
  }

  private validateAmount(amount: number): void {
    if (typeof amount !== 'number' || isNaN(amount)) {
      throw new Error('Price amount must be a valid number');
    }
    if (amount < 0) {
      throw new Error('Price amount cannot be negative');
    }
    // Check for reasonable precision (2 decimal places for most currencies)
    if (Number(amount.toFixed(2)) !== amount) {
      throw new Error('Price amount cannot have more than 2 decimal places');
    }
  }

  private validateCurrency(currency: string): void {
    if (!currency || typeof currency !== 'string') {
      throw new Error('Currency is required and must be a string');
    }
    // Basic currency code validation (3 uppercase letters)
    if (!/^[A-Z]{3}$/.test(currency.trim())) {
      throw new Error('Currency must be a valid 3-letter ISO currency code (e.g., USD, EUR, GBP)');
    }
  }
}
