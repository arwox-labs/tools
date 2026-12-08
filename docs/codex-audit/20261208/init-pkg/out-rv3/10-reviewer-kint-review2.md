VERDICT: FAIL  
REVIEWED-SHA 21b4dd1888a1822c30a1cea97673ce93cff89413

**Нужны правки.** Инициализация получила `READY`. В документации проверенной ветки обнаружены 2 расхождения.

1. **P2 · Паспорт ошибочно относит 4 поля к полям без указанного источника KINT.** `SyncEngine` вызывает `FieldMapper::dealGuestCardFields()`. Для `GC_NUMBER` метод читает `НомерКарты` или `Номер`, для `GC_ROOM` использует переданный номер комнаты либо поля карточки, для `ACTUAL_DEPARTURE` и `PLANNED_DEPARTURE` читает `ФактическийВыезд` и `ПлановыйВыезд`. Из паспорта следует, что эти соответствия ещё предстоит установить. Следует указать известные соответствия и отдельно обозначить, проверялось ли заполнение полей на живых данных. [Паспорт, строка 75](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/passport/init.md:75) · [Маппинг](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/FieldMapper.php:286) · [Вызов при синхронизации](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php:2653)
2. **P3 · Индекс направляет читателя к неверному пункту контракта.** Диапазон раздела 11 указан верно, но его описание относит правило о единственном гейте `bin/check.sh` к §45–47. Это правило начинается в §48 раздела 12. Упоминание гейта следует перенести в описание раздела 12. [Индекс, строка 26](/root/workspaces/projects/clients/sanatory-avto/kint-b24/AGENTS.md:26) · [Контракт, §48](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/agent-rules/kint/OPERATING-CONTRACT.md:101)

**Результаты обязательных проверок**

| Проверка | Фактический результат |
|---|---|
| `git diff --stat origin/main...HEAD` | `5 files changed, 435 insertions(+), 200 deletions(-)` |
| Контракт после удаления 3 строк заголовка | `diff` завершился с кодом `0`, вывод пуст |
| Корневой `AGENTS.md` | 46 строк при лимите 120. Раздел 11 указывает §45–47, раздел 12 указывает §48–54 |
| Паспорт и чек-лист | 11 разделов, 0 незаполненных подстановок. Чек-лист указывает `READY`. Отметка «Отсутствует» относится к `.agent/needs.json`, что подтверждено |
| `src/`, `bin/`, `tests/` | `git diff --name-only origin/main...HEAD -- src/ bin/ tests/` дал пустой вывод |

Обе проверки состояния завершились с кодом `0`. `init-flag check .` вывел `STATE=ready`. Дословный вывод `project-init-check --status-json .`:

```json
{"version":1,"verdict":"READY","target":".","reasons":[]}
```

**Дальнейшие шаги**

- Исполнителю исправить 2 описания. Лиду передать новый SHA на повторное ревью. Решение владельца не требуется.
