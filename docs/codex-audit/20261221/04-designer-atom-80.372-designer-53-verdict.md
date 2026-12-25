## Атом 80.372 — решение архитектора

**Вариант 3. Блокер `method_scope_limit` подтверждён. PR #649 на SHA `f0e70f1e0058c5a6ea6eb136bb7207f4a8c1e45c` сохраняет `FAIL`.** Для принятия именно этого патча как 1 атома требуется утверждённое владельцем исключение из §53.

**Дословный текст §53** — [`/tmp/opencode/kint-fresh/docs/agent-rules/kint/OPERATING-CONTRACT.md:107`](/tmp/opencode/kint-fresh/docs/agent-rules/kint/OPERATING-CONTRACT.md:107)

> 53. Новый или изменённый метод/функция: 1 функция, 1 файл, ≤80 строк на атом; английский PHPDoc с контрактом и инвариантом.

§53 применяется и при переносе ответственности между методами. Ревьюер зафиксировал 3 изменения: замену `applyStatusEnums` на `withBookingStatusFields`, изменение `withKintStatusStage` и изменение `withInvoiceStage`. Патч укладывается в 1 файл и 79 строк diff (`37 + 42`). CI прошёл на указанном SHA. Нарушен отдельный критерий количества функций. [Ревью 80.370, строка 9](/root/workspaces/tools/docs/codex-audit/20261221/10-reviewer-atom-80.370-reviewer-5d-fix3.md:9) · [Интеграция 80.361, строка 15](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.361-integrator-pr-5d-fix.md:15)

**Проект 5d подтверждает границу.** Строка 5 задаёт интерфейс: «Активный маршрут брони и маршрут счетов вызывают 1 метод владельца статусов с уже прочитанными суммами». Строка 71 прямо определяет допустимый объём реализации: «Каждая из 5a и 5d затрагивает больше 1 функции, поэтому её реализация одним неделимым атомом нарушила бы правило проекта». Общий метод нужен обоим маршрутам. При `UNKNOWN` на существующей сделке он исключает `STAGE_ID`, при недоступном enum сохраняет рассчитанную стадию. В маршруте брони вычисление остаётся внутри `try`, чтобы ошибка вернула исходные поля. Эти требования объясняют связанность изменений и сохраняются при повторной приёмке. [Проект 80.206, строка 5](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.206-designer-5ad-interface.md:5) · [Вывод проектировщика, строка 71](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.206-designer-5ad-interface.md:71) · [Патч 80.360, строка 30](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.360-builder-5d-fix.md:30)

**Порядок приёмки PR #649.** Лид может представить владельцу разовое исключение, ограниченное атомом 5d, указанным SHA, файлом `src/SyncEngine.php` и 3 перечисленными изменениями методов. Предмет исключения — только лимит функций. После утверждения и фиксации исключения в действующем контракте независимый ревьюер сверяет его с SHA и повторяет приёмку по остальным критериям. До этого действует `verdict=FAIL rc=1 reason=method_scope_limit`. Доказательство CI относится к совокупному патчу на указанном SHA. Для промежуточных PR прохождение PHPStan не установлено.

**Точная английская фраза для карточки ревьюера**

> Return `FAIL` with `reason=method_scope_limit` whenever a product PHP atom adds or changes more than 1 function or method, including a refactor that changes a helper and its callers, unless the governing contract records an owner-approved exception covering the exact atom, head SHA, file and methods under review.

**Итог.** Решение архитектора по атому 80.372 готово. Для приёмки PR #649 в текущем виде нужно согласование исключения.

PASS
