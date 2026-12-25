Атом 80.416 реализован. Логика 6 методов группы 7 перенесена в [CompanyProjection.php](/tmp/opencode/kint-main-415/src/CompanyProjection.php). В [SyncEngine.php](/tmp/opencode/kint-main-415/src/SyncEngine.php:2920) сохранены сигнатура и видимость `protected applyCompanyContacts`, общая очередь и подтверждения записи. `partyTypeFields` использует текущий `BookingStatusProjection::enumItemId`. Интеграции 5d, `SearchDocSync` и `PaymentSync` сохранены.

Проект 80.353 подготовлен на `f98196cca4a76575bad0236c0f3a138a6c4e28c9`. Перед правкой в предоставленном экспорте `346973a6119cdf5b2377db68dce33f000926ea6b` сверены 5308 строк движка и якоря группы 7 на строках `2697`, `2916`, `2958`, `2964`, `3007`, `3938`. [Проект 80.353](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.353-designer-s8g.md:3) · [План 80.207, группа 7](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md:31)

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
$ php -l src/CompanyProjection.php
No syntax errors detected in src/CompanyProjection.php
$ wc -l src/SyncEngine.php src/CompanyProjection.php
  5175 src/SyncEngine.php
   269 src/CompanyProjection.php
  5444 total
$ git diff --no-index --numstat SyncEngine.before.php src/SyncEngine.php
46	179	SyncEngine.before.php => src/SyncEngine.php
```

Движок сократился на 133 строки. Получатель занимает 269 из допустимых 800 строк. Изменены 2 исходных файла и сохранён `SyncEngine.before.php`. Тесты, вызовы КИНТ и операции записи Git не выполнялись.

PASS
