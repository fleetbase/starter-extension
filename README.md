<p align="center">
    <img src="https://github.com/user-attachments/assets/afac09ee-1fbf-423b-b2a6-7f05a06b12b2" width="180" height="180" />
</p>

<h1 align="center">Fleetbase Starter Extension</h1>

<p align="center">The template for new Fleetbase extensions: a console engine and a server package in one repository, ready to build and publish to the <a href="https://registry.fleetbase.io">Fleetbase Extensions Registry</a>.</p>

---

## Start a new extension

Don't fork this repository. The [Fleetbase CLI](https://github.com/fleetbase/fleetbase-cli) copies it for you and renames everything:

```bash
npm install -g @fleetbase/cli
flb login
flb init --name "Fleet Insights" --description "Delivery metrics for operations teams"
cd fleet-insights
pnpm install
composer install
```

`flb init` copies this repository and renames these to match your extension and registry organization:

- the npm package (`@acme/fleet-insights-engine`)
- the Composer package (`acme/fleet-insights-api`)
- the PHP namespace (`Acme\FleetInsights`)
- the engine route, the API namespace (`fleet-insights/int/v1`) and the permission names (`fleet-insights update item`)
- the sample model, its table, the translation keys, the menu item and the class names

It then writes a fresh `extension.json` and `README.md`. Run `flb init --help` for every option, including `--organization`, `--console` and `--api`.

## Requirements

