ATOM: C2 — исправить два дефекта детектора v2
GOAL: починить ложные срабатывания и разрешить законную контрольную точку владельца.

ALLOWED FILES (только эти два):
1. /root/workspaces/tools/opencode-plugins/no-tails/detect.js
2. /root/workspaces/tools/opencode-plugins/no-tails/detect.test.js
Не менять bin/tail-guard (он вызывает detect.js и печатает причины).

ДЕФЕКТЫ (воспроизведены, исправить оба):
A. `OWNER`-регексп написан как `владельц\p{L}*` — слова «владелец»/«владельца» не совпадают. Из-за этого `printf 'Контрольная точка: владелец выдаёт токен\n' | bin/tail-guard -` даёт rc=1 и `CHECKPOINT-OWNER`, а по контракту обязана давать rc=0.
B. `REMNANT` содержит `открытое\s+ограничение` и голое `осталось`, из-за чего блокируются законные внешние ограничения: corpus/ses_dd8acd70fffepaS2T0vFrWJ4u9.txt («значения я не читал» — секрет) и corpus/ses_dd26b9d94ffeCfRonhVZoZfce2.txt («единственное, что осталось непроверенным … потому что оплат ещё не было»).

ТРЕБУЕМОЕ ПОВЕДЕНИЕ:
- Два уровня: BLOCK (rc=1) и NOTE (rc=0, строка печатается с префиксом NOTE:).
- BLOCK: ACCEPT-RESIDUAL, PARTIAL-RESULT, CHECKPOINT-OWNER (в контрольной точке нет слов владелец/owner), CHECKPOINT-LIST, IN-PROGRESS, а также REMNANT/HEADING/STATUS/SENTENCE без внешней причины.
- NOTE вместо BLOCK для строки с REMNANT, если в строке есть внешняя причина: `потому что|из-за|внешн|секрет|токен|оплат|доступ|не читал|по решению владельца|владелец`. Такие строки не блокируют, но печатаются как NOTE.
- «Контрольная точка: <владелец …>» → rc=0, без вывода. «Контрольная точка: агент удалит карантин» → rc=1 CHECKPOINT-OWNER.
- Сохранить все прежние срабатывания: corpus/ses_dd3fd782fffehzl1PIob7ZXz6P.txt обязан остаться rc=1 (PARTIAL-RESULT + CHECKPOINT-OWNER), corpus/ses_ddc6611bdffexyqibn2xQiTaq9.txt («## Что осталось открытым») → rc=1.

CHECKS:
1. `cd /root/workspaces/tools && node --test opencode-plugins/no-tails/detect.test.js` → fail=0, tests ≥ 19, есть кейсы: «владелец выдаёт токен» → 0 причин; «агент удалит карантин» → 1 причина; «…потому что оплат ещё не было» → только NOTE (отдельная функция `classify(text) -> {block:string[], note:string[]}`; `detectTails` остаётся и возвращает block).
2. `bin/tail-guard --corpus <corpus>` → `flagged=N/30` и `notes=M`, N ≥ 4 и N ≤ 7, при этом dd3fd782 и ddc6611b в списке flagged.

PROHIBITIONS: не менять bin/tail-guard, /root/.config/opencode/**, AGENTS.md; не удалять прежние тесты; без сети.

ATOM FAILED IF: п.1 или п.2 не выполнен, или «Контрольная точка: владелец выдаёт токен» блокируется.