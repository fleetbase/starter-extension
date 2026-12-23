import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';

/**
 * An item, as a sheet over the list. The context bar names the crumb and the tab after the record's `name`.
 */
export default class ItemsIndexDetailsRoute extends Route {
    @service store;

    model({ public_id }) {
        return this.store.findRecord('starter-item', public_id);
    }
}
