**VERDICT: PASS** по дизайну T2e–T2h. Дизайн-3 устраняет причину FAIL из ревью-2: для `ORIGIN_ID` определён единственный источник. Приёмочный сценарий оценён по описанию, тест не запускался. [Дизайн-3](/root/workspaces/tools/docs/codex-audit/20261203/04-designer-fields-gaps-designer3.md) · [Ревью-2](/root/workspaces/tools/docs/codex-audit/20261203/10-reviewer-fields-gaps-reviewer2.md)

| Тезис | Основание для PASS |
|---|---|
| T2e | По дизайну `ORIGIN_ID` и `UF_CRM_KINT_GUEST_ID` получают одно значение из `Гости[i].ФизЛицо.Идентификатор`. Резервного ключа нет. В текущем маппере `ID` ещё имеет приоритет перед `Идентификатор`. |
| T2f | Для гостя без ID создание контакта пропускается. Сценарий проверяет предупреждение `guest[5] has no individual id` и успешную обработку сделки. |
| T2g | Единственный источник `BIRTHDATE` — `GetGuestData.DateOfBirth` по тому же ID. При ошибке чтения сценарий проверяет, что `crm.contact.update` не содержит `BIRTHDATE` и ранее сохранённая дата сохранилась. |
| T2h | В существующем `tests/test_sync.php` предусмотрены шесть гостей, пять разных ID, пять созданных контактов и проверка предупреждения. На втором проходе ожидаются прежние `CONTACT_ID` и ноль новых `crm.contact.add`. |

**Проверка 1.** Обе строки маппера записывают один ID. Выражение `$guest['ID'] ?? $guest['Идентификатор'] ?? ''` подтверждает текущий порядок выбора. Переход на единственный `ФизЛицо.Идентификатор` зафиксирован в дизайне. [FieldMapper.php, строка 322](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/FieldMapper.php:322)

```console
$ sed -n '320,325p' src/FieldMapper.php
        $fields = [
            'ORIGINATOR_ID'        => 'kint',
            'ORIGIN_ID'            => self::scalar($guest['ID'] ?? $guest['Идентификатор'] ?? ''),
            'UF_CRM_KINT_GUEST_ID' => self::scalar($guest['ID'] ?? $guest['Идентификатор'] ?? ''),
            'NAME'           => $nameParts['name'],
            'LAST_NAME'      => $nameParts['last'],
```

**Проверка 2.** В базовом моке `crm.contact.add` выдаёт новый ID, а `crm.contact.list` по умолчанию возвращает пустой массив. Счётчик созданий можно проверить по журналу `$b24->calls`, отфильтровав `crm.contact.add` отдельно за каждый проход. Такой подсчёт уже используется в тесте. Для проверки пяти разных контактов можно сверить пять `CONTACT_ID` через существующий `Store::getMapped`. [Подсчёт вызовов в tests/test_sync.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_sync.php:1248) · [Проверка соответствия ID контакта](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_sync.php:1227)

```console
$ sed -n '305,320p' tests/test_sync.php
        }
        if (array_key_exists($method, $this->responses)) {
            return $this->responses[$method];
        }
        if ($method === 'crm.deal.add') {
            return ['ID' => $this->nextId++];
        }
        if ($method === 'crm.contact.add') {
            return ['ID' => $this->nextId++];
        }
        if ($method === 'crm.contact.list' || $method === 'crm.deal.list') {
            return [];  // no existing contact
        }
        if ($method === 'crm.requisite.preset.list') {
            return [['ID' => 1, 'NAME' => 'Организация'], ['ID' => 3, 'NAME' => 'ИП']];
        }
```
