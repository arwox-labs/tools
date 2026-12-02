Изменения внесены только в три разрешённых файла. В `B24Client` добавлен `callAll` с постраничным чтением и лимитом 500; два нужных места в `SyncEngine` и чтение списка в демо переведены на него.

Проверки:

```text
php -l src/B24Client.php src/SyncEngine.php demo/index.php
No syntax errors detected in src/B24Client.php
No syntax errors detected in src/SyncEngine.php
No syntax errors detected in demo/index.php

grep -n 'callAll' src/B24Client.php src/SyncEngine.php demo/index.php | head
src/B24Client.php:69:    public function callAll(string $method, array $params = [], int $max = 500): array
src/SyncEngine.php:373:            $deals = $this->b24->callAll('crm.deal.list', [
src/SyncEngine.php:440:            $deals = $this->b24->callAll('crm.deal.list', [
demo/index.php:763:                $deals = $b24->callAll('crm.deal.list', [

php -r 'require "autoload.php"; $c=new \KintB24\Config(); $b=new \KintB24\B24Client($c->b24WebhookUrl()); $d=$b->callAll("crm.deal.list",["select"=>["ID"],"filter"=>["ORIGINATOR_ID"=>"kint"]]); echo "deals=",count($d),"\n";'
deals=63

bash bin/check.sh 2>&1 | tail -2
GATE: PASS
```

✅ Списки сделок читаются постранично — live-команда выше подтвердила 63 сделки.  
Доказательство: live-команда → `deals=63`

⚪ Общий gate проверяет агент, потому что это автоматизированная проверка: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`

Посторонний `.agent-work/codex-role.lock` остался без изменений.
