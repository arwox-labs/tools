#!/usr/bin/env python3
"""Sync the Yandex SSO env file with the inline kint-dev OAuth credentials."""

import argparse
import json
import os
import re
import stat
import sys
import tempfile
from pathlib import Path


DEFAULT_APPS = "/root/workspaces/secrets/services/yandex-sso.apps.json"
DEFAULT_ENV = "/root/workspaces/secrets/services/yandex-sso.env"
ENV_KEYS = ("YANDEX_CLIENT_ID", "YANDEX_CLIENT_SECRET")
APP_KEYS = ("client_id", "client_secret")
PLACEHOLDER = re.compile(r"заполните|replace_with|placeholder|change_me|todo|tbd", re.IGNORECASE)


class ConfigRefusal(ValueError):
    pass


class ArgumentParser(argparse.ArgumentParser):
    def error(self, _message):
        self.print_usage(sys.stderr)
        self.exit(2, "usage error: choose at most one of --check and --apply\n")


def open_regular(path):
    if not stat.S_ISREG(path.lstat().st_mode):
        raise ConfigRefusal("configuration files must be regular files")

    def open_no_follow(name, flags):
        return os.open(name, flags | os.O_NOFOLLOW | os.O_NONBLOCK)

    source = open(path, encoding="utf-8", newline="", opener=open_no_follow)
    if not stat.S_ISREG(os.fstat(source.fileno()).st_mode):
        source.close()
        raise ConfigRefusal("configuration files must be regular files")
    return source


def unique_object(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ConfigRefusal("duplicate JSON key")
        result[key] = value
    return result


def load_credentials(path):
    with open_regular(path) as source:
        config = json.load(source, object_pairs_hook=unique_object)

    apps = config.get("applications") if isinstance(config, dict) else None
    if not isinstance(apps, list):
        raise ConfigRefusal("expected an applications list")
    matches = [app for app in apps if isinstance(app, dict) and app.get("id") == "kint-dev"]
    if len(matches) != 1 or "credentials_from" in matches[0]:
        raise ConfigRefusal("expected exactly one kint-dev application with inline credentials")

    credentials = tuple(matches[0].get(key) for key in APP_KEYS)
    for value in credentials:
        if (not isinstance(value, str) or not value.strip() or PLACEHOLDER.search(value)
                or any(char in value for char in "\r\n\0")):
            raise ConfigRefusal("kint-dev must have two non-placeholder single-line credentials")
        value.encode("utf-8")
    return dict(zip(ENV_KEYS, credentials))


def update_lines(lines, credentials):
    seen = set()
    updated = []
    for line in lines:
        key, separator, _ = line.partition("=")
        if separator and key in credentials:
            if key in seen:
                raise ConfigRefusal("expected exactly one assignment for each env key")
            seen.add(key)
            ending = line[len(line.rstrip("\r\n")):]
            line = f"{key}={credentials[key]}{ending}"
        updated.append(line)
    if seen != credentials.keys():
        raise ConfigRefusal("expected exactly one assignment for each env key")
    return updated


def replace_env(path, lines, original):
    temporary_path = None
    try:
        with tempfile.NamedTemporaryFile(
            mode="w", encoding="utf-8", newline="", dir=path.parent, delete=False
        ) as temporary:
            temporary_path = Path(temporary.name)
            temporary.writelines(lines)
            temporary.flush()
            os.fchmod(temporary.fileno(), stat.S_IMODE(original.st_mode))
            os.fsync(temporary.fileno())

        current = path.lstat()
        if (not os.path.samestat(current, original)
                or current.st_size != original.st_size
                or current.st_mtime_ns != original.st_mtime_ns
                or current.st_ctime_ns != original.st_ctime_ns):
            raise ConfigRefusal("env file changed during validation")
        os.replace(temporary_path, path)
        temporary_path = None
    finally:
        if temporary_path is not None:
            temporary_path.unlink(missing_ok=True)


def sync(apps_path, env_path, *, check, apply):
    credentials = load_credentials(apps_path)
    with open_regular(env_path) as source:
        original = os.fstat(source.fileno())
        lines = source.readlines()
    updated = update_lines(lines, credentials)

    if stat.S_IMODE(original.st_mode) != 0o600:
        print("warning: env file mode differs from 0600", file=sys.stderr)
    if check or apply:
        if updated == lines:
            return "already"
        if check:
            return "valid"
        replace_env(env_path, updated, original)
        return "applied"
    if updated == lines:
        return "dry-run: env credentials already match kint-dev"
    return "dry-run: would update both env credentials from kint-dev"


def main():
    parser = ArgumentParser(prog="sync-yandex-sso-env.py", description=__doc__,
                            allow_abbrev=False)
    modes = parser.add_mutually_exclusive_group()
    modes.add_argument("--check", action="store_true", help="validate and report valid or already")
    modes.add_argument("--apply", action="store_true", help="atomically update the env file if needed")
    parser.epilog = "With no flags, report what would change without writing."
    args = parser.parse_args()

    apps_path = Path(os.environ.get("YANDEX_SSO_APPS_FILE", DEFAULT_APPS))
    env_path = Path(os.environ.get("YANDEX_SSO_ENV_FILE", DEFAULT_ENV))
    try:
        print(sync(apps_path, env_path, check=args.check, apply=args.apply))
    except ConfigRefusal as error:
        print(f"refused: {error}", file=sys.stderr)
        return 3
    except (OSError, ValueError, RecursionError):
        print("refused: unable to read or update the configuration", file=sys.stderr)
        return 3
    return 0


if __name__ == "__main__":
    sys.exit(main())
