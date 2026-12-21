#!/usr/bin/env python3
"""Point kint-prod at the shared kint-dev Yandex SSO application."""

import argparse
import json
import os
import re
import sys
import tempfile
from pathlib import Path


DEFAULT_PATH = "/root/workspaces/secrets/services/yandex-sso.apps.json"
CREDENTIAL_KEYS = ("client_id", "client_secret")
PLACEHOLDER = re.compile(r"заполните|replace_with|placeholder|change_me|todo|tbd", re.IGNORECASE)


class ConfigRefusal(ValueError):
    pass


class ArgumentParser(argparse.ArgumentParser):
    def error(self, _message):
        self.print_usage(sys.stderr)
        self.exit(2, "usage error: choose at most one of --check and --apply\n")


def unique_object(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ConfigRefusal("duplicate JSON key")
        result[key] = value
    return result


def reject_constant(_value):
    raise ConfigRefusal("invalid JSON constant")


def applications_by_id(config):
    if not isinstance(config, dict) or not isinstance(config.get("applications"), list):
        raise ConfigRefusal("expected an applications list")

    applications = {}
    for app in config["applications"]:
        app_id = app.get("id") if isinstance(app, dict) else None
        if not isinstance(app_id, str) or not app_id.strip() or app_id in applications:
            raise ConfigRefusal("invalid or duplicate application ID")
        applications[app_id] = app
    return applications


def has_credentials(app, *, placeholders):
    for key in CREDENTIAL_KEYS:
        value = app.get(key)
        if not isinstance(value, str) or not value.strip():
            return False
        if bool(PLACEHOLDER.search(value)) != placeholders:
            return False
    return True


def replace_config(path, config, original_stat):
    temporary_path = None
    try:
        with tempfile.NamedTemporaryFile(
            mode="w", encoding="utf-8", dir=path.parent, delete=False
        ) as temporary:
            temporary_path = Path(temporary.name)
            os.fchmod(temporary.fileno(), 0o600)
            json.dump(config, temporary, ensure_ascii=False, indent=2, allow_nan=False)
            temporary.write("\n")
            temporary.flush()
            os.fsync(temporary.fileno())
        current_stat = path.stat()
        version_fields = ("st_dev", "st_ino", "st_size", "st_mtime_ns", "st_ctime_ns")
        if any(getattr(current_stat, field) != getattr(original_stat, field)
               for field in version_fields):
            raise ConfigRefusal("configuration changed during validation")
        os.replace(temporary_path, path)
        temporary_path = None
    finally:
        if temporary_path is not None:
            temporary_path.unlink(missing_ok=True)


def sync(path, *, check, apply):
    path = path.resolve(strict=True)
    with path.open(encoding="utf-8") as source:
        original_stat = os.fstat(source.fileno())
        config = json.load(source, object_pairs_hook=unique_object, parse_constant=reject_constant)

    apps = applications_by_id(config)
    prod = apps.get("kint-prod")
    if prod is None:
        raise ConfigRefusal("kint-prod is missing")
    if prod.get("credentials_from") == "kint-dev" and not any(
        key in prod for key in CREDENTIAL_KEYS
    ):
        return "already"

    dev = apps.get("kint-dev")
    if dev is None or "credentials_from" in dev or not has_credentials(dev, placeholders=False):
        raise ConfigRefusal("kint-dev must have non-placeholder inline credentials")
    if not has_credentials(prod, placeholders=True):
        raise ConfigRefusal("kint-prod must have two placeholder credentials")

    if check:
        return "valid"
    if not apply:
        return "dry-run: replace kint-prod placeholder credentials with credentials_from=kint-dev"

    for key in CREDENTIAL_KEYS:
        del prod[key]
    prod["credentials_from"] = "kint-dev"
    replace_config(path, config, original_stat)
    return "applied"


def main():
    parser = ArgumentParser(description=__doc__, allow_abbrev=False)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--check", action="store_true", help="validate without writing")
    mode.add_argument("--apply", action="store_true", help="apply the validated change")
    args = parser.parse_args()

    path = Path(os.environ.get("YANDEX_SSO_APPS_FILE", DEFAULT_PATH))
    try:
        print(sync(path, check=args.check, apply=args.apply))
    except ConfigRefusal as error:
        print(f"refused: {error}", file=sys.stderr)
        return 3
    except (OSError, ValueError, RecursionError, RuntimeError):
        print("refused: unable to read or update the configuration", file=sys.stderr)
        return 3
    return 0


if __name__ == "__main__":
    sys.exit(main())
