**Заблокировано.** `safe-delete dir` при удалении обычных файлов записывает копии и журнал восстановления в backup store. Это нарушило бы условие атома, поэтому удаление не запускал. S3-квитанция осталась без записи об удалении.

Перенёс и проверил **4 файла** в [kept](/root/workspaces/projects/.agent-work/disk-20261212/kept). Относительные пути сохранены. Все 4 пути начинаются с `test-assert/.venv/lib/python3.12/site-packages/`:

- `litellm/proxy/auth/public_key.pem`
- `botocore/cacert.pem`
- `certifi/cacert.pem`
- `pip/_vendor/certifi/cacert.pem`

Размер каталога до переноса — **912449536 байт**. Изменение свободного места на `/` — **−3358720 байт**. Проверка `trash-*` нашла **1 каталог** и вернула код **1**.
