VERDICT: FAIL  
HEAD: 9f8321080695c3d2814c4e9c3b5973fc2b8a8044

Исправлены 10 из 12 замечаний. Нужны правки по 2 пунктам: чекер пропускает сложность стрелочных функций, а ключ baseline может измениться при переносе строки или совпасть у разных символов. [Полный отчёт с командами и выводом](/root/workspaces/tools/docs/codex-audit/20261207/rev-c/10-reviewer-atom-review-c.md)

| finding | status | file:line | evidence |
|---|---|---|---|
| 1. Nullable-типы, тернарный оператор и `??` | FIXED | `bin/codesize-check.php:78–89` | По критерию rev-c `?` и `T_COALESCE` исключены. Пример со всеми 3 конструкциями дал сложность 1. |
| 2. Интерполяция `"${x}"` | FIXED | `bin/codesize-check.php:43–56` | `${` увеличивает глубину. Все 10 `if` после строки учтены, `C::f=11`. |
| 3. Вложенные замыкания и анонимные классы | PARTIAL | `bin/codesize-check.php:83–86,183–184,203–218` | `inner()` и обычное замыкание измеряются отдельно. Если замыкание следует за анонимным классом, его 10 `if` также попадают во внешний метод. Стрелка с 10 `&&` дала пустой отчёт. |
| 4. Имена методов `match`, `list`, `print` | FIXED | `bin/codesize-check.php:113–124` | Все 3 метода обнаружены под верными именами, каждый со сложностью 11. |
| 5. `T_LOGICAL_AND` и `T_LOGICAL_OR` | FIXED | `bin/codesize-check.php:78–89` | 5 пар `and … or` дали сложность 11. |
| 6. Ошибка чекера и отсутствие baseline | FIXED | `bin/check.sh:30,82–88,283–285` · `bin/codesize-check.php:262–265` | Чекер вызывается без `-f`. Отсутствующий baseline даёт rc=2, блок гейта вызывает `fail`, итоговый rc=1. |
| 7. Запуск из другого каталога | FIXED | `bin/codesize-check.php:227–228,241–245` | Оба пути вычисляются от `__DIR__`. Из `/tmp` получен rc=0, заново вычисленный baseline побайтно совпал со штатными 32 записями. |
| 8. Схема JSON | FIXED | `bin/codesize-check.php:268–278` | Объект `{}`, скаляр `7` и массив `[7]` дали rc=2. |
| 9. Устойчивый ключ и обнаружение роста | PARTIAL | `bin/codesize-check.php:124,150,184,202,258,283,295` | Для именованного метода значение 12 при допустимых 11 дало rc=1. Но пустая строка меняет `{closure@1}` на `{closure@2}`. Имя анонимного класса тоже содержит номер строки. |
| 10. Правила 79 и 82 | FIXED | `AGENTS.md:155,158` | Оба требуют 1 полный гейт до сборки и 1 после неё. |
| 11. Правило 86 | FIXED | `AGENTS.md:162` | Предписаны остановка записи, фиксация ветки и статуса, возврат на ожидаемую ветку с сохранением изменений. Принудительный checkout удалён. |
| 12. Правило 83 | FIXED | `AGENTS.md:159` | В PR обязательны текущий head SHA, явный `PASS` и `rc=0`. Изменение diff требует повторного review. |

**Дополнительные находки**

- **HIGH.** Валидная строка `"$x}"` преждевременно закрывает метод для анализатора. Сравнение по тексту принимает строковый фрагмент `}` за границу тела. Метод с 10 последующими `if` дал пустой отчёт. `bin/codesize-check.php:53–56`.
- **HIGH.** `A\C::f` со сложностью 21 и `B\C::f` со сложностью 11 получили одинаковый ключ `C::f`. Вторая запись перезаписывает первую, поэтому рост первого метода может пройти гейт. `bin/codesize-check.php:148–153,202,256–259`.
- **MEDIUM.** Документ о baseline описывает прежний формат ключа, а инструкция проверки reviewer упускает обязательные SHA и `PASS`. `docs/decisions/2026-12-07-codesize-ratchet.md:11` · `docs/decisions/2026-12-07-delivery-contour.md:28`.

Для отсутствующего baseline изолированный запуск строк `26–30`, `82–88`, `283–288` из `bin/check.sh` с настоящим PHP-чекером вывел `Baseline not found: /dev/null/missing` и `GATE: FAILED (1 check group(s) red)`, rc=1. Полный гейт не запускался. После проверки `git --no-optional-locks status --porcelain=v1` вернул пустой вывод. Проект не изменён.

**Дальнейшие шаги**

- До merge исправить расчёт вложенных функций, обработку строковой `}` и ключи baseline. Повторить независимое review на новом SHA. Решение владельца не требуется.
 Разные пространства имён делят запись baseline.** Для `A\C::f` и `B\C::f` анализатор выдал `C::f=21, C::f=11`. Присваивание по общему ключу оставляет 11, поэтому рост первого метода может пройти гейт. Это отдельное последствие построения ключа из замечания 9. См. `bin/codesize-check.php:148–153,202,256–259`.
- **MEDIUM. Документы решений отстают от реализации.** `docs/decisions/2026-12-07-codesize-ratchet.md:11` обещает старый формат `path:line|rule|name` и проверку только отсутствующих ключей. `docs/decisions/2026-12-07-delivery-contour.md:28` в качестве проверки reviewer указывает лишь строку с `rc=0`, опуская обязательные по правилу 83 SHA и `PASS`.

### Команды и вывод

Проверена рабочая копия `codex/delivery-contour`. Команды без явного рабочего каталога приведены относительно корня проекта.

