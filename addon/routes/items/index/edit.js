import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';

export default class ItemsIndexEditRoute extends Route {
    @service store;

    model({ public_id }) {
        return this.store.findRecord('starter-item', public_id);
    }
}
