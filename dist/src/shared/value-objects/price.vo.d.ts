export declare class Price {
    private readonly _amount;
    private readonly _currency;
    private constructor();
    static create(amount: number, currency: string): Price;
    get amount(): number;
    get currency(): string;
    equals(other: Price): boolean;
    toString(): string;
    toJSON(): {
        amount: number;
        currency: string;
    };
    static fromJSON(data: {
        amount: number;
        currency: string;
    }): Price;
    private validateAmount;
    private validateCurrency;
}
