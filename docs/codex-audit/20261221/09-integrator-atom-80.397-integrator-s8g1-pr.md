Открыт [PR №653](https://github.com/arwoxbx24/kint-b24/pull/653) в `main`.

- Head SHA `51f8884c71c7a91bdbfe5ca5068adfdf32580cb5`
- Base SHA `82ac3011d65819c962db0725138526e01bcf2d66`
- CI `test` завершился с ошибкой на шаге `Gate` №7. Причину по журналу подтвердить не удалось.

```json
{"check_runs":[{"conclusion":"failure","head_sha":"51f8884c71c7a91bdbfe5ca5068adfdf32580cb5","html_url":"https://github.com/arwoxbx24/kint-b24/actions/runs/50872309526/job/157022109827","id":157022109827,"name":"test","status":"completed"}],"total_count":1}
```

В [отчёте атома 80.397](/tmp/opencode/kint-b24-lego/.agent-work/80.397-report.txt) сохранён полный вывод `gh pr diff 653` между `BEGIN PR DIFF` и `END PR DIFF`. Содержимое сверено побайтово с повторной выгрузкой.

SHA-256 `fde6128482c55fc30ba9ad9f817eb9684a794e35a9839fc8e61da064620c28bc`

```text
789	0	src/PaymentSync.php
36	711	src/SyncEngine.php
```

FAIL
