import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { action } from '@ember/object';

/**
 * An item, as a sheet over the list. On the window UI the sheet can be opened as a tab, popped out into a window
 * of its own, or parked in the taskbar, with no code here.
 */
export default class ItemsIndexDetailsController extends Controller {
    @service hostRouter;
    @service crud;
    @service intl;
    @service abilities;

    get actionButtons() {
        return [
            {
                id: 'edit',
                text: this.intl.t('starter.common.edit'),
                icon: 'pen',
                disabled: this.abilities.cannot('starter update item'),
                onClick: this.edit,
            },
            {
                id: 'delete',
                text: this.intl.t('starter.common.delete'),
                icon: 'trash',
                type: 'danger',
                disabled: this.abilities.cannot('starter delete item'),
                onClick: this.delete,
            },
        ];
    }

    @action edit() {
        return this.hostRouter.transitionTo('console.starter.items.index.edit', this.model.public_id);
    }

    @action delete() {
        this.crud.delete(this.model, {
            onSuccess: () => this.hostRouter.transitionTo('console.starter.items.index'),
        });
    }

    @action close() {
        return this.hostRouter.transitionTo('console.starter.items.index');
    }
}
