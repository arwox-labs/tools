# Проверка hit_warm в alibaba-cost-check

Для тёплой выборки пауза измеряется между сообщениями `assistant` одной сессии, поскольку по ним считаются токены. Первое сообщение `assistant` и первое такое сообщение после паузы от 3600 секунд включительно исключаются. Для расчёта пауз на границе суток запрос учитывает предыдущий час.

В фикстуре второе сообщение следует за первым через 60 секунд, а третье за вторым ровно через 3600 секунд. Только второе даёт `input_warm=26` и `hit_warm=97.4` (`WARN`). После удаления второго сообщения тест проверяет `hit_warm=null`, `input_warm=0` и `cache_warm_status=NO_DATA`.

## Команды и вывод

```text
$ bash -n /root/workspaces/tools/bin/alibaba-cost-check
rc=0

$ bash /root/workspaces/tools/scripts/tests/alibaba-cost-check-warm-test.sh
PASS
rc=0

$ bin/alibaba-cost-check --json
{"day":"2026-12-06","input":303029,"cache_read":8277820,"hit":"96.5","verdict":"FAIL","input_status":"PASS","cache_status":"FAIL","hit_warm":99.6,"input_warm":37266,"cache_warm_status":"PASS"}
rc=2

$ bin/alibaba-cost-check
COST day=2026-12-06 input=303029 cache_read=8277820 hit=96.5 verdict=FAIL input_status=PASS cache_status=FAIL hit_warm=99.6 input_warm=37266 cache_warm_status=PASS
rc=2
```

До правки запуск с `--json` вывел `input=303029`, `cache_read=8277820`, `hit=96.5`, `verdict=FAIL` и завершился с `rc=2`. После правки те же значения и код выхода наблюдались в обоих режимах. Код `2` соответствует общему `verdict=FAIL`.
