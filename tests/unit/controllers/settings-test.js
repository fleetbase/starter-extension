import { module, test } from 'qunit';
import { setupTest } from 'dummy/tests/helpers';

module('Unit | Controller | settings', function (hooks) {
    setupTest(hooks);

    test('it has the tasks the settings bar runs', function (assert) {
        const controller = this.owner.lookup('controller:settings');
        assert.strictEqual(typeof controller.saveSettings.perform, 'function', 'Save runs saveSettings');
        assert.strictEqual(typeof controller.getSettings.perform, 'function', 'Discard runs getSettings');
    });

    test('set replaces the settings object, so the page re-renders', function (assert) {
        const controller = this.owner.lookup('controller:settings');
        const before = controller.settings;
        controller.set('default_status', 'archived');
        assert.notStrictEqual(controller.settings, before);
        assert.strictEqual(controller.settings.default_status, 'archived');
    });
});
