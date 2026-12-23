'use strict';
const { buildEngine } = require('ember-engines/lib/engine-addon');
const { name } = require('./package');

module.exports = buildEngine({
    name,

    // Lazy loading keeps the engine out of the console's bundle until someone opens it. `ember test` run in this
    // folder builds a dummy app that would then have none of the engine's modules, so tests load it eagerly.
    lazyLoading: {
        enabled: !(process.argv.includes('test') && process.cwd() === __dirname),
    },

    isDevelopingAddon() {
        return true;
    },
});
