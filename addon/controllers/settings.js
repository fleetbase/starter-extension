import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';
import { task } from 'ember-concurrency';

/**
 * The settings page. There is no Save button: the console's settings bar counts the edits on the page and,
 * on Save (or ⌘S), runs `saveSettings`; on Discard it runs `getSettings`, which puts the saved values back.
 * A save that reports its failure through `notifications.serverError` keeps the edits in the bar.
 */
export default class SettingsController extends Controller {
    @service fetch;
    @service notifications;
    @service intl;

    @tracked settings = {};

    get statusOptions() {
        return [
            { label: this.intl.t('starter.items.status.active'), value: 'active' },
            { label: this.intl.t('starter.items.status.archived'), value: 'archived' },
        ];
    }

    @task *getSettings() {
        try {
            const { settings } = yield this.fetch.get('settings', {}, { namespace: 'starter/int/v1' });
            this.settings = settings ?? {};
        } catch (error) {
            this.notifications.serverError(error);
        }
    }

    @task *saveSettings() {
        try {
            const { settings } = yield this.fetch.post('settings', { settings: this.settings }, { namespace: 'starter/int/v1' });
            this.settings = settings ?? this.settings;
            this.notifications.success(this.intl.t('starter.settings.saved'));
        } catch (error) {
            this.notifications.serverError(error);
        }
    }

    @action set(key, value) {
        this.settings = { ...this.settings, [key]: value };
    }
}
