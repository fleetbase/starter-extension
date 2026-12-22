import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { action } from '@ember/object';
import { task } from 'ember-concurrency';

export default class ItemsIndexEditController extends Controller {
    @service hostRouter;
    @service notifications;
    @service intl;

    @task *save(item) {
        try {
            yield item.save();
            this.notifications.success(this.intl.t('starter.items.saved', { name: item.name }));
            return this.hostRouter.transitionTo('console.starter.items.index.details', item.public_id);
        } catch (error) {
            this.notifications.serverError(error);
        }
    }

    /** Leaving without saving puts the record back as it was. The sheet closes even if the rollback fails. */
    @action cancel() {
        try {
            this.model.rollbackAttributes();
        } catch (error) {
            console.warn('Could not roll back the item', error);
        }
        return this.hostRouter.transitionTo('console.starter.items.index.details', this.model.public_id);
    }
}
