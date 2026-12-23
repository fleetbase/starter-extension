import Component from '@glimmer/component';
import { inject as service } from '@ember/service';
import { action } from '@ember/object';

/**
 * The item's fields, in the new and edit sheets.
 */
export default class ItemFormComponent extends Component {
    @service intl;

    get statusOptions() {
        return [
            { label: this.intl.t('starter.items.status.active'), value: 'active' },
            { label: this.intl.t('starter.items.status.archived'), value: 'archived' },
        ];
    }

    /** MoneyInput's amount, an integer in minor units (1999 is 19.99). */
    @action setPrice(amount) {
        this.args.item.price = amount;
    }

    @action setCurrency(code) {
        this.args.item.currency = code;
    }

    @action setStatus(status) {
        this.args.item.status = status;
    }
}
