Задержку списка удалось воспроизвести. Два запроса с пустой выдачей заняли **11,43 и 11,53 с**. Причина «три вызова КИНТ примерно по 3 с» не доказана. Вариант №1 по оценке самого дизайнера оставляет задержку первого показа.

Команды ниже выполнены для локального demo. `get` — сокращение для авторизованного GET. Идентификатор карточки взят из первой строки списка.

```bash
set -a
. /root/workspaces/secrets/projects/kint-b24/demo.env
set +a
demo=http://172.17.0.1:8080/
get() { curl --noproxy '*' -sS --max-time 90 -u "$DEMO_AUTH_USER:$DEMO_AUTH_PASS" "$@"; }
```

### 1. PASS для проверенных выборок — пустой список тоже медленный

Исходные пять чисел сохранились в тексте задания критику. Это запись переданной серии замеров. Ниже отдельно приведён мой вывод `curl`.

```text
$ sed -n '18,19p' 03-critic-01-atom.md.err
1. `?action=list&from=2026-11-30&to=2026-12-06` → 12.08, 11.13, 12.03 с (три подряд), 4 заявки.
2. `?action=list` на периодах с 0 заявок → 11.95 с и 11.18 с. Задержка не зависит от числа заявок.
```

```bash
probe_list() {
  get -w '\nHTTP=%{http_code} total_s=%{time_total}\n' "$demo?action=list&from=$1&to=$2" |
    grep -oE '"total"[[:space:]]*:[[:space:]]*[0-9]+|HTTP=[0-9]+ total_s=[0-9.]+'
}
```

```text
$ probe_list 2026-11-30 2026-12-06
"total":4
HTTP=200 total_s=9.887052
$ probe_list 2026-11-30 2026-12-06
"total":4
HTTP=200 total_s=11.218114
$ probe_list 2020-01-01 2020-01-01
"total":0
HTTP=200 total_s=11.427029
$ probe_list 2020-01-02 2020-01-02
"total":0
HTTP=200 total_s=11.527603
```

Пустые периоды для перепроверки я выбрал отдельно. Замеры подтверждают, что сокращение выдачи с четырёх строк до нуля само по себе не устраняет задержку. Независимость времени от *любого* числа строк этой выборкой не установлена.

### 2. FAIL — холодная карточка не измеряет один вызов КИНТ

На одной карточке воспроизвёл разницу между первым и повторным GET.

```text
$ for run in 1 2; do get -G --data-urlencode action=card --data-urlencode "id=$id" -o /dev/null -w "card $run HTTP=%{http_code} total_s=%{time_total}\n" "$demo"; done
card 1 HTTP=200 total_s=3.040045
card 2 HTTP=200 total_s=0.000948
```

```text
$ sed -n '934p;938p;943p;959p' demo/index.php
        $card     = cacheGet($cacheKey, 60);
            $booking = demoFirstBooking($kint->get('GetBookingStatus', ['Booking' => [['ID' => $id]]]));
            $invoices = $kint->getPaged('GetInvoices', [
                $raw     = $kint->get('ОбъектПоНавигационнойСсылке', [
```

TTL 60 с подтверждён кодом. Исходные 4,07 / 2,41 / 2,66 с относятся ко всему `card`. Время одного `GetBookingStatus` внутри карточки отдельно не измерялось.

### 3. FAIL — замер `mapping-fields` не исключает задержку B24 в списке

```text
$ get -o /dev/null -w 'mapping-fields HTTP=%{http_code} total_s=%{time_total}\n' "$demo?action=mapping-fields"
mapping-fields HTTP=200 total_s=1.778702
```

```text
$ sed -n '111p;124p;750p;764p' demo/index.php
        $rawFields = $client->call('crm.deal.fields');
        $rawStages = $client->call('crm.status.list', ['filter' => ['ENTITY_ID' => 'DEAL_STAGE']]);
                $deals = $b24->call('crm.deal.list', [
            } while ($count === 50);
```

Исходные 0,73 с и повторные 1,78 с характеризуют `mapping-fields`. В `list` выполняется другой метод — `crm.deal.list` с пагинацией. Суммарное время его страниц в медленном запросе неизвестно.

