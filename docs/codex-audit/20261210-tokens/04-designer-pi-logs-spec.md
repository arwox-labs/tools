# 04-designer-pi-logs.md — PI-LOGS-SPEC

## 1. Диагноз

Отказ корректен. У `project-init` есть 3 формы: без аргументов, `--dry-run` и `--logs <card.json>`. У `project-init-run` есть 2 режима: без аргументов и `--dry-run`. Приём карточки выполняет отдельная программа `project-init-log`. Путь обязателен, поскольку программа читает JSON из переданного файла. [SKILL.md:12–20](/root/.agents/skills/project-init/SKILL.md:12) · [SKILL.md:46](/root/.agents/skills/project-init/SKILL.md:46) · [project-init-log:15–32](/root/workspaces/tools/bin/project-init-log:15)

Потерю хода объясняет содержимое отказа. Я воспроизвёл `project-init-run --logs`: `rc=2`, stdout пуст, stderr содержит только `usage: project-init-run [--dry-run] [--root DIR] [--state-root DIR]`. Общая ветка парсера завершается до вызова `project-init-check`. Строка показывает 2 тестовых параметра, но по ней нельзя узнать, кто принимает карточку и где взять данные для неё. [project-init-run:4](/root/workspaces/tools/bin/project-init-run:4) · [project-init-run:17–38](/root/workspaces/tools/bin/project-init-run:17) · [SKILL.md:26](/root/.agents/skills/project-init/SKILL.md:26)

Агенту требовались 2 сведения: **из чего собрать карточку** и **куда её передать**. Схема требует наблюдение и проверяемый результат, а для `FACT` — ещё и доказательства с привязкой к источнику. Инструкция описывает приём уже предоставленной карточки. Артефакт анализа `proposal.json` имеет другую схему, поэтому подстановка его пути не решает задачу. Даже если анализ не успел создать артефакты, в этом инциденте доступны команда, её `rc`, текст ошибки и строки парсера, объясняющие результат. [log-card.md:3–15](/root/.agents/skills/project-init/references/log-card.md:3) · [project-init-log:49–59](/root/workspaces/tools/bin/project-init-log:49) · [project-init-log:67–92](/root/workspaces/tools/bin/project-init-log:67) · [project-init-run:30](/root/workspaces/tools/bin/project-init-run:30) · [project-init-run:245–249](/root/workspaces/tools/bin/project-init-run:245)

## 2. Спецификация исправления

Добавить следующий текст после инструкции о вызове `project-init-log`. Он задаёт действие при отсутствии пути и сохраняет действующее правило для уже предоставленной карточки. [SKILL.md:40–46](/root/.agents/skills/project-init/SKILL.md:40) · [log-card.md:3–15](/root/.agents/skills/project-init/references/log-card.md:3)

```text
If proposal intake is requested without a card path, continue in the same turn.
Collect the finding from the current project's run: the observed command,
exit status and relevant output, or a verified file and line range. Use the
run's report.md and findings in proposal.json as evidence when available.
The failed invocation itself can supply evidence if no artifacts were produced.

Build 1 new card from that evidence using
/root/.agents/skills/project-init/references/log-card.md. Save it outside
the project in the run's writable scratch space and set CARD to its absolute
path. If a card was supplied, use its path as CARD and preserve its contents.
From the affected project root, run:
  /root/workspaces/tools/bin/project-init-log "$CARD"

Read the intake receipt or follow the refusal handling in references/log-card.md.
A runner usage error does not complete proposal intake. Never invent an extra
mode, including `--logs auto`, or infer a card from the latest run.
```

В runner добавить проверку **исходного списка аргументов** до цикла разбора: только `argc == 1` и `argv[1] == "--logs"` дают строку из § 3 в stderr и `exit 2`. Проверка до цикла существенна: после `shift` вызов `--dry-run --logs` тоже имел бы остаток `--logs`. Ветка завершается до проверки проекта, записи артефактов и вызова приёмника. `--logs auto` как новый режим запрещён. Вызовы **runner** с путём, `auto` или сочетанием флагов сохраняют обычную ошибку аргументов. На уровне **команды** `--logs <card.json>` по-прежнему передаёт явно указанный файл в `project-init-log`. [project-init-run:17–38](/root/workspaces/tools/bin/project-init-run:17) · [SKILL.md:12–20](/root/.agents/skills/project-init/SKILL.md:12) · [project-init-log:15–32](/root/workspaces/tools/bin/project-init-log:15)

