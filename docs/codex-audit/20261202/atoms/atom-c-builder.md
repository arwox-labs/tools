ATOM: C — детектор хвостов v2 и машинный гейт
GOAL: написать детектор остаточных формулировок v2 и CLI-гейт, который ловит реальные хвосты из корпуса.

ALLOWED FILES (только эти три, создавать/менять):
1. /root/workspaces/tools/opencode-plugins/no-tails/detect.js
2. /root/workspaces/tools/opencode-plugins/no-tails/detect.test.js
3. /root/workspaces/tools/bin/tail-guard (исполняемый, chmod +x)

INPUTS: /root/workspaces/projects/.agent-work/tails-20261202/FACTS.md, corpus/*.txt (29 реальных финалов). Эталон старого детектора: /root/.config/opencode/plugins/no-tails/detect.js (читать, не менять).

CONTRACT:
- detect.js экспортирует `detectTails(text) -> string[]` (пустой массив = чисто). Без зависимостей, чистые функции, ESM.
- Обязан ловить минимум эти классы (каждый — отдельный reason с префиксом):
  ACCEPT-RESIDUAL: строка, начинающаяся с «⚪», если в ней есть «остаток/осталось/проверяет агент/не проверено/проверит владелец/позже» (⚪ допустим только с указанием, что именно владелец делает, и без слов «остаток/осталось/позже»);
  PARTIAL-RESULT: «Итог: N из M пройдено» / «N из M провалено» / «частично» / «partially»;
  REMNANT: «Остаток:», «Осталось:», «остаётся», «не доделан», «не закрыт», «не завершен», «не успел», «отложен», «deferred», «next steps», «## Не доделано»;
  CHECKPOINT-OWNER: «Контрольная точка: …» допустима, только если действие выполняет владелец (слова «владелец/owner»), иначе reason;
  CHECKPOINT-LIST: за контрольной точкой идёт список — reason;
  IN-PROGRESS: «в работе», «продолжаю», «буду делать», «запущено в фоне» в последних 5 строках.
- Код в ```-блоках и в обратных кавычках игнорировать (как в v1).
- tail-guard: `tail-guard <file|->` печатает причины, rc=0 чисто, rc=1 хвост, rc=2 ошибка ввода. `tail-guard --corpus <dir>` печатает `flagged=N/M` и список файлов, rc=0 всегда.

CHECKS:
1. `cd /root/workspaces/tools && node --test opencode-plugins/no-tails/detect.test.js` → все тесты pass, тестов ≥ 12, среди них 6 позитивных кейсов из corpus (взять реальные строки) и 4 чистых текста без ложных срабатываний.
2. `bin/tail-guard --corpus /root/workspaces/projects/.agent-work/tails-20261202/corpus` → `flagged=N/30`, N ≥ 6.
3. `printf 'Готово. Гейт 0 0, тесты 12/12 pass.\n' | bin/tail-guard -` → rc=0 (чистый текст не блокируется). И `printf '⚪ Остаток: карантин 32 МБ — проверяет агент\n' | bin/tail-guard -` → rc=1.

PROHIBITIONS: не трогать /root/.config/opencode/**; не менять AGENTS.md; не удалять v1; без сети; никаких новых файлов кроме трёх; тесты не должны обращаться к БД opencode.

ATOM FAILED IF: check 1 или 2 не выполнен, или детектор ловит строку "✅ Гейт 0 0, тесты 12/12 pass" как хвост.