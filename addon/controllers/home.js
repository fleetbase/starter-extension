import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { action } from '@ember/object';

export default class HomeController extends Controller {
    @service hostRouter;

    @action openItems() {
        return this.hostRouter.transitionTo('console.starter.items');
    }

    @action openSettings() {
        return this.hostRouter.transitionTo('console.starter.settings');
    }
}