### 4. FAIL — размер пачки подтверждён, три вызова на показ не установлены

```text
$ sed -n '722p;784p;785p;787p;893p' demo/index.php
                $part = $kint->getPaged('GetBookingList', [
        $statusRefs = array_slice(array_keys($knownRefs), 0, 60);
        foreach (array_chunk($statusRefs, 5) as $bookingRefs) {
                $result = ($kint ??= demoKint())->get('GetBookingStatus', [
    foreach (filterRows($rows, $period, $q) as $row) {
```

```text
$ grep -oF 'по всем `ref` реестра порциями ≤5' docs/2026-11-30-booking-registry-architecture.md
по всем `ref` реестра порциями ≤5
```

В обработчике `list` вызов `crm.deal.list` и цикл `GetBookingStatus` выполняются без кэша результатов этих шагов. Код допускает **от 0 до 12 статусных пачек**. Ровно три получаются при 11–15 отобранных refs. Фильтр итоговых строк применяется позже, поэтому из `"total":0` число пачек вывести нельзя. При промахе кэша периода добавляется `GetBookingList`.

### 5. FAIL в полной формулировке — запись в SQLite подтверждена, роль `kint-dev-watch` указана неверно

```text
$ sed -n '27p;189p;197p;209p;233p' src/Store.php
        $this->db = new \PDO("sqlite:{$dbPath}", null, null, [
    public function upsertBooking(
            'INSERT INTO booking_registry (ref, number, doc_date, kint_status, state, first_seen, last_seen)
    public function listBookings(?string $state = null): array
    public function missingBookings(): array
$ grep -n -F -- '->syncBookings(' bin/sync.php bin/sync-loop.php
bin/sync.php:124:    'bookings' => fn() => $engine->syncBookings($number, $dryRun),
bin/sync-loop.php:240:                $failed = $engine->syncBookings();
$ sed -n '73p;191p' src/SyncEngine.php
        $this->observeRegistry($bookings);
            $this->store->upsertBooking(
$ sed -n '5p' deploy/kint-dev-watch.sh
exec "$SCRIPT_DIR/kint-dev-deploy.sh"
$ sed -n '34p' deploy/kint-dev-deploy.sh
pm2 restart kint-b24-dev --update-env
```

Синхронизация записывает `kint_status` и `state` в `booking_registry`. Этим путём пользуются разовый `bin/sync.php` и цикл `kint-b24-sync`. У `kint-dev-watch` другая функция — деплой и перезапуск dev-стенда.

### 6. PASS — дизайнер рекомендовал вариант №1 и явно оговорил холодный показ

```text
$ grep -oE 'Рекомендация — начать с варианта 1|[123]\. (Минимальный|Средний|Полный) — [^*]+|1 файл|с TTL 60 с|При попадании по всем чанкам ориентир [^.]+\.|Полностью холодный запрос — прежние [^.]+\.' 04-designer-02-designer.md
Рекомендация — начать с варианта 1
1. Минимальный — кэш статусов по чанку
1 файл
с TTL 60 с
При попадании по всем чанкам ориентир **1–2 с**.
Полностью холодный запрос — прежние **11–12 с**.
2. Средний — кэш по ref и отдельно по выборке сделок
1 файл
3. Полный — вывести статусы из критического пути списка
```

Оценка 1–2 с дана для попадания по всем пачкам. Это прогноз дизайнера.

**(а) Доказан ли диагноз «время = число живых вызовов КИНТ × ~3 с»? Нет.** Для одного и того же медленного `list` нет фактического числа исходящих вызовов и времени каждого из них. Замер карточки не даёт цену одной статусной пачки, а замер `mapping-fields` не даёт цену пагинации сделок.

**(б) Закрывает ли вариант №1 жалобу «загружено за 10,7 с»? Нет.** Для владельца, впервые открывшего список или вернувшегося после истечения TTL, дизайнер по-прежнему ожидает 11–12 с. Обещанное ускорение касается повторного открытия при прогретом кэше.

**FAIL — задержка воспроизведена, её атрибуция трём вызовам КИНТ не доказана, а вариант №1 сохраняет медленный первый показ.**
