role=verifier sandbox=read-only
Nonrecursive read-only CE diagnosis for PHP incident dcfg-zgaii. No Goals, bd changes, edits, raw session data, sensitive files, OpenCode or external publishing. English prompts. Review only applicable guidance. Scan potentially sensitive files first with gitleaks, stop on findings/errors. Absolute paths, runner cwd is NOT incident directory.
## Roadmap
- [ ] Independent proof for updated incident plan lines 61-66. Check only already prepared local .deb files in /tmp/php-rollback-stage-k2wgjwts and /tmp/php-ext-test-joio0_z0. Reject symlinks. Count exact 32 uniquely named packages and compare dpkg-deb field Package, Version, Architecture with installed dpkg-query metadata, no installation or extraction. Check expected redis, igbinary dependencies in metadata. No changes.
- [ ] Only if exact matches run apt-get -s --reinstall --no-remove install -- <32 exact paths> and summarize counts, rc. No apt update, no real installs. If original staging is gone report limitation. Return within 90s.
Acceptance: concise filtered commands, rc and direct evidence. No rollback needed. Return promptly.