- Node.js 22 or later, with pnpm (the version in `packageManager` in `package.json`; `corepack enable` picks it up)
- PHP 8.2 or later, with Composer (CI runs 8.4)
- A Fleetbase instance to try the extension in: see the [development setup](https://fleetbase.io/docs/platform/quickstart/development-setup)

The engine is built for the window UI of Fleetbase 0.10 (`@fleetbase/ember-core` 0.5, `@fleetbase/ember-ui` 0.5), so `compat.console` is `>=0.10.0 <1.0.0`. Keep both packages at the versions of the console you target. The registry only loads a ready-built engine into a console with the same minor versions of these two packages. [Building on the window UI](https://fleetbase.io/docs/extension-development/window-ui/build-an-extension) walks through this starter; [Migrating to the window UI](https://fleetbase.io/docs/extension-development/window-ui/migrating) covers an extension built for 0.9.

## What it does

The starter is a small, complete window-UI extension, so a new one starts from patterns that work on the canvas and in the classic layout:

- **A module in the dock.** `addon/extension.js` registers the header item with a colour, a description and its pages as shortcuts, so the dock's menu, the command palette and the classic header all list them.
- **A list.** `items` is a `Layout::Resource::Tabular` page: it claims its window, and its search, filters, columns, row actions, pager and empty state come from the controller.
- **A sheet.** Opening a row shows `items.index.details` as a `Layout::Resource::Panel`, a sheet over the list that can be opened as a tab or popped out. `new` and `edit` are sheets too, with a save task, and Cancel rolls the record back.
- **A settings page.** `settings` uses `Settings::Page`, `Settings::Section` and `Settings::Row`. The console's settings bar counts the edits and calls the controller's `saveSettings` or `getSettings`; the server stores them per organization.
- **A permission schema.** `server/src/Auth/Schemas/Starter.php` gives IAM `starter <action> item` and `starter <action> settings` permissions; the sheet buttons and the settings endpoint check them.
- **A dashboard widget.** `widget/items-overview` follows the dashboard's grid-card rule: the grid item is the card, so the widget draws no frame of its own.
- **A page for other extensions.** `virtual` renders a component another extension registers with `registerMenuItem('engine:starter', …)`.
- **Theme tokens.** `addon/styles/starter-engine.css` only uses the console's `--fb-*` tokens, so light and dark follow the theme.

## What's inside

| Path | What it is |
| --- | --- |
| `extension.json` | The manifest: name, version, the two packages, the Fleetbase versions the release works with (`compat`) and the catalog listing (`listing`). `flb build` validates it. |
| `package.json` | The console engine's npm package. `fleetbase.route` is the route it mounts at. |
| `index.js` | Builds the engine. It is lazy-loaded: the console downloads it when someone first opens it. |
| `addon/extension.js` | `setupExtension(app, universe)`: runs when the console boots, before the engine is downloaded. Register the dock module, widgets and components here. It may only import `@fleetbase/ember-core`, `@fleetbase/ember-ui` and `@ember/*` modules. |
| `addon/engine.js`, `addon/routes.js` | The engine class, the services it shares with the console, and its routes: `home`, `items` (with `new`, `details` and `edit` sheets nested under the list), `settings` and `virtual`. |
| `addon/routes/`, `addon/controllers/`, `addon/templates/` | The engine's screens. |
| `addon/components/item/`, `addon/components/widget/` | The item's form and facts, and the dashboard widget. |
| `addon/models/`, `addon/adapters/`, `addon/serializers/` | The `starter-item` model and how it reaches `starter/int/v1/items`. |
| `addon/styles/starter-engine.css` | The engine's styles, in `--fb-*` tokens. |
| `app/` | Re-exports of what the console must resolve from `addon/`. Every new route, controller, template, component, model, adapter and serializer needs one. |
| `translations/en-us.yaml` | The engine's strings, under `starter.`. |
| `composer.json` | The server package. Composer installs into `server_vendor/`. |
| `server/src/Providers/StarterServiceProvider.php` | Loads the routes, migrations (`server/migrations/`), observers and expansions. |
| `server/src/routes.php` | API routes. Routes the console calls go under `int/v1` behind `fleetbase.protected`: `items` (list, find, create, update, delete) and `settings`. |
| `server/src/Models/Item.php`, `server/migrations/` | The sample model and its `starter_items` table. |
| `server/src/Http/Controllers/ItemController.php`, `server/src/Http/Filter/ItemFilter.php` | The items API, and its query filters (scoped to the organization). |
| `server/src/Http/Controllers/SettingController.php` | Reads and saves the organization's settings. |
| `server/src/Auth/Schemas/Starter.php` | The permission schema IAM shows. |
| `server/src/Http/Controllers/StarterResourceController.php` | The base class for the extension's resource controllers. |
| `server/config/starter.php` | Config, including the API route prefix. |
| `server/tests/`, `tests/` | Pest tests for the server, QUnit tests for the engine. |
| `.github/workflows/` | CI for both halves, and `registry.yml`, which publishes a tagged release to the registry. |

How to write the extension itself is covered in the [extension development docs](https://fleetbase.io/docs/extension-development), including [the architecture](https://fleetbase.io/docs/extension-development/architecture/overview) and [the Universe API](https://fleetbase.io/docs/extension-development/universe/overview). [LocoNav](https://github.com/fleetbase/loconav) and [Samsara](https://github.com/fleetbase/samsara) are small, complete extensions to borrow patterns from: credentials, a settings screen, sync jobs and webhooks.

## Try it in Fleetbase

Run the extension inside a local Fleetbase checkout ([fleetbase/fleetbase](https://github.com/fleetbase/fleetbase)) while you build it.

1. **Console.** Add the engine to `console/package.json` as `"@acme/fleet-insights-engine": "link:../../fleet-insights"` (the path to your extension), run `pnpm install` in `console/`, and restart the console.
2. **API.** Extensions are installed in `api/extensions/`, a Composer project of its own; its `README.md` explains it. Add a `path` repository for your extension to `api/extensions/composer.json`, then run `composer require acme/fleet-insights-api:@dev` there. With Docker, the extension's folder must be mounted into the API container at that path.
3. **Run the migrations.** Run `php artisan migrate`, then check the routes with `php artisan route:list --path=fleet-insights`.
4. Open the console. The extension's menu item is in the header.

## Develop

```bash
pnpm start          # the engine's dummy app on its own
pnpm lint           # ESLint, ember-template-lint, Stylelint
pnpm test:ember     # QUnit tests

composer lint       # PHP CS Fixer
composer test:types # PHPStan
composer test:unit  # Pest
```

Pest looks for `vendor/autoload.php` and ignores Composer's `vendor-dir`, so link it once before the first run: `ln -s server_vendor vendor`. CI does the same.

## Publish to the registry

Publishing goes through `flb` and the registry, not npm or Packagist.

1. **Check the manifest.** `compat.console` should cover the console versions you built against, and `compat.api` the core-api range. If the extension builds on another one, add it under `compat.extensions`, for example `{ "@fleetbase/fleetops-engine": ">=0.6" }`.
2. **Fill in the listing** in `extension.json`'s `listing` block, or with `flb listing update`. A public listing needs these before its first release can be submitted:
   - a subtitle, a description and promotional text
   - a category and at least one tag
   - an icon and a copyright line
   - website, support and privacy links

   `flb listing show` lists what is still missing. Price, visibility and screenshots are set in [Studio](https://registry.fleetbase.io/studio).
3. **Build:** `flb build`. It writes the engine and server archives to `.fleetbase/build/<version>/`.
4. **Publish:** `flb publish`. It creates the listing on the first run, uploads the release and shows the registry's checks. Then `flb release submit`, or `flb publish --submit` next time. A person reviews an extension's first release.

### Releases from GitHub

`.github/workflows/registry.yml` publishes every `v*` tag. It also builds the engine's ready-built console files against the latest Fleetbase release, so instances load the extension without rebuilding their console. A release published from your machine has none unless you build them with `flb build --prebuilt`.

1. Publish the first release by hand (step 4 above), so the listing exists.
2. In Studio, open the listing's **Access** page and add a trusted publisher: this repository, workflow `registry.yml`, refs `refs/tags/v*`. The workflow then signs in with GitHub's OIDC token, so no secret is stored.
3. For each release: `flb bump patch`, commit, then tag and push (`git tag v0.1.1 && git push origin v0.1.1`). The tag must match the version in `extension.json`.

The [CLI README](https://github.com/fleetbase/fleetbase-cli#publishing-from-github-actions) covers trusted publishing and the action's options.

## Changing the starter

`flb init` renames by text replacement, so keep the starter's names as they are: `Starter`, `starter`, `starter-item`, `starter_items`, `@fleetbase/starter-engine`, `fleetbase/extension-starter` and the `Fleetbase\Starter` namespace. A new file whose name contains `starter` or `Starter`, or a new kind of use of the name, also needs a rule in the CLI (`src/commands/init.ts`); its tests fail on any `starter` left in a scaffold of the fixture copy of this repository (`test/fixtures/starter`), so add the new file there too.

To try a change, scaffold from your checkout:

```bash
flb init --template ./starter-extension --name "Test Extension" --organization acme --yes
```

Then run the checks in [CONTRIBUTING.md](CONTRIBUTING.md) in the new extension and make sure `flb build` passes. `CONTRIBUTING.md`, the workflows and everything else except `README.md` and `extension.json` are copied into every new extension, so keep them true for any extension.

## License

[AGPL-3.0-or-later](LICENSE.md)
