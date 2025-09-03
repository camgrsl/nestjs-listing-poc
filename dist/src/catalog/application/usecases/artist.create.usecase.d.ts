import type { ArtistRepository } from '@/catalog/domain/repositories/artist.repo';
export interface CreateArtistCommand {
    name: string;
}
export declare class CreateArtistUseCase {
    private readonly artistRepository;
    constructor(artistRepository: ArtistRepository);
    execute(command: CreateArtistCommand): Promise<string>;
}
