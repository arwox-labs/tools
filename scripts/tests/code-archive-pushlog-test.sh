#!/usr/bin/env bash
set -euo pipefail

archive="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/../.." && pwd)/bin/code-archive"
tmp="$(mktemp -d)"
trap 'rm -rf -- "$tmp"' EXIT

export GIT_CONFIG_NOSYSTEM=1 GIT_CONFIG_GLOBAL=/dev/null GIT_ALLOW_PROTOCOL=file
export LC_ALL=C.UTF-8
mkdir -p "$tmp"/{source,target,mirrors,state,stub,hooks,template}
git init -q --bare --template="$tmp/template" "$tmp/source/demo.git"
git init -q --bare --template="$tmp/template" "$tmp/target/demo.git"
source_git=(git --git-dir="$tmp/source/demo.git")
tree="$("${source_git[@]}" mktree </dev/null)"
commit="$("${source_git[@]}" -c user.name=Archive -c user.email=archive@example.invalid commit-tree "$tree" -m fixture)"
"${source_git[@]}" update-ref refs/heads/main "$commit"

printf '%s\n' 'GITLAB_MIRROR_TOKEN=local-test' > "$tmp/test.env"
printf '%s\n' '#!/bin/sh' 'exit 1' > "$tmp/stub/gh"
cat > "$tmp/hooks/pre-push" <<'HOOK'
#!/bin/sh
case "$TEST_GATE" in
  pass) exit 0 ;;
  rewrite)
    read -r local_ref local_oid remote_ref remote_oid || exit 0
    case "$remote_ref" in refs/heads/rewritten/*) TEST_GATE=gitleaks ;; *) exit 0 ;; esac
    ;;
  ordinary)
    printf 'hook stdout first\n'
    printf '\nref denied by test hook\nstderr last\n' >&2
    exit 1
    ;;
esac
printf 'hook stdout first\n\nhook stdout last\n'
printf 'BLOCKED: %s нашёл секрет\n\nmasked: oauth2:%s@local.invalid\nstderr last\n' \
  "$TEST_GATE" 'synthetic-value' >&2
exit 1
HOOK
chmod +x "$tmp/stub/gh" "$tmp/hooks/pre-push"
git init -q --bare --template="$tmp/template" "$tmp/mirrors/demo.git"
git --git-dir="$tmp/mirrors/demo.git" remote add github "$tmp/source/demo.git"
git --git-dir="$tmp/mirrors/demo.git" config core.hooksPath "$tmp/hooks"

run_archive() {
  env -i PATH="$tmp/stub:$PATH" LC_ALL="$LC_ALL" \
    GIT_CONFIG_NOSYSTEM=1 GIT_CONFIG_GLOBAL=/dev/null GIT_ALLOW_PROTOCOL=file \
    TEST_GATE="$1" CA_ENV_FILE="$tmp/test.env" CA_NO_NOTIFY=1 \
    CA_GITHUB_BASE="$tmp/source" CA_GITHUB_BASES=test CA_GITLAB_BASE="$tmp/target" \
    CA_REPOS_DIR="$tmp/mirrors" CA_STATE_DIR="$tmp/state" CA_FREE_MIN_KB=0 \
    CA_LOG="$tmp/archive.log" CA_LAST_OK="$tmp/last-ok" bash "$archive" demo
}

for gate in gitleaks secret-gate; do
  rm -f -- "$tmp/archive.log" "$tmp/archive.log.push"
  rc=0
  run_archive "$gate" > "$tmp/run.out" 2> "$tmp/run.err" || rc=$?
  [[ "$rc" == 1 ]]
  grep -Eq " demo err:secret layer=pre-push BLOCKED: $gate нашёл секрет$" "$tmp/archive.log"
  [[ "$(grep -c 'repo=demo attempt=1 rc=1$' "$tmp/archive.log.push")" == 1 ]]
  awk -v gate="$gate" '
    /^stdout:$/ { section = "stdout"; next }
    /^stderr:$/ { section = "stderr"; next }
    section == "stdout" && /^hook stdout first$/ {
      getline; if ($0 == "") { getline; stdout_ok = ($0 == "hook stdout last") }
    }
    section == "stderr" && $0 == ("BLOCKED: " gate " нашёл секрет") {
      getline; if ($0 == "") {
        getline; masked = ($0 == "masked: ***@local.invalid")
        getline; stderr_ok = ($0 == "stderr last")
      }
    }
    END { exit !(stdout_ok && masked && stderr_ok) }
  ' "$tmp/archive.log.push"
  if grep -Fq 'synthetic-value' "$tmp/archive.log.push" "$tmp/archive.log"; then
    printf 'FAIL: unmasked push output\n' >&2
    exit 1
  fi
done

rm -f -- "$tmp/archive.log" "$tmp/archive.log.push"
rc=0
run_archive ordinary > "$tmp/run.out" 2> "$tmp/run.err" || rc=$?
[[ "$rc" == 1 ]]
grep -Eq ' demo err:gitlab layer=gitlab ref denied by test hook$' "$tmp/archive.log"

target_git=(git --git-dir="$tmp/target/demo.git")
target_tree="$("${target_git[@]}" mktree </dev/null)"
target_commit="$("${target_git[@]}" -c user.name=Archive -c user.email=archive@example.invalid commit-tree "$target_tree" -m divergent)"
"${target_git[@]}" update-ref refs/heads/main "$target_commit"
rm -f -- "$tmp/archive.log" "$tmp/archive.log.push"
rc=0
run_archive rewrite > "$tmp/run.out" 2> "$tmp/run.err" || rc=$?
[[ "$rc" == 1 ]]
grep -Eq ' demo err:secret layer=pre-push BLOCKED: gitleaks нашёл секрет$' "$tmp/archive.log"
grep -Eq 'repo=demo attempt=1 rc=1$' "$tmp/archive.log.push"
grep -Eq 'repo=demo attempt=2 rc=1$' "$tmp/archive.log.push"
grep -Fq '[rejected]' "$tmp/archive.log.push"

rm -f -- "$tmp/archive.log" "$tmp/archive.log.push"
run_archive pass > "$tmp/run.out" 2> "$tmp/run.err"
grep -Eq ' demo ok:gitlab-rewritten refs/heads/main$' "$tmp/archive.log"
[[ "$(grep -c 'repo=demo attempt=1 rc=1$' "$tmp/archive.log.push")" == 1 ]]
[[ "$(grep -c '^--- end push ---$' "$tmp/archive.log.push")" == 1 ]]
[[ "$("${target_git[@]}" rev-parse refs/heads/main)" == "$target_commit" ]]
[[ "$("${target_git[@]}" for-each-ref --format='%(objectname)' refs/heads/rewritten/)" == "$commit" ]]

printf 'PASS\n'
