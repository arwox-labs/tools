# WordPress scaffold reference

## When it applies

- Use this reference when the repository contains WordPress code, as indicated
  by `wp-config.php`, `wp-content/`, or a `composer.json` with WordPress packages.
- Identify the WordPress root and resolve the plugin and theme paths below
  relative to it.

## Plugin skeleton

Use `wp-content/plugins/<slug>/` for a project plugin.

- `<slug>.php` is the entry point and contains the plugin header, including
  `Plugin Name`.
- `includes/` holds supporting PHP code.
- `assets/` holds styles, scripts, and images.
- `README.md` documents the plugin's purpose and development workflow.
- `composer.json` lists development tooling only.
- `phpunit.xml.dist` configures PHPUnit tests. Create it only when the owner agrees to include tests in the scope.
- `tests/bootstrap.php` bootstraps the tests. Create it only when the owner agrees to include tests in the scope.

## Child theme skeleton

Use `wp-content/themes/<slug>-child/` for the child theme.

- `style.css` contains the theme header. Set `Template` to the parent theme's
  directory name.
- `functions.php` enqueues the parent stylesheet via `wp_enqueue_style()` on
  the `wp_enqueue_scripts` hook.
- `assets/` holds styles, scripts, and images owned by the child theme.

## Toolchain

- In `composer.json`, put PHP_CodeSniffer (`phpcs`), the WordPress coding
  standards, and PHPStan (`phpstan`) in `require-dev`.
- Set the `WordPress-Core` ruleset in `phpcs.xml.dist`.
- Declare the project's PHPStan analysis level in `phpstan.neon.dist`.
- Declare the PHP version using `$required_php_version` from
  `wp-includes/version.php` or `config.platform.php` from `composer.json`.
  The core value is a minimum, and the Composer value is a tooling target.

## Local environment

- Use `.wp-env.json` to map local plugin and theme directories in its
  `plugins` and `themes` arrays.
- Start the environment with `npx wp-env start` from the directory containing
  `.wp-env.json`.
- Record `.wp-env.json` as `absent` when the team uses another runtime.

## Deploy

- `scripts/deploy-wp` defaults to dry-run and prints the deployment plan.
- The script changes nothing unless the caller passes an explicit flag to
  apply the plan.

## Documentation

- Use `docs/architecture/wordpress-development.md` for the WordPress layout,
  local setup, and deployment workflow.
- Record at least 1 architectural decision in an ADR.
- Store role files in `docs/agents/`.

## Versions and secrets

- Record the WordPress version from `$wp_version` in `wp-includes/version.php`.
- Never print the contents of `wp-config.php`. For configuration reporting,
  record only the literal DB name (`DB_NAME`) and table prefix (`$table_prefix`).
- Use a targeted static read for those 2 fields and record dynamic values as
  unknown. Never source or execute the configuration file.

## Checks

Use the existing definitions in `checks.tsv`.

| ID | Verification |
| --- | --- |
| WP1 | Verify that `wp-includes/version.php` exists and is readable. |
| WP2 | Use `php -l` on 1 changed PHP file, or on the core version file if none changed. |
| WP3 | Obtain the active plugin list, or record `absent` if WP-CLI is unavailable. |
| WP4 | Verify that project `AGENTS.md` declares the theme directory relative to the project root. |
| WP5 | Check that `wp-config.php` exists and is readable without printing its contents. |
| Optional | Run `test -f phpunit.xml.dist && test -f tests/bootstrap.php`. Skip this check if the owner did not agree to include tests in the scope. |
