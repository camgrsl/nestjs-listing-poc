"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseRepository = void 0;
class BaseRepository {
    eventPublisher;
    constructor(eventPublisher) {
        this.eventPublisher = eventPublisher;
    }
    async saveAndPublishEvents(aggregate) {
        const aggregateWithEvents = this.eventPublisher.mergeObjectContext(aggregate);
        await this.performSave(aggregateWithEvents);
        aggregateWithEvents.commit();
    }
}
exports.BaseRepository = BaseRepository;
//# sourceMappingURL=base.repository.js.map