## 3. Контракт сообщений

**Отказ runner при `project-init-run --logs`.** Предлагаемый код `E_LOG_CARD_REQUIRED`. `rc=2`, stdout пуст. В stderr ровно следующая строка компактного JSON с завершающим `LF`. Поле `source` задаёт источник данных, `schema` — формат карточки, `next` — буквальную команду после присвоения `CARD`. Строка `usage` не добавляется. Канал и статус соответствуют существующей ошибке аргументов. [project-init-run:4](/root/workspaces/tools/bin/project-init-run:4) · [project-init-run:30](/root/workspaces/tools/bin/project-init-run:30) · [log-card.md:3–15](/root/.agents/skills/project-init/references/log-card.md:3)

```json
{"code":"E_LOG_CARD_REQUIRED","source":"Build CARD from the current project run's observed command, exit status and relevant output or verified file:line evidence.","schema":"/root/.agents/skills/project-init/references/log-card.md","next":"/root/workspaces/tools/bin/project-init-log \"$CARD\""}
```

**Успех приёма карточки.** `project-init-log "$CARD"` возвращает `rc=0` и 1 строку JSON в stdout с завершающим `LF`. При наличии ID точный формат следующий. `<key>` — 64 строчные шестнадцатеричные цифры SHA-256, `<id>` — ID созданной задачи с обычным JSON-экранированием. Если приёмник получил `None` вместо ID, поле `id` целиком отсутствует. [project-init-log:6–13](/root/workspaces/tools/bin/project-init-log:6) · [project-init-log:145–146](/root/workspaces/tools/bin/project-init-log:145) · [project-init-log:202–208](/root/workspaces/tools/bin/project-init-log:202)

```json
{"code":"OK","key":"<key>","outcome":"created","id":"<id>"}
```

```json
{"code":"OK","key":"<key>","outcome":"created"}
```

Для проверки успеха нужен `outcome:"created"`. Диагностический `--check` выдаёт `OK` с ключом ещё до подачи. Хотя справочник упоминает `existing`, действующий приёмник отвечает на найденный дубликат кодом `E_DUPLICATE` и `rc=3`. [project-init-log:145–148](/root/workspaces/tools/bin/project-init-log:145) · [project-init-log:168–175](/root/workspaces/tools/bin/project-init-log:168) · [log-card.md:5–13](/root/.agents/skills/project-init/references/log-card.md:5)

## 4. Приёмка — 3 проверки

Ниже приведены команды для проверки после реализации. В этой сессии воспроизведено только исходное поведение из § 1.

**1. Путь отсутствует.** Сравнить статус и оба потока побайтно. Старая строка `usage`, дополнительный текст, потеря кавычек вокруг `$CARD` или вывод в неверный поток должны провалить проверку. [project-init-run:17–30](/root/workspaces/tools/bin/project-init-run:17) · [SKILL.md:28–30](/root/.agents/skills/project-init/SKILL.md:28)

```bash
python3 - <<'PY'
import json
import subprocess

expected = {
    "code": "E_LOG_CARD_REQUIRED",
    "source": "Build CARD from the current project run's observed command, exit status and relevant output or verified file:line evidence.",
    "schema": "/root/.agents/skills/project-init/references/log-card.md",
    "next": '/root/workspaces/tools/bin/project-init-log "$CARD"',
}
line = (json.dumps(expected, separators=(",", ":")) + "\n").encode()
p = subprocess.run(["/root/workspaces/tools/bin/project-init-run", "--logs"],
                   capture_output=True)
assert (p.returncode, p.stdout, p.stderr) == (2, b"", line), p
print("PASS missing-card")
PY
```

