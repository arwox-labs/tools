## 1. Замеры 3 блоков

Источник — `/root/.config/opencode/AGENTS.md`. Для каждой строки использованы `sed -n "${n}p" /root/.config/opencode/AGENTS.md | wc -c` и `printf '%s\n' "$rewrite" | wc -c`. Оба замера включают номер правила и перевод строки. `delta = after − before`, в байтах.

| Строки | Предлагаемая замена целиком | Замер |
|---|---|---|
| 11–11 | ``1. Apply ponytail: check need, then stdlib, native platform, installed dependency, 1 line, minimal code. YAGNI: no speculative work or abstraction for 1 implementation. Mark shortcuts `# ponytail: <ceiling and upgrade path>`.`` | `before=271 after=226 delta=-45` |
| 13–13 | `2. Apply TDD (red, minimal green, refactor). Run all TZ-named tests. If barred from running them, report the command.` | `before=181 after=118 delta=-63` |
| 14–14 | `3. Apply change control. Edit only files named in the TZ. Never touch or revert another agent's uncommitted changes.` | `before=100 after=117 delta=+17` |

## 2. Суммарный эффект

**552 → 461 байт. Экономия — 91 байт, или 0,158% от 57 537 байт** в 5 входных файлах. Знаменатель измерен командой `wc -c /root/.config/opencode/AGENTS.md /root/.codex/AGENTS.md /root/.config/opencode/{REPORT-FORMAT,SELF-CHECK,LOOP-BREAKER}.md`. В строках 11 и 13 методы уже были названы, поэтому приписать всю экономию их названиям нельзя.

## 3. Практическое правило

Название метода экономит байты, когда заменяет знакомую последовательность действий, а рядом достаточно оставить местные требования и исключения. Если после названия всё равно приходится указывать и разрешённые файлы, и запрет трогать чужие правки, как в строке 14, замена удлиняет инструкцию.

## 4. Вердикт

**Можно продолжать точечно.** Строки 11 и 13 вместе экономят 108 байт. Условие для отказа от замены — после сохранения всех обязательных действий и исключений экономия составляет 0 байт или меньше. По этому критерию строку 14 стоит оставить в исходном виде.

PASS
