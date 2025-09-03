"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TicketStatus = void 0;
class TicketStatus {
    _value;
    static VALID_STATUSES = [
        'uploaded',
        'listed',
        'sold'
    ];
    static TRANSITIONS = {
        uploaded: ['listed'],
        listed: ['sold'],
        sold: []
    };
    static UPLOADED = new TicketStatus('uploaded');
    static LISTED = new TicketStatus('listed');
    static SOLD = new TicketStatus('sold');
    constructor(_value) {
        this._value = _value;
        if (!TicketStatus.VALID_STATUSES.includes(_value)) {
            throw new Error(`Invalid ticket status: ${_value}`);
        }
    }
    static create(value) {
        const normalizedValue = value.toLowerCase().trim();
        if (!TicketStatus.VALID_STATUSES.includes(normalizedValue)) {
            throw new Error(`Invalid ticket status: ${value}. Valid statuses are: ${TicketStatus.VALID_STATUSES.join(', ')}`);
        }
        return new TicketStatus(normalizedValue);
    }
    get value() {
        return this._value;
    }
    canTransitionTo(targetStatus) {
        return TicketStatus.TRANSITIONS[this._value].includes(targetStatus._value);
    }
    getValidTransitions() {
        return TicketStatus.TRANSITIONS[this._value].map(status => TicketStatus.create(status));
    }
    equals(other) {
        return this._value === other._value;
    }
    isUploaded() {
        return this._value === 'uploaded';
    }
    isListed() {
        return this._value === 'listed';
    }
    isSold() {
        return this._value === 'sold';
    }
    isAvailable() {
        return this._value === 'listed';
    }
    isFinal() {
        return this.isSold();
    }
    toString() {
        return this._value;
    }
    toJSON() {
        return {
            status: this._value
        };
    }
    static fromJSON(data) {
        return TicketStatus.create(data.status);
    }
}
exports.TicketStatus = TicketStatus;
//# sourceMappingURL=ticket-status.vo.js.map