export declare class EventClientDto {
    readonly id: string;
    readonly title: string;
    readonly slug: string;
    readonly startsAt?: Date | undefined;
    readonly venueId?: string | undefined;
    readonly artistIds: string[];
    constructor(id: string, title: string, slug: string, startsAt?: Date | undefined, venueId?: string | undefined, artistIds?: string[]);
}
