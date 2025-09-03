import { GetArtistUseCase } from '@/catalog/application/usecases/artist.get.usecase';
import { ListArtistsUseCase } from '@/catalog/application/usecases/artist.list.usecase';
import { ArtistPresenter } from './presenters/artist.presenter';
export declare class ArtistsQueryController {
    private readonly getArtistUseCase;
    private readonly listArtistsUseCase;
    constructor(getArtistUseCase: GetArtistUseCase, listArtistsUseCase: ListArtistsUseCase);
    getArtist(id: string): Promise<ArtistPresenter>;
    listArtists(name?: string, limit?: string, offset?: string): Promise<ArtistPresenter[]>;
}
