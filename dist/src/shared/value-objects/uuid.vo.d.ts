export declare class Uuid {
    private readonly _value;
    private constructor();
    static create(value: string): Uuid;
    static generate(): Uuid;
    private static isValidUuid;
    get value(): string;
    equals(other: Uuid): boolean;
    toString(): string;
}
