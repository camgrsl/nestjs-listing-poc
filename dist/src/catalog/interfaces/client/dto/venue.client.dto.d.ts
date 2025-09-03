export declare class VenueClientDto {
    readonly id: string;
    readonly name: string;
    readonly address?: string | undefined;
    readonly city?: string | undefined;
    readonly capacity?: number | undefined;
    readonly countryCode?: string | undefined;
    constructor(id: string, name: string, address?: string | undefined, city?: string | undefined, capacity?: number | undefined, countryCode?: string | undefined);
}
