import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { inject as service } from '@ember/service';
import { task } from 'ember-concurrency';

/**
 * Items at a glance, for the console dashboard. Receives `@widget`, `@options`, `@period` and `@metricPeriod`.
 */
export default class WidgetItemsOverviewComponent extends Component {
    @service fetch;
    @service intl;

    @tracked total = 0;
    @tracked active = 0;
    @tracked error = null;

    constructor() {
        super(...arguments);
        this.load.perform();
    }

    @task *load() {
        this.error = null;
        try {
            const [all, active] = yield Promise.all([
                this.fetch.get('items', { limit: 1 }, { namespace: 'starter/int/v1' }),
                this.fetch.get('items', { limit: 1, status: 'active' }, { namespace: 'starter/int/v1' }),
            ]);
            this.total = all?.meta?.total ?? 0;
            this.active = active?.meta?.total ?? 0;
        } catch (error) {
            this.error = error?.message ?? this.intl.t('starter.widget.error');
        }
    }
}
