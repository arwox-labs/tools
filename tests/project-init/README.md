# Project initialization entry tests

`bin/project-init-test` exercises project initialization using an isolated temporary directory.
It does not use the network or a model and does not write test data into a repository.

The `first_entry_without_git` case starts with an empty directory without `.git`.
It checks the missing state and exit code, writes the initialization flag, and expects ready.
It copies the project passport template and checks that it has 11 level 2 headings.
It checks ready again after passport creation.

The `fork_first_entry` case initializes a Git source repository and commits it.
It clones the source with `--no-hardlinks` and verifies that the clone starts missing.
It writes the flag, creates the passport, and checks that a repeated write preserves the flag hash.
When Git is unavailable, this case reports `skip no-git` and counts as successful.

The `repeat_and_changed_manifest` case starts at contract 1 and changes the flag to contract 2.
It checks resync, repeats the write, verifies the passport hash, and expects ready.
The test reports 8 checks and exits successfully only when all 8 pass.
