"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Price = void 0;
class Price {
    _amount;
    _currency;
    constructor(_amount, _currency) {
        this._amount = _amount;
        this._currency = _currency;
        this.validateAmount(_amount);
        this.validateCurrency(_currency);
    }
    static create(amount, currency) {
        return new Price(amount, currency);
    }
    get amount() {
        return this._amount;
    }
    get currency() {
        return this._currency;
    }
    equals(other) {
        return this._amount === other._amount && this._currency === other._currency;
    }
    toString() {
        return `${this._amount} ${this._currency}`;
    }
    toJSON() {
        return {
            amount: this._amount,
            currency: this._currency,
        };
    }
    static fromJSON(data) {
        return Price.create(data.amount, data.currency);
    }
    validateAmount(amount) {
        if (typeof amount !== 'number' || isNaN(amount)) {
            throw new Error('Price amount must be a valid number');
        }
        if (amount < 0) {
            throw new Error('Price amount cannot be negative');
        }
        if (Number(amount.toFixed(2)) !== amount) {
            throw new Error('Price amount cannot have more than 2 decimal places');
        }
    }
    validateCurrency(currency) {
        if (!currency || typeof currency !== 'string') {
            throw new Error('Currency is required and must be a string');
        }
        if (!/^[A-Z]{3}$/.test(currency.trim())) {
            throw new Error('Currency must be a valid 3-letter ISO currency code (e.g., USD, EUR, GBP)');
        }
    }
}
exports.Price = Price;
//# sourceMappingURL=price.vo.js.map