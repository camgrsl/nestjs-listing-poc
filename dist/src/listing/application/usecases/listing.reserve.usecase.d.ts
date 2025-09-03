import type { ListingRepository } from '@/listing/domain/repositories/listing.repo';
import type { ListingLockPort } from '@/listing/application/ports/listing-lock.port';
export interface ReserveListingCommand {
    listingId: string;
    customerId: string;
    durationMinutes?: number;
}
export interface ReserveListingResult {
    success: boolean;
    listingId: string;
    customerId: string;
    lockTTL?: number;
    message?: string;
}
export declare class ReserveListingUseCase {
    private readonly listingRepository;
    private readonly listingLockPort;
    constructor(listingRepository: ListingRepository, listingLockPort: ListingLockPort);
    execute(command: ReserveListingCommand): Promise<ReserveListingResult>;
}
