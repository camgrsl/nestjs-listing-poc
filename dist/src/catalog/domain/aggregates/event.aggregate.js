"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventAggregate = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const slug_util_1 = require("../../../shared/utils/slug.util");
const event_created_event_1 = require("../events/event-created.event");
const event_title_updated_event_1 = require("../events/event-title-updated.event");
const event_slug_updated_event_1 = require("../events/event-slug-updated.event");
const event_start_time_updated_event_1 = require("../events/event-start-time-updated.event");
const event_venue_assigned_event_1 = require("../events/event-venue-assigned.event");
const event_artist_added_event_1 = require("../events/event-artist-added.event");
const event_artist_removed_event_1 = require("../events/event-artist-removed.event");
class EventAggregate extends cqrs_1.AggregateRoot {
    _id;
    _title;
    _slug;
    _startsAt;
    _venueId;
    _artistIds;
    constructor(_id, _title, _slug, _startsAt, _venueId, _artistIds = []) {
        super();
        this._id = _id;
        this._title = _title;
        this._slug = _slug;
        this._startsAt = _startsAt;
        this._venueId = _venueId;
        this._artistIds = _artistIds;
    }
    static create(id, title, startsAt, venueId, artistIds = []) {
        if (!title?.trim()) {
            throw new Error('Event title is required');
        }
        if (startsAt && startsAt < new Date()) {
            throw new Error('Event start time cannot be in the past');
        }
        const trimmedTitle = title.trim();
        const slug = slug_util_1.SlugUtil.generate(trimmedTitle);
        const event = new EventAggregate(id, trimmedTitle, slug, startsAt, venueId, [...artistIds]);
        event.apply(new event_created_event_1.EventCreatedEvent(id, trimmedTitle, startsAt, venueId, [...artistIds]));
        return event;
    }
    static fromPersistence(id, title, slug, startsAt, venueId, artistIds = []) {
        return new EventAggregate(id, title, slug, startsAt, venueId, [...artistIds]);
    }
    get id() {
        return this._id;
    }
    get title() {
        return this._title;
    }
    get slug() {
        return this._slug;
    }
    get startsAt() {
        return this._startsAt;
    }
    get venueId() {
        return this._venueId;
    }
    get artistIds() {
        return [...this._artistIds];
    }
    updateTitle(title) {
        if (!title?.trim()) {
            throw new Error('Event title is required');
        }
        const oldTitle = this._title;
        const newTitle = title.trim();
        if (oldTitle !== newTitle) {
            const oldSlug = this._slug;
            const newSlug = slug_util_1.SlugUtil.generate(newTitle);
            this._title = newTitle;
            this._slug = newSlug;
            this.apply(new event_title_updated_event_1.EventTitleUpdatedEvent(this._id, oldTitle, newTitle));
            if (oldSlug !== newSlug) {
                this.apply(new event_slug_updated_event_1.EventSlugUpdatedEvent(this._id, oldSlug, newSlug));
            }
        }
    }
    updateStartTime(startsAt) {
        if (startsAt < new Date()) {
            throw new Error('Event start time cannot be in the past');
        }
        const oldStartsAt = this._startsAt;
        this._startsAt = startsAt;
        this.apply(new event_start_time_updated_event_1.EventStartTimeUpdatedEvent(this._id, oldStartsAt, startsAt));
    }
    assignVenue(venueId) {
        this._venueId = venueId;
        this.apply(new event_venue_assigned_event_1.EventVenueAssignedEvent(this._id, venueId));
    }
    addArtist(artistId) {
        if (!this._artistIds.some(id => id.equals(artistId))) {
            this._artistIds.push(artistId);
            this.apply(new event_artist_added_event_1.EventArtistAddedEvent(this._id, artistId));
        }
    }
    removeArtist(artistId) {
        const wasRemoved = this._artistIds.some(id => id.equals(artistId));
        this._artistIds = this._artistIds.filter(id => !id.equals(artistId));
        if (wasRemoved) {
            this.apply(new event_artist_removed_event_1.EventArtistRemovedEvent(this._id, artistId));
        }
    }
}
exports.EventAggregate = EventAggregate;
//# sourceMappingURL=event.aggregate.js.map