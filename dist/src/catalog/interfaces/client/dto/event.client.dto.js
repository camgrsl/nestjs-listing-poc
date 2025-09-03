"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventClientDto = void 0;
class EventClientDto {
    id;
    title;
    slug;
    startsAt;
    venueId;
    artistIds;
    constructor(id, title, slug, startsAt, venueId, artistIds = []) {
        this.id = id;
        this.title = title;
        this.slug = slug;
        this.startsAt = startsAt;
        this.venueId = venueId;
        this.artistIds = artistIds;
    }
}
exports.EventClientDto = EventClientDto;
//# sourceMappingURL=event.client.dto.js.map