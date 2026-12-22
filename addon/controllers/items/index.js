import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';
import { task, timeout } from 'ember-concurrency';

/**
 * The Items list. `Layout::Resource::Tabular` reads and writes the query params declared here (page, sort, the
 * search and the column filters), draws the filter bar and the saved views, and claims the page's window.
 */
export default class ItemsIndexController extends Controller {
    @service hostRouter;
    @service intl;

    queryParams = ['page', 'limit', 'sort', 'query', 'status'];
    @tracked page = 1;
    @tracked limit = 30;
    @tracked sort = '-created_at';
    @tracked query = null;
    @tracked status = null;
    @tracked table = null;

    get actionButtons() {
        return [
            {
                id: 'refresh',
                icon: 'refresh',
                helpText: this.intl.t('starter.common.refresh'),
                onClick: this.reload,
            },
            {
                id: 'new',
                text: this.intl.t('starter.common.new'),
                type: 'primary',
                icon: 'plus',
                onClick: this.create,
            },
        ];
    }

    get emptyStateAction() {
        return { label: this.intl.t('starter.common.new'), onClick: this.create };
    }

    get columns() {
        return [
            {
                id: 'name',
                sticky: true,
                label: this.intl.t('starter.items.columns.name'),
                valuePath: 'name',
                cellComponent: 'table/cell/anchor',
                action: this.view,
                resizable: true,
                sortable: true,
            },
            {
                id: 'public_id',
                label: this.intl.t('starter.items.columns.id'),
                valuePath: 'public_id',
                resizable: true,
            },
            {
                id: 'price',
                label: this.intl.t('starter.items.columns.price'),
                valuePath: 'price',
                cellComponent: 'table/cell/currency',
                resizable: true,
                sortable: true,
            },
            {
                id: 'status',
                label: this.intl.t('starter.items.columns.status'),
                valuePath: 'status',
                cellComponent: 'table/cell/status',
                resizable: true,
                sortable: true,
                filterable: true,
                filterParam: 'status',
                filterComponent: 'filter/select',
                filterOptions: [
                    { label: this.intl.t('starter.items.status.active'), value: 'active' },
                    { label: this.intl.t('starter.items.status.archived'), value: 'archived' },
                ],
            },
            {
                id: 'created_at',
                label: this.intl.t('starter.items.columns.created'),
                valuePath: 'createdAt',
                sortParam: 'created_at',
                resizable: true,
                sortable: true,
            },
        ];
    }

    /** The table's search field: typing waits a moment, then reloads the list from page 1. */
    @task({ restartable: true }) *search(event) {
        yield timeout(300);
        this.query = event?.target?.value || null;
        this.page = 1;
    }

    @action view(item) {
        return this.hostRouter.transitionTo('console.starter.items.index.details', item.public_id);
    }

    @action create() {
        return this.hostRouter.transitionTo('console.starter.items.index.new');
    }

    @action reload() {
        return this.hostRouter.refresh();
    }
}
