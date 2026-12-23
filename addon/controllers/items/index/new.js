import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { action } from '@ember/object';
import { task } from 'ember-concurrency';

/**
 * A new item, as a sheet over the list. The sheet's header shows "Create Item" because `@saveTask` is given.
 */
export default class ItemsIndexNewController extends Controller {
    @service hostRouter;
    @service notifications;
    @service intl;

    @task *save(item) {
        try {
            yield item.save();
            this.notifications.success(this.intl.t('starter.items.created', { name: item.name }));
            yield this.hostRouter.refresh('console.starter.items.index');
            return this.hostRouter.transitionTo('console.starter.items.index.details', item.public_id);
        } catch (error) {
            this.notifications.serverError(error);
        }
    }

    @action cancel() {
        return this.hostRouter.transitionTo('console.starter.items.index');
    }
}