```bash
git --no-optional-locks rev-parse HEAD
# 9f8321080695c3d2814c4e9c3b5973fc2b8a8044
git --no-optional-locks diff --no-ext-diff main...HEAD | cmp - /tmp/opencode/diff-c.patch
# rc=0
R=/root/workspaces/projects/clients/sanatory-avto/kint-b24
(cd /tmp && php "$R/bin/codesize-check.php")
# rc=0, вывод пуст
(cd /tmp && php "$R/bin/codesize-check.php" --update --baseline php://stdout | cmp - "$R/bin/codesize-baseline.json"; printf 'update=%s cmp=%s\n' "${PIPESTATUS[@]}")
# update=0 cmp=0
```

Исполнены функции из текущего файла. Входные PHP-примеры предварительно прошли разбор с `TOKEN_PARSE`. В выводе после имени символа стоит значение метрики, `[]` обозначает пустой список нарушений.

```bash
{
  sed -n '1,225p' bin/codesize-check.php
  cat <<'PHP'
function probe($label, $body) {
    $source = '<?php ' . $body;
    token_get_all($source, TOKEN_PARSE);
    $rows = inspectFile($source);
    $out = array_map(fn($r) => $r['symbol'] . '=' . $r['value'], $rows);
    echo "$label ", implode(', ', $out) ?: '[]', "\n";
}
$b = str_repeat('if ($x) {} ', 10);
$expr = '$x' . str_repeat(' && $x', 10);
$t = tokensFor('<?php function f(?Foo ...$xs): ?Foo { $v = fn(): ?Foo => null; return $x ? FLAG & MASK : ($x ?? null); }');
echo 'nullable/ternary/coalesce=', complexity($t, 0, count($t)-1), "\n";
probe('interpolation', 'class C { function f($x) { "${x}"; '.$b.' } }');
probe('literal suffix', 'class C { function f($x) { "$x}"; '.$b.' } }');
probe('keyword methods', 'class C { function match(){'.$b.'} function list(){'.$b.'} function print(){'.$b.'} }');
probe('logical', 'class C { function f($x){$x'.str_repeat(' and $x or $x',5).';} }');
probe('closure and class', 'class C { function f(){ $f = function(){'.$b.'}; return new class {function inner(){'.$b.'}}; } }');
probe('class then closure', 'class C { function f(){ $v = new class { function inner(){'.$b.'} }; return function(){'.$b.'}; } }');
probe('arrow', 'class C { function f($x){return fn() => '.$expr.';} }');
probe('closure line 1', 'class C { function f(){return function(){'.$b.'};} }');
probe('closure line 2', "\n".'class C { function f(){return function(){'.$b.'};} }');
probe('namespaces', 'namespace A { class C { function f(){'.$b.$b.'} } } namespace B { class C { function f(){'.$b.'} } }');
PHP
} | php
```

```text
nullable/ternary/coalesce=1
interpolation C::f=11
literal suffix []
keyword methods C::match=11, C::list=11, C::print=11
logical C::f=11
closure and class C::{closure@1}=11, anonymous@1::inner=11
class then closure C::f=11, anonymous@1::inner=11, C::{closure@1}=11
arrow []
closure line 1 C::{closure@1}=11
closure line 2 C::{closure@2}=11
namespaces C::f=21, C::f=11
```

Для проверки схемы и роста текущий CLI получил baseline из памяти. Для `growth` изменено только 1 допустимое значение в копии штатного списка.

```bash
for sample in '{}' '7' '[7]' growth; do
  SAMPLE="$sample" php -r '
    class Fixture {
        public $context;
        private $stream;
        function url_stat($p, $flags) { return ["mode" => 0100444]; }
        function stream_open($p, $m, $flags, &$opened) {
            $s = getenv("SAMPLE");
            if ($s === "growth") {
                $base = json_decode(file_get_contents("bin/codesize-baseline.json"));
                $base[0] = str_replace("|12", "|11", $base[0]);
                $s = json_encode($base);
            }
            $this->stream = fopen("php://memory", "w+");
            fwrite($this->stream, $s);
            rewind($this->stream);
            return true;
        }
        function stream_stat() { return fstat($this->stream); }
        function stream_read($n) { return fread($this->stream, $n); }
        function stream_eof() { return feof($this->stream); }
    }
    stream_wrapper_register("fixture", Fixture::class);
    $argv = ["bin/codesize-check.php", "--baseline", "fixture://base"];
    $argc = count($argv);
    require $argv[0];'
  printf '%s rc=%s\n' "$sample" "$?"
done
```

```text
Invalid baseline schema: expected an array of strings
{} rc=2
Invalid baseline schema: expected an array of strings
7 rc=2
Invalid baseline schema: expected symbol|rule|value strings
[7] rc=2
BookingRegistry::backfillEmptyStatusEnums CyclomaticComplexity 12
growth rc=1
```

Для проверки интеграции выполнены функции учёта ошибок, блок codesize и итоговая ветка из текущего `check.sh`. Обёртка передаёт настоящему чекеру путь к отсутствующему файлу. Полный `bin/check.sh` не запускался.

```bash
ROOT=/root/workspaces/projects/clients/sanatory-avto/kint-b24
php() { command php "$@" --baseline /dev/null/missing; }
source <(sed -n '26,30p;82,88p;283,288p' "$ROOT/bin/check.sh")
# Baseline not found: /dev/null/missing
# GATE: FAILED (1 check group(s) red)
# rc=1
```

После проверок `git --no-optional-locks status --porcelain=v1` вернул пустой вывод. Файлы проекта не менялись.

### Дальнейшие шаги

- До merge исправить расчёт вложенных функций, обработку строковых скобок и идентификацию символов. Повторить независимое review на новом SHA. Решение владельца не требуется.
