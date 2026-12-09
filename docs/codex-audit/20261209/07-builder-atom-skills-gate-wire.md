## Что сделано

Добавлено правило 33 в `/root/.config/opencode/AGENTS.md`. Hook `git-hooks/pre-commit` — symlink на `git-hooks/dispatch`; блок добавлен в целевой файл перед существующими gate. Другие хуки не менялись.

Точная вставка в правила:

```text
33. Skills quality gate (owner 09.12, HARD, every agent): every custom SKILL.md is checked before commit by `tools/bin/skills-lint <path>`; exit 1 blocks the commit. Creation and edits of custom skills run through the `writing-skills` and `review-skill` methodologies, but the pass/fail verdict comes only from the command, never from prose. Verification: `tools/bin/skills-lint-test` -> PASS.
```

Точная вставка в hook:

```sh
  repo_root=$(git rev-parse --show-toplevel) || exit 1
  staged_skill_paths=$(git diff --cached --name-only --diff-filter=ACM | awk '$0 == "SKILL.md" || $0 ~ /\/SKILL\.md$/')
  if [ -n "$staged_skill_paths" ]; then
    set --
    while IFS= read -r staged_skill_path; do
      [ -n "$staged_skill_path" ] && set -- "$@" "$repo_root/$staged_skill_path"
    done <<EOF_SKILLS
$staged_skill_paths
EOF_SKILLS
    if ! "$repo_root/tools/bin/skills-lint" "$@"; then
      echo "SKILLS-GATE: block" >&2
      exit 1
    fi
    echo "SKILLS-GATE: pass"
  fi
```

## Что это значит

`grep` подтвердил 1 вхождение текста правила и 2 маркера `SKILLS-GATE`; `bash -n` завершился без вывода. Проверка фильтра выбрала `SKILL.md` и `foo/SKILL.md`, пропустив `foo/OTHER.md`.

Симуляция без staged `SKILL.md` не вывела `SKILLS-GATE`. Полный hook завершился ненулевым кодом на существующих `commit-gate`/`pre-commit` проверках среды, поэтому критерий успешного полного запуска симуляции не подтверждён.

## Итог

**Заблокировано:** изменения внесены, но полная симуляция hook не прошла из-за ошибок существующих gate, не связанных с новым блоком.

### Дальнейшие шаги

- Устранить ошибки существующих gate и повторить симуляцию без staged `SKILL.md`.
- Выбор владельца не требуется.
