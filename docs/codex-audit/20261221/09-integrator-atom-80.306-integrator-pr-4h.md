FAIL

PR [#643](https://github.com/arwoxbx24/kint-b24/pull/643) открыт. Интеграция заблокирована: `gh pr checks 643 --watch --interval 10` завершился с кодом `1`. На шаге `Gate` PHPStan сообщил, что `$pendingPaymentAttempts` записывается, но нигде не читается (`src/SyncEngine.php:69`). `head_sha` проверки совпадает с текущим head PR. [Лог CI](https://github.com/arwoxbx24/kint-b24/actions/runs/50845895826/job/156929911181)

- Base `main` и локальный `HEAD` совпали: `7e8be89e46d4562ca2ca28e6e034902964078307`.
- Head PR: `f4eaf046204255d3f9f26322ffe03f36079381bb`.
- SHA‑256 локального и опубликованного файла совпал: `22444689126483bb530dece7017267514ada6874f9395cd3fb3d50f11960f73d`.
- `gh pr diff 643` подтвердил 1 файл, `src/SyncEngine.php`, +35/−10 строк из допустимых 80. [Полный diff](https://github.com/arwoxbx24/kint-b24/pull/643.diff)

```json
[{"conclusion":"failure","head_sha":"f4eaf046204255d3f9f26322ffe03f36079381bb","html_url":"https://github.com/arwoxbx24/kint-b24/actions/runs/50845895826/job/156929911181","id":156929911181,"name":"test","status":"completed"}]
```

Артефакт `07-builder-atom-80.305*.md` в доступных каталогах проекта не найден.
