import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';

/**
 * The Items list. Its query params reload the model; `Layout::Resource::Tabular` reads and writes them on the controller.
 */
export default class ItemsIndexRoute extends Route {
    @service store;

    queryParams = {
        page: { refreshModel: true },
        limit: { refreshModel: true },
        sort: { refreshModel: true },
        query: { refreshModel: true },
        status: { refreshModel: true },
    };

    model(params) {
        return this.store.query('starter-item', params);
    }
}
