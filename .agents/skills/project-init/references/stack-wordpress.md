# WordPress stack

## Detect

- Look for `wp-config.php`, `wp-content/themes/`, or `wp-includes/` at the
  project root.
- Check `composer.json` for the packages `johnpbloch/wordpress` or
  `roots/wordpress`.
- Check for the `public/wp-config.php` variant. For that layout, use `public/`
  as the WordPress root and resolve the default content and core paths there.
- Confirm the actual layout before running checks. Set `ROOT` to the project root
  and `WP_ROOT` to the absolute WordPress root.

## Stack fields

- Record the WordPress version from `$wp_version` in
  `wp-includes/version.php`. Record `$required_php_version` from the same
  file when present and the configured PHP version from
  `config.platform.php` in `composer.json`.
- Extract only the literal `DB_NAME` and `$table_prefix` values from
  `wp-config.php`. Use a targeted static read that emits only those fields.
  Record dynamic values as unknown.
- Record the theme and child theme directories under `wp-content/themes/`.
  The child theme's `style.css` identifies its parent via the `Template` header.
- Inspect `wp-content/plugins/` for the plugin inventory and record the
  active plugin count using WP-CLI's active list. If WP-CLI is unavailable,
  record `absent` for that command and leave the active count unknown.
- Record only whether `WP_HOME` and `WP_SITEURL` are declared in the config.

## Commands to record

- Run `php -l` on each changed PHP file.
- Record `wp core version`, `wp plugin list --status=active`, and
  `wp theme list`. Pass `--path="$WP_ROOT"` to WP-CLI.
- Record `absent` for each WP-CLI command when WP-CLI is not installed.
- Record relevant commands from the project's own `bin/` scripts if present.

## Checks to add

- WP1. Verify that `wp-includes/version.php` is a readable file.
- WP2. Run `php -l` on 1 file. Set `WP_PHP_FILE` to a changed PHP file,
  or use `$WP_ROOT/wp-includes/version.php` if no PHP files changed.
- WP3. Obtain the active plugin list, or record `absent` if WP-CLI is missing.
- WP4. Verify that the project `AGENTS.md` declares the theme directory.
  Set `WP_THEME_DIR` to its path relative to the project root.
- WP5. Verify that `wp-config.php` is readable with a file test that emits
  no config contents.

## Prohibitions

- Never print DB passwords, salts, or `AUTH_KEY`.
- Never source or execute `wp-config.php` to extract stack fields.
- Never edit `wp-config.php` or WordPress core.
- Never run `wp db` commands that change state.
