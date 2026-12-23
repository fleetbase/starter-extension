import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';

/**
 * A new item, as a sheet over the list. The context bar reads "New Item" from the list's crumb.
 */
export default class ItemsIndexNewRoute extends Route {
    @service store;
    @service fetch;

    async model() {
        const { settings = {} } = await this.fetch.get('settings', {}, { namespace: 'starter/int/v1' }).catch(() => ({}));
        return this.store.createRecord('starter-item', { status: settings.default_status ?? 'active', currency: settings.default_currency ?? null, price: 0 });
    }

    resetController(controller, isExiting) {
        // An item left unsaved is not kept in the store, so it doesn't show up in the list.
        if (isExiting && controller.model?.isNew) {
            controller.model.rollbackAttributes();
        }
    }
}
