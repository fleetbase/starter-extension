# Contributing

## Set up

```bash
git clone <repository-url>
cd <repository>
corepack enable
pnpm install
composer install
ln -s server_vendor vendor   # Pest needs vendor/autoload.php
```

## Check your change

```bash
pnpm lint
pnpm test:ember
pnpm build

composer lint
composer test:types
composer test:unit
```

To try the extension in a running Fleetbase, follow "Try it in Fleetbase" in the [starter extension's README](https://github.com/fleetbase/starter-extension#try-it-in-fleetbase).

## Pull requests

Open pull requests against `main`, with a short description of what changes for people who use the extension.
