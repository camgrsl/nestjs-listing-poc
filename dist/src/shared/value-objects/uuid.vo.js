"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Uuid = void 0;
const crypto_1 = require("crypto");
class Uuid {
    _value;
    constructor(_value) {
        this._value = _value;
    }
    static create(value) {
        if (!value?.trim()) {
            throw new Error('UUID value cannot be empty');
        }
        if (!this.isValidUuid(value)) {
            throw new Error(`Invalid UUID format: ${value}`);
        }
        return new Uuid(value);
    }
    static generate() {
        const value = (0, crypto_1.randomUUID)();
        return new Uuid(value);
    }
    static isValidUuid(value) {
        return /^[0-9a-f-]{36}$/i.test(value);
    }
    get value() {
        return this._value;
    }
    equals(other) {
        return this._value === other._value;
    }
    toString() {
        return this._value;
    }
}
exports.Uuid = Uuid;
//# sourceMappingURL=uuid.vo.js.map