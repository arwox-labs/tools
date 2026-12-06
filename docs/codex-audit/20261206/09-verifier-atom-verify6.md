### K1. Инвентаризация — PASS

```bash
python3 -c "import json;print(len(json.load(open('/root/workspaces/projects/docs/plans/project-stacks.json'))))"
```

Вывод

```text
54
```

### K2. Шесть блоков контракта — PASS

```bash
grep -c '^| [1-6] |' /root/workspaces/projects/docs/plans/2026-12-06-init-contract.md
```

Вывод

```text
6
```

### K3. Глобальная установка project-init — PASS

```bash
head -3 /root/.agents/skills/project-init/SKILL.md
```

Вывод

```text
---
name: project-init
description: Инициализирует проект по контракту S2 и проверяет результат; применяется по запросам «инициализируй проект», «настрой проект» или «project init».
```

### K4. Три проекта с флагом — PASS

```bash
bash /root/workspaces/tools/bin/project-init-check --all | tail -1
```

Вывод

```text
покрытие: 3/54
```

### K5. Проверка ytDownloader — PASS

```bash
bash /root/workspaces/tools/bin/project-init-check /root/workspaces/projects/ytDownloader; echo rc=$?
```

Вывод

```text
OK /root/workspaces/projects/ytDownloader
rc=0
```

### K6. В глобальном каталоге навыков 14 записей с superpowers — PASS

```bash
ls /root/.agents/skills | grep -c superpowers
```

Вывод

```text
14
```

PASSPORT: PASS
