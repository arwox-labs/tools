## Атом 80.379 · офлайн-ревью PR #649

PR #649 одобрен для проверенного head. Оба замечания 80.271 устранены. Блокирующих дефектов и нарушений контракта в проверенном diff не выявлено.

**Исключение §53.** Артефакт 80.378 фиксирует PR #650 как `MERGED` через squash: «Новый SHA `main` — `92eacd5255cddc2ab9fcd3a4ce5d555c1511514d`». Точный текст добавления в `OPERATING-CONTRACT.md` приведён в полном отчёте 80.376. [Слияние PR #650](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.378-integrator-merge-doc-650.md:7) · [Сводка 80.376](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.376-integrator-docdiff-650.md:3)

> Исключение владельца от 21.12.2026 по решению архитектора 80.372: атом 5d, PR #649, SHA f0e70f1e0058c5a6ea6eb136bb7207f4a8c1e45c, файл src/SyncEngine.php, методы withBookingStatusFields, withKintStatusStage, withInvoiceStage — разрешено изменить до 3 методов в одном атоме; лимит 80 строк и 1 файл сохраняются.

[Дословный diff PR #650](/tmp/opencode/kint-b24-lego/.agent-work/atom-80.376-report.md:27)

**История коммитов.** Сохранённое сравнение GitHub показывает `status: ahead`, `ahead_by: 2` и общую базу `59ffea95d2862acd6883282dfefd8335878cec58`. Коммит слияния PR #647 — `f98196cca4a76575bad0236c0f3a138a6c4e28c9` — совпадает с зафиксированной базой PR #649. Это закрывает пробел в доказательстве ancestry из 80.367. [Сравнение и merge commit](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.369-integrator-ancestry-5d-fix.md:3) · [База PR #649](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.361-integrator-pr-5d-fix.md:4) · [Предыдущее ревью](/root/workspaces/tools/docs/codex-audit/20261221/10-reviewer-atom-80.367-reviewer-5d-fix2.md:6)

**Diff и лимит.** Повторный расчёт SHA-256 по сохранённому выводу `gh pr diff` дал `9affd9398eab591dcf7c9a17e57fd9a058a768d631932928dfa7c2c8ee5a94a1`. Пересчёт дал `+37/-42`: 79 строк в `src/SyncEngine.php`, в пределах лимита 80. Содержимое совпало с патчем 80.360 после нормализации подписей 3 блоков diff. Это подтверждает результат 80.367. Для сырого diff применяется хеш 80.366, который заменяет зависимый от форматирования `afe04cf9…` из 80.361. [Хеш 80.366](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.366-integrator-pr-diff-5d-fix.md:3) · [Патч 80.360](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.360-builder-5d-fix.md:24) · [Сверка 80.367](/root/workspaces/tools/docs/codex-audit/20261221/10-reviewer-atom-80.367-reviewer-5d-fix2.md:4)

**Обе правки 80.271 подтверждены.**

- В `withBookingStatusFields()` присваивание `STAGE_ID` защищено `if ($stage !== null)`. Для `UNKNOWN` на существующей сделке выполняется `unset($fields['STAGE_ID'])`. [Сохранённый diff](/tmp/opencode/kint-b24-lego/.agent-work/atom-80.366-report.md:79)
- В `withKintStatusStage()` вызов `withBookingStatusFields()` выполняется внутри прежнего `try`. При исключении `catch` устанавливает `bookingStatusProjectionFailed`, регистрирует `status_source_unavailable`, пишет предупреждение и возвращает исходные `$fields`. [Сохранённый diff](/tmp/opencode/kint-b24-lego/.agent-work/atom-80.366-report.md:30) · [Замечания 80.271](/root/workspaces/tools/docs/codex-audit/20261221/10-reviewer-atom-80.271-reviewer-5d-abs.md:3)

**CI.** В сохранённом JSON проверка `test` №156984009152 имеет `status: completed`, `conclusion: success` и `head_sha: f0e70f1e0058c5a6ea6eb136bb7207f4a8c1e45c`. Запись связывает проверку с PR #649 и тем же head. [JSON проверки](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.361-integrator-pr-5d-fix.md:15)

PASS

REVIEW: sha=f0e70f1e0058c5a6ea6eb136bb7207f4a8c1e45c verdict=PASS rc=0
