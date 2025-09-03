"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArtistNameUpdatedEvent = void 0;
class ArtistNameUpdatedEvent {
    artistId;
    oldName;
    newName;
    constructor(artistId, oldName, newName) {
        this.artistId = artistId;
        this.oldName = oldName;
        this.newName = newName;
    }
}
exports.ArtistNameUpdatedEvent = ArtistNameUpdatedEvent;
//# sourceMappingURL=artist-name-updated.event.js.map