Ожидаемый stdout: `PASS missing-card`, `rc=0`.

**2. Подсказка не открывает новый режим.** Проверить `auto`, явный путь у runner, лишний путь и обе перестановки флагов. Все варианты должны сохранить исходную ошибку парсера. [SKILL.md:12–20](/root/.agents/skills/project-init/SKILL.md:12) · [project-init-run:4](/root/workspaces/tools/bin/project-init-run:4) · [project-init-run:17–32](/root/workspaces/tools/bin/project-init-run:17)

```bash
python3 - <<'PY'
import subprocess

runner = "/root/workspaces/tools/bin/project-init-run"
usage = b"usage: project-init-run [--dry-run] [--root DIR] [--state-root DIR]\n"
for args in (["--logs", "auto"], ["--logs", "card.json"],
             ["--logs", "a.json", "b.json"], ["--dry-run", "--logs"],
             ["--logs", "--dry-run"]):
    p = subprocess.run([runner, *args], capture_output=True)
    assert (p.returncode, p.stdout, p.stderr) == (2, b"", usage), (args, p)
print("PASS interface")
PY
```

Ожидаемый stdout: `PASS interface`, `rc=0`.

**3. Переход от отказа до квитанции.** В интеграционном стенде задать `PROJECT` как абсолютный путь к тестовому проекту, `CARD` — как абсолютный путь к валидной карточке этого проекта, `QUEUE` — как отдельную тестовую очередь Beads, `STATE` — как отдельный каталог состояния. Для первого приёма в очереди должен отсутствовать ключ карточки, а её проверка должна выдавать заявленное числовое значение. Команда ниже читает `next` из настоящего отказа, подставляет путь как 1 аргумент и направляет запись в тестовую очередь. Проверка вычисляет ожидаемый ключ независимо от квитанции. [project-init-log:17–31](/root/workspaces/tools/bin/project-init-log:17) · [project-init-log:64–66](/root/workspaces/tools/bin/project-init-log:64) · [project-init-log:145–155](/root/workspaces/tools/bin/project-init-log:145) · [project-init-log:168–175](/root/workspaces/tools/bin/project-init-log:168) · [project-init-log:200–208](/root/workspaces/tools/bin/project-init-log:200)

```bash
python3 - "$PROJECT" "$CARD" "$QUEUE" "$STATE" <<'PY'
import hashlib, json, os, shlex, subprocess, sys
from pathlib import Path

project, card, queue, state = map(Path, sys.argv[1:])
assert all(p.is_absolute() for p in (project, card, queue, state))
root = project.resolve()
runner = "/root/workspaces/tools/bin/project-init-run"
p = subprocess.run([runner, "--logs"], cwd=root, capture_output=True)
assert p.returncode == 2 and p.stdout == b"", p
command = shlex.split(json.loads(p.stderr)["next"])
assert command == ["/root/workspaces/tools/bin/project-init-log", "$CARD"]

data = json.loads(card.read_bytes())
folder = os.path.relpath((root / data["folder"]).resolve(), root)
identity = json.dumps([str(root), folder, data["subject"]],
                      ensure_ascii=False, separators=(",", ":")).encode()
key = hashlib.sha256(identity).hexdigest()

p = subprocess.run([command[0], str(card), "--queue-dir", str(queue),
                    "--state-root", str(state)], cwd=root, capture_output=True)
assert p.returncode == 0, (p.returncode, p.stdout, p.stderr)
receipt = json.loads(p.stdout)
assert isinstance(receipt.get("id"), str) and receipt["id"], receipt
expected = {"code": "OK", "key": key, "outcome": "created", "id": receipt["id"]}
assert p.stdout == (json.dumps(expected, separators=(",", ":")) + "\n").encode()
print("PASS intake")
PY
```

Ожидаемый stdout: `PASS intake`, `rc=0`.

**Вердикт: решение готово.** `PASS` относится к спецификации. Проверка реализации предстоит после изменения skill и runner.

**Дальнейшие шаги**

- Исполнителю применить § 2 и прогнать 3 проверки из § 4. Решение владельца не требуется.

PASS
