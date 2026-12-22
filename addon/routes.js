import buildRoutes from 'ember-engines/routes';

export default buildRoutes(function () {
    this.route('home', { path: '/' });
    // The list stays drawn under a record: new, details and edit open as sheets over it.
    this.route('items', function () {
        this.route('index', { path: '/' }, function () {
            this.route('new');
            this.route('details', { path: '/:public_id' });
            this.route('edit', { path: '/edit/:public_id' });
        });
    });
    // A route with a `settings` segment is a settings page: the dock shows the settings rail and the settings bar saves it.
    this.route('settings');
    // A page another extension adds to this module's menu (`registerMenuItem('engine:starter', …)`). Last, so every page above keeps its path.
    this.route('virtual', { path: '/:section/:slug' });
});
