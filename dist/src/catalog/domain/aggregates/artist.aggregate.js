"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArtistAggregate = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const artist_created_event_1 = require("../events/artist-created.event");
const artist_name_updated_event_1 = require("../events/artist-name-updated.event");
class ArtistAggregate extends cqrs_1.AggregateRoot {
    _id;
    _name;
    constructor(_id, _name) {
        super();
        this._id = _id;
        this._name = _name;
    }
    static create(id, name) {
        if (!name?.trim()) {
            throw new Error('Artist name is required');
        }
        const artist = new ArtistAggregate(id, name.trim());
        artist.apply(new artist_created_event_1.ArtistCreatedEvent(id, name.trim()));
        return artist;
    }
    static fromPersistence(id, name) {
        return new ArtistAggregate(id, name);
    }
    get id() {
        return this._id;
    }
    get name() {
        return this._name;
    }
    updateName(name) {
        if (!name?.trim()) {
            throw new Error('Artist name is required');
        }
        const oldName = this._name;
        const newName = name.trim();
        if (oldName !== newName) {
            this._name = newName;
            this.apply(new artist_name_updated_event_1.ArtistNameUpdatedEvent(this._id, oldName, newName));
        }
    }
}
exports.ArtistAggregate = ArtistAggregate;
//# sourceMappingURL=artist.aggregate.js.map