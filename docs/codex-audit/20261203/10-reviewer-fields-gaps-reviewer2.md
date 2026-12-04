**VERDICT: FAIL** по дизайну T2. Осталась одна неоднозначность в T2a. Для гостя с телефоном и почтой дизайн задаёт два резервных ключа, но не определяет, какой из них записывать в единственное поле `ORIGIN_ID`.

| Тезис | Оценка | Основание |
|---|---|---|
| T2a | **FAIL** | Состав `fb1`, нормализация компонентов, хранение в `Store` и назначение `UF_CRM_KINT_GUEST_ID` описаны. Однако «для телефона и почты вычисляются отдельные ключи», а при создании «резервный ключ … передаём в `ORIGIN_ID`». Правило выбора между двумя ключами отсутствует. [Дизайн-2, состав ключей](/root/workspaces/tools/docs/codex-audit/20261203/04-designer-fields-gaps-designer2.md:15) · [Запись полей](/root/workspaces/tools/docs/codex-audit/20261203/04-designer-fields-gaps-designer2.md:20) |
| T2b | **PASS по дизайну** | При появлении настоящего ID «проверяем резервные ключи до создания и закрепляем ID за уже найденным контактом». [Дизайн-2](/root/workspaces/tools/docs/codex-audit/20261203/04-designer-fields-gaps-designer2.md:20) |
| T2c | **PASS по дизайну** | После неопределённого исхода предписана сверка внешнего ключа в Б24. «До выяснения результата повторный `add` запрещён». [Дизайн-2](/root/workspaces/tools/docs/codex-audit/20261203/04-designer-fields-gaps-designer2.md:20) |
| T2d | **PASS как приёмочный сценарий** | В существующем `tests/test_sync.php` предусмотрены шесть гостей, ровно пять разных `CONTACT_ID` и сверка для шестого. Второй проход меняет порядок гостей, доходит до обработки контактов и проверяет ноль новых `crm.contact.add` и прежнюю карту соответствий. Сценарий задан для обоих путей. Прогон реализации не подтверждён. [Дизайн-2](/root/workspaces/tools/docs/codex-audit/20261203/04-designer-fields-gaps-designer2.md:22) |

**Что переделать.** Зафиксировать правило, например при наличии обоих каналов записывать в `ORIGIN_ID` телефонный `fb1`, при наличии только почты — почтовый. До отправки `add` сохранять в `Store` выбранный `ORIGIN_ID` и все доступные ключи гостя. Тогда после потери ответа следующий проход сможет сверить именно отправленную пару `ORIGINATOR_ID=kint` и `ORIGIN_ID`, даже если в заявке осталась только почта.

**Вывод обязательных команд.** Обе завершились с кодом `0`. У базового mock есть обработчик `crm.contact.list`: явно заданный ответ имеет приоритет, по умолчанию возвращается `[]`. [tests/test_sync.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_sync.php:305)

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

Маппер контакта уже передаёт `ORIGINATOR_ID=kint` и берёт `ORIGIN_ID` из полей гостя. [FieldMapper.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/FieldMapper.php:321)

```console
$ grep -n "ORIGIN_ID\|ORIGINATOR_ID" src/FieldMapper.php
98:            'ORIGINATOR_ID'              => 'kint',
99:            'ORIGIN_ID'                  => $id,
321:            'ORIGINATOR_ID'        => 'kint',
322:            'ORIGIN_ID'            => self::scalar($guest['ID'] ?? $guest['Идентификатор'] ?? ''),
```
