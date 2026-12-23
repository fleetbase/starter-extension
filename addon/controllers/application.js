import Controller from '@ember/controller';
import { shellState } from '@fleetbase/ember-ui/services/shell';

export default class ApplicationController extends Controller {
    /** Whether the console shows the window UI (canvas) rather than the classic layout. */
    get isCanvas() {
        return shellState.isCanvas;
    }
}
