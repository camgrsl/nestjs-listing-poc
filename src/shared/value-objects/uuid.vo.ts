import { randomUUID } from 'crypto';

export class Uuid {
  private constructor(private readonly _value: string) {}

  static create(value: string): Uuid {
    if (!value?.trim()) {
      throw new Error('UUID value cannot be empty');
    }

    if (!this.isValidUuid(value)) {
      throw new Error(`Invalid UUID format: ${value}`);
    }

    return new Uuid(value);
  }

  static generate(): Uuid {
    const value = randomUUID();
    return new Uuid(value);
  }

  private static isValidUuid(value: string): boolean {
    return /^[0-9a-f-]{36}$/i.test(value);
  }

  get value(): string {
    return this._value;
  }

  equals(other: Uuid): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
