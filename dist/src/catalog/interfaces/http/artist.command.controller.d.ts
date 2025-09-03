import { CreateArtistUseCase } from '@/catalog/application/usecases/artist.create.usecase';
import { CreateArtistRequest } from './requests/create-artist.request';
export declare class ArtistCommandController {
    private readonly createArtistUseCase;
    constructor(createArtistUseCase: CreateArtistUseCase);
    createArtist(request: CreateArtistRequest): Promise<{
        id: string;
    }>;
}
