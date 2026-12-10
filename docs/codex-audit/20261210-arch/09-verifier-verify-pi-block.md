### 1. `project-init-run-test` — UNVERIFIED

Команда завершилась с кодом `1` до вывода итогов тестов.

```text
mktemp: failed to create directory via template ‘/tmp/tmp.XXXXXXXXXX’: Read-only file system
```

### 2. `project-init-checks-test` — PASS

```text
TESTS: 4 passed, 0 failed
```

### 3. `project-init-checks` и число записей в `checks.tsv` — PASS

Вывод валидатора:

```text
CHECKS: 27
```

Вывод `awk -F '\t' 'NR > 1 && NF {rows++} END {print rows}'` для `checks.tsv`, исключая заголовок и пустые строки:

```text
27
```

### 4. Условие для `checker_verdict_` — PASS

`grep -c` вернул число совпадающих строк:

```text
1
```

`grep -n` показал условие целиком:

```text
249:if diagnosis and diagnosis != "-": findings.append(f"checker_verdict_{diagnosis.lower()}")
```

### 5. Раздел, версия и дата конституции — PASS

```text
346:### Контекст и локальные правила проекта — owner authorization, 2026-12-10
358:**Version**: 1.7.0 | **Ratified**: 2026-08-26 | **Last Amended**: 2026-12-10
```

PASSPORT: FAIL: 4 из 5 критериев подтверждены. Для project-init-run-test результат UNVERIFIED, поскольку sandbox запретил создание временного каталога.
