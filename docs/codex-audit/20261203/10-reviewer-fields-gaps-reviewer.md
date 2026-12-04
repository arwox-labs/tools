**VERDICT: FAIL** по дизайну. Провален **T2**. Тезисы **T1, T3, T4, T5, T6 и T7 — PASS**. Проверка относится к предложенному поведению. Файлы не изменялись, тесты реализации и дозаполнение Б24 не запускались.

| Тезис | Оценка | Основание |
|---|---|---|
| T1 | **PASS** | Дизайн сохраняет существующий `CONTACT_ID` и разрешает запись даты только при однозначном соответствии гостю. При отсутствии привязки выбор идёт по ID из шапки, а при его отсутствии — по наименьшему нормализованному ID гостя с ФИО. Дата и контакт берутся из одной пары. Проверка переставляет гостей и сверяет оба значения в исходящем запросе. Это закрывает зависимость текущего кода от `Гости[0]`. [Дизайн:7](/root/workspaces/tools/docs/codex-audit/20261203/04-designer-fields-gaps-designer.md:7) · [Дизайн:13](/root/workspaces/tools/docs/codex-audit/20261203/04-designer-fields-gaps-designer.md:13) · [FieldMapper.php:348](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/FieldMapper.php:348) |
| T2 | **FAIL** | Для гостя с ФИО без устойчивого ID дизайн предписывает «фиксируем строку для сверки». Контакт для такого гостя не создаётся, хотя T2 требует его для **каждого** гостя с ФИО. Остальные части тезиса учтены в дизайне: источник `BIRTHDATE` — `GetGuestData` по ID этого человека, общий номер не объединяет гостей, ошибка чтения сохраняет известную дату. В текущем коде есть второй источник даты из строки гостя, который при реализации потребуется убрать. [Дизайн:14](/root/workspaces/tools/docs/codex-audit/20261203/04-designer-fields-gaps-designer.md:14) · [FieldMapper.php:327](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/FieldMapper.php:327) · [SyncEngine.php:1868](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php:1868) |
| T3 | **PASS** | Аудит 24.11 отдельно помечает фактический и плановый выезд как `NOT-IN-API`. В `Fields` запрошены `ДатаЗаезда,ДатаВыезда`. Обычная `ДатаВыезда` идёт в `UF_CRM_KINT_GC_DEPARTURE`. Приёмка проверяет её точное значение и отсутствие обоих специализированных ключей для будущей и завершённой брони. [Дизайн:15](/root/workspaces/tools/docs/codex-audit/20261203/04-designer-fields-gaps-designer.md:15) · [Аудит:27](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/reviews/2026-11-24-empty-fields-audit.md:27) · [Аудит:29](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/reviews/2026-11-24-empty-fields-audit.md:29) · [FieldMapper.php:275](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/FieldMapper.php:275) |
| T4 | **PASS** | Дизайн требует телефон объекта контрагента той же заявки и предусматривает ссылку из строки при пустой ссылке документа. Он также убирает подстановку номера контрагента в личный `PHONE` и сохраняет поле юрлица при независимо подтверждённом совпадении номеров. Все три места текущего кода прослеживаются. [Дизайн:16](/root/workspaces/tools/docs/codex-audit/20261203/04-designer-fields-gaps-designer.md:16) · [Выбор ссылки:1744](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php:1744) · [Подстановка:1855](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php:1855) · [Удаление при совпадении:393](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/FieldMapper.php:393) |
| T5 | **PASS** | Запись строк отложена. Условие возврата проверяемо через `productrows.get` до обработки и после двух проходов. Ручная позиция и предоплата должны сохраниться, позиции КИНТ — остаться без дублей, количества и суммы — совпасть с источником. [Дизайн:17](/root/workspaces/tools/docs/codex-audit/20261203/04-designer-fields-gaps-designer.md:17) · [Пилот, запись:358](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/pilot-payments.php:358) · [Пилот, чтение:374](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/pilot-payments.php:374) |
| T6 | **PASS** | Дизайн назначает существующий `tests/test_sync.php` и требует проверять исходящие запросы обоих путей. В этом файле уже доступны прямые вызовы и команды пакета. Запрет на девятый тестовый файл — пункт 50 `AGENTS.md`, физическая строка 102. [Дизайн:19](/root/workspaces/tools/docs/codex-audit/20261203/04-designer-fields-gaps-designer.md:19) · [test_sync.php:97](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_sync.php:97) · [AGENTS.md:102](/root/workspaces/projects/clients/sanatory-avto/kint-b24/AGENTS.md:102) |
| T7 | **PASS** | Дизайн предписывает штатную синхронизацию, общий `<DB_PATH>.lock` и однократный пересчёт прежней сигнатуры. Оба штатных входа берут один файл блокировки при одинаковом `DB_PATH`. Совпадение сохранённой сигнатуры пропускает заявку до её обработки, а в расчёт сигнатуры уже входит версия. [Дизайн:19](/root/workspaces/tools/docs/codex-audit/20261203/04-designer-fields-gaps-designer.md:19) · [sync.php:89](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/sync.php:89) · [sync-loop.php:204](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/sync-loop.php:204) · [Пропуск:113](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php:113) · [Сигнатура:1290](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php:1290) |

**Что переделать для T2.** В строке 14 дизайна описать, как создать и повторно найти контакт гостя с ФИО, у которого отсутствует ID физлица. Указать подтверждённый устойчивый ключ и добавить в `tests/test_sync.php` сценарий с двумя проходами. Первый создаёт контакт без `BIRTHDATE`, второй находит тот же `CONTACT_ID`, в том числе после перестановки гостей с общим телефоном. Если такого ключа в источнике нет, требуется явное согласование более узкого критерия «каждый гость с ФИО и устойчивым ID». До этого постановка строки на сверку не закрывает T2. [Дизайн:14](/root/workspaces/tools/docs/codex-audit/20261203/04-designer-fields-gaps-designer.md:14)

**Дословный вывод обязательных команд** из корня `kint-b24`. Обе завершились с кодом `0`.

```console
$ grep -n "CONTACT_ID" src/FieldMapper.php
121:            $fields['CONTACT_ID'] = $contactId;
```

```console
$ sed -n '2540,2565p' src/SyncEngine.php
                        'Физлицо_ДатаРождения' => $birthday,
                        'НаДату' => $today,
                    ],
                    'НаДату' => $today,
                    'ВернутьКартуГостя' => 'true',
                    'Fields' => 'ДатаЗаезда,ДатаВыезда',
                ]);
                $payload = is_string($raw) ? json_decode($raw, true) : $raw;
                $result = is_array($payload) ? ($payload['Result'] ?? $payload) : null;
                if (is_string($result)) {
                    $result = json_decode($result, true);
                }
                if (!is_array($result) || !in_array($result['КартаГостяНайдена'] ?? false, [true, 1, '1', 'true'], true)) {
                    $this->store->warn("guestcard[booking=$kintBookingId] guest[$index] card not found");
                    continue;
                }

                $card = [
                    'Идентификатор' => $result['ID'] ?? $result['Идентификатор'] ?? '',
                    'НомерКарты' => $result['Number'] ?? $result['Номер'] ?? $result['НомерКарты'] ?? '',
                    'ДатаЗаезда' => $result['ДатаЗаезда'] ?? '',
                    'ДатаВыезда' => $result['ДатаВыезда'] ?? '',
                ];
                $fields += FieldMapper::dealGuestCardFields($card);
            } catch (\Throwable $e) {
                $this->store->warn("guestcard[booking=$kintBookingId] guest[$index] CheckGuest failed: " . $e->getMessage());
```
