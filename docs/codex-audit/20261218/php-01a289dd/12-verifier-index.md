FAIL

**Что сделано**

- План прошёл `gitleaks stdin --redact` с `rc=0`, находок нет. План указывает прямой URL индекса PPA в строке 26. Отдельный скрипт проверки в плане не указан.
- **Границы и ограничения, строки 15–17, 75–81, 92.** Production-допуск распространялся только на `rss-tg-ins/rss-bridge`. Stroyremont и его общие зависимости, клиентские системы, Beget и остальные контейнеры исключены. PHP на хосте отложен. План требует точный RepoDigest, service-only Compose через stdin, `--env-file /dev/null`, успешный dry-run и сверку image ID. `.env`, `/config` и секреты исключены из проверки.
- **Мера и возврат, строки 5, 49, 55, 71, 77–83.** В плане зафиксировано обновление RSS-Bridge до `php8.2-fpm 8.2.37-1~deb12u1`. Резервный вариант для RSS-Bridge — прежний образ `rssbridge/rss-bridge@sha256:f0c947a8cd8d8901af4bafa9496435de30aab1a2f9dce7415e078a7c14ece3c2`. Возврат проверен в изолированном тесте. Production-возврат в этой проверке не требовался.
- **Последние данные плана, строки 9–11, 39–44, 83, 87–90.** Контейнер был healthy с 0 перезапусков. Зафиксировано 9/9 ответов HTTP 200 и 6/6 корректных JSON-ответов списка. Реальный цикл лент, фоновые задачи и закрепление образа в репозитории остаются неподтверждёнными. Исторический снимок хоста показывает PHP CLI 8.2.36 и 8.4.28. [План](/root/workspaces/projects/incidents/docs/plans/2026-12-17-php-security-update-proposal.md)

**Что это значит**

Точный вывод проверок PPA:

```text
curl: (6) Could not resolve host: ppa.launchpadcontent.net

gzip: stdin: unexpected end of file
Packages.gz pipeline rc=1 (curl=6 gzip=1 awk=0)
curl: (6) Could not resolve host: ppa.launchpadcontent.net
InRelease pipeline rc=6 (curl=6 awk=0)
```

**Итог**

Ограничения плана подтверждены. Проверка актуальных версий `php8.2-cli` и `php8.4-cli`, поля `Date` и записи `SHA256` для `main/binary-amd64/Packages.gz` заблокирована ошибкой DNS. Исторические версии из плана не подтверждают текущее содержимое PPA.

PASSPORT: FAIL: DNS не разрешил ppa.launchpadcontent.net, актуальные версии и метаданные индекса PPA не подтверждены
