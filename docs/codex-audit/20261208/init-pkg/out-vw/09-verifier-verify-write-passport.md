Дата: 2026-12-08  
Источник: проверки атома verify-write-passport и verifier out-v2  
Связи: docs/plans/2026-12-07-project-init-skill-package/INDEX.md; docs/decisions/20261208-project-init-decisions.md

## Проверка

| № | Критерий | Дословный вывод | Код выхода | Вердикт |
|---|---|---|---:|---|
| 1 | Все 7 файлов побайтово совпадают | (пусто) | 0 | PASS |
| 2 | В `INDEX.md` нет строк со старым именем | `0` | 1 | PASS |
| 3 | В `INDEX.md` есть 2 строки с актуальным именем | `2` | 0 | PASS |
| 4 | Файл решений существует и непуст | (пусто) | 0 | PASS |
| 5 | Все 14 инструментов доступны для исполнения | (пусто) | 0 | PASS |
| 6 | Проверка версии навыка возвращает 1 совпадающую строку | `1` | 0 | PASS |
| 7 | В каталоге пакета в дереве `origin/main` ровно 8 записей | `8` | 0 | PASS |

В проверке 2 код `1` у `grep -c` означает отсутствие совпадений. Полученное число `0` соответствует критерию.

Команды проверок 1–6 в порядке выполнения по номерам:

```bash
# 1
for f in 00-overview.md 01-architecture-convergence.md 02-config-schema.md 03-roles-scenarios.md 04-languages-manifests.md 05-patterns-registry.md 06-acceptance-open-questions.md; do cmp -s /tmp/opencode/init-skill/$f /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/$f || echo DIFF $f; done

# 2
grep -c '06-acceptance-and-open-questions' /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/INDEX.md

# 3
grep -c '06-acceptance-open-questions' /root/workspaces/projects/docs/plans/2026-12-07-project-init-skill-package/INDEX.md

# 4
test -s /root/workspaces/projects/docs/decisions/20261208-project-init-decisions.md

# 5
for t in claim-guard tails task-block atom-gate todo-gate delegation-audit tail-guard codex-role codex-atom init-flag cred-find skill-add safe-delete utf8-guard; do test -x /root/workspaces/tools/bin/$t || echo MISSING $t; done

# 6
grep -c 'version: 2.2' /root/.agents/skills/project-init/SKILL.md
```

Для проверки 7 действовал запрет на запуск команд Git. Следующая команда прочитала локальную ссылку `refs/remotes/origin/main`, прошла от коммита до дерева каталога пакета и подсчитала его непосредственные записи:

```bash
python3 -B - <<'PY'
from pathlib import Path
import zlib
g=Path('/root/workspaces/projects/.git')
if g.is_file(): g=(g.parent/g.read_text().strip().split(': ',1)[1]).resolve()
if (g/'commondir').exists(): g=(g/(g/'commondir').read_text().strip()).resolve()
ref='refs/remotes/origin/main'
sha=(g/ref).read_text().strip() if (g/ref).exists() else next(l.split()[0] for l in (g/'packed-refs').read_text().splitlines() if l.endswith(' '+ref))
def obj(sha):
    return zlib.decompress((g/'objects'/sha[:2]/sha[2:]).read_bytes()).split(b'\0',1)[1]
def entries(sha):
    data=obj(sha)
    while data:
        name,rest=data.split(b'\0',1)
        yield name.split(b' ',1)[1],rest[:20].hex()
        data=rest[20:]
tree=obj(sha).splitlines()[0].split()[1].decode()
for name in b'docs/plans/2026-12-07-project-init-skill-package'.split(b'/'):
    tree=dict(entries(tree))[name]
print(sum(1 for _ in entries(tree)))
PY
```

## Вывод

Состояние пакета прошло 7 из 7 проверок. Проверка наличия `/root/workspaces/projects/docs/passport/20261208-init-skill-package-persist.md` вернула `ABSENT`. В режиме только для чтения подтверждена последняя строка отчёта. Проверка последней строки файла на диске остаётся за лидом после сохранения.

**Дальнейшие шаги**

- Лид сохраняет отчёт по указанному пути и сверяет последнюю строку файла. Участие владельца не требуется.

PASSPORT: PASS
