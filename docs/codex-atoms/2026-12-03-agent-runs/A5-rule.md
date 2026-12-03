Цель: зафиксировать правило хранения транскриптов агентов в репозитории и подключить его в AGENTS.md.

Разрешённые файлы: /root/workspaces/projects/docs/agent-rules/global/agent-runs-persistence.md (новый), /root/workspaces/projects/AGENTS.md (одна вставка).

Контракт для agent-runs-persistence.md (≤60 строк, русский, UTF-8):
- Заголовок `# Хранение переписки агентов в репозитории (владелец 03.12)`.
- Раздел «Где архив»: `<repo>/docs/agent-runs/<YYYY-MM-DD>/<HHMMSS>-<agent>-<ses8>-<slug>.md` + `manifest.json` в том же каталоге.
- Раздел «Кто пишет»: плагин `agent-runs` (OpenCode, событие `session.idle`), `tools/bin/agent-runs-save` для ручного и финального сохранения, `codex-role` сохраняет rollout Codex рядом с артефактом (`*.transcript.jsonl`).
- Раздел «Обязанность агента»: перед финальным ответом выполнить `tools/bin/agent-runs-save --session $OPENCODE_SESSION_ID` в репозитории работы; в ответе указать путь архива (`docs/agent-runs/...`).
- Раздел «Что запрещено»: писать транскрипты вне `<repo>/docs/agent-runs`; редактировать `opencode.db`; коммитить секреты (действует pre-commit gitleaks); обрезать переписку вручную.
- Раздел «Ограничения»: файл ≤3 МиБ, крупнее — `*.partNN.md`; 5 МиБ — предел pre-commit.
- Раздел «Как проверить»: `tools/bin/session-archive --help`; `ls docs/agent-runs/$(date +%F) | head`; `git log --oneline -1 -- docs/agent-runs`.

Вставка в AGENTS.md: после блока про секреты и инструменты добавить 3 строки:
`- Переписка агентов хранится в репозитории: перед финальным ответом \`tools/bin/agent-runs-save\` пишет транскрипт в \`docs/agent-runs/<date>/\`; правило — \`docs/agent-rules/global/agent-runs-persistence.md\`.`
Не менять другие разделы AGENTS.md.

Проверки:
1) `test -s /root/workspaces/projects/docs/agent-rules/global/agent-runs-persistence.md` → rc=0, `wc -l` ≤ 60.
2) `grep -c "agent-runs-save" /root/workspaces/projects/AGENTS.md` → ≥1.
3) `tools/bin/utf8-guard /root/workspaces/projects/docs/agent-rules/global/agent-runs-persistence.md /root/workspaces/projects/AGENTS.md` → rc=0 (если utf8-guard нет — `file -i` показывает utf-8).

Запреты: не менять другие файлы проекта, не делать git-коммитов, не трогать tools/.
Провал: правило не содержит путь docs/agent-runs или AGENTS.md потерял прежние строки (`git diff --stat` больше 5 добавленных строк).