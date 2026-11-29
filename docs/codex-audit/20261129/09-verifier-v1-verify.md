Проверки выполнены без правок.

1. `php -l demo/index.php`
```text
No syntax errors detected in demo/index.php
```

2. `grep -n 'b24-fields-toggle\|aria-expanded\|aria-controls' demo/index.php | head -10`
```text
303:      <button class="nav-link active" id="map-tab-fields" data-bs-toggle="tab" data-bs-target="#map-pane-fields" type="button" role="tab" aria-controls="map-pane-fields" aria-selected="true">Поля</button>
306:      <button class="nav-link" id="map-tab-statuses" data-bs-toggle="tab" data-bs-target="#map-pane-statuses" type="button" role="tab" aria-controls="map-pane-statuses" aria-selected="false">Статусы</button>
1205:          <button type="button" class="btn btn-sm btn-outline-secondary me-2" id="b24-fields-toggle" aria-expanded="false" aria-controls="b24-fields" aria-label="Поля B24" title="Поля B24" hidden>B24</button>
1233:  var b24Toggle = document.getElementById('b24-fields-toggle');
1692:      b24Toggle.setAttribute('aria-expanded', 'false');
1979:    event.currentTarget.setAttribute('aria-expanded', String(!b24Section.hidden));
2002:    b24Toggle.setAttribute('aria-expanded', 'false');
```

3. `grep -n 'padding-inline:clamp' demo/index.php`
```text
1122:#modal-body{padding-inline:clamp(.75rem,2vw,2rem)}
```

4. `grep -n 'req-item' demo/index.php`
```text
1123:.requisites > span,.requisites > span.req-item{display:inline-block;max-width:100%;overflow-wrap:anywhere}
1723:          reqItem.className = 'req-item';
```

5. `grep -n "Escape" demo/index.php`
```text
1989:      if (event.key === 'Escape') {
```

6. `php tests/test_demo.php 2>&1 | tail -3`
```text
```

7. `bash bin/check.sh 2>&1 | tail -1`
```text
GATE: FAILED (4 check group(s) red)
```

Вердикт по пяти требованиям:

1. **ПРОЙДЕНО** — кнопка содержит нужные атрибуты; `aria-pressed` в показанном совпадении отсутствует.
2. **ПРОВАЛЕНО** — padding подтверждён, но сохранность `max-width:min(1680px,96vw)` этой командой не проверена.
3. **ПРОВАЛЕНО** — вывод не подтверждает порядок строк, разделитель ` · ` и способ рендеринга значений.
4. **ПРОВАЛЕНО** — вывод не подтверждает скрытие секции по умолчанию и показ кнопки только при непустом `b24_fields`.
5. **ПРОЙДЕНО** — обработчик `Escape` найден; расположение рядом с `hideModal` по выводу не подтверждено.

ВЫВОД: 2 из 5 требований пройдено
