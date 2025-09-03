"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArtistPresenter = void 0;
class ArtistPresenter {
    id;
    name;
    constructor(artist) {
        this.id = artist.id.value;
        this.name = artist.name;
    }
    static fromAggregate(artist) {
        return new ArtistPresenter(artist);
    }
    static fromAggregates(artists) {
        return artists.map(artist => new ArtistPresenter(artist));
    }
}
exports.ArtistPresenter = ArtistPresenter;
//# sourceMappingURL=artist.presenter.js.map