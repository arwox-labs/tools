**Реализовано.** Изменён только [project-init/SKILL.md](/root/.agents/skills/project-init/SKILL.md:125). Обе ветки `FULL` ссылаются на общий раздел приёма материалов.

- `grep -c` → `5`.
- `skills-lint` → `issues=0`, код `0`.
- Раздел занимает 10 строк. В проверенном diff 31 строка, удалено 0 строк. Новый цикл инициализации не добавлен.

```diff
--- before/SKILL.md
+++ after/SKILL.md
@@ -124,0 +125,10 @@
+## Shared FULL intake
+
+After status and scope checks, apply this section to the first task in both FULL branches.
+
+- **Materials intake** — Use the task message for video, photo, and link submissions. Reference each original by its attachment name, URL, or path to an owner-supplied file already in scope. Add a timestamp or other locator where relevant.
+- **Source review** — Review each accessible source in place before asking questions. Record a task-relevant observation and its locator for each source. If a source is unreadable or inaccessible, record why and which decision depends on it.
+- **Owner questions** — Use the built-in `question` panel for unresolved owner decisions affecting scope, business behavior, or acceptance. Ask about 1 decision per question.
+- **AS-IS / TO-BE** — Before design, describe how the process works today, the required change, and the observable criterion that will confirm the result.
+- **Implementation handoff** — Record all mandatory answers before handing off to implementation. Until then, name the open decisions and the design or implementation work each blocks in the task-channel summary. Preserve the existing init write and scaffold limits.
+
@@ -126,0 +137,2 @@
+Apply [Shared FULL intake](#shared-full-intake) before choosing a design for the existing project.
+
@@ -133,0 +146,2 @@
+
+Apply [Shared FULL intake](#shared-full-intake) before proposing a scaffold. Apply the interview limits below to all owner questions in this branch.
```

Временный снимок для diff остался в `/tmp/project-init-intake-before.0xJ7Wv`. Журнал `safe-delete` доступен только для чтения.

PASS
