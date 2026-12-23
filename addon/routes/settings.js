import Route from '@ember/routing/route';

/**
 * The settings page. The controller loads and saves them, so the console's settings bar can run its tasks.
 */
export default class SettingsRoute extends Route {
    setupController(controller) {
        super.setupController(...arguments);
        controller.getSettings.perform();
    }
}
