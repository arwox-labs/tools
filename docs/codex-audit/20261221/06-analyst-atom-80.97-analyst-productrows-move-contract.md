# Atom 80.97 — проверка контракта переноса `productRowsSignature`

**Гипотеза подтверждена** для описанного переноса: метод можно сделать публичным статическим в `ProductRowWriter` и заменить оба текущих вызова без дублирования тела метода. По подсчёту diff лимит 80 строк на файл соблюдается.

## Текущая реализация в `SyncEngine.php`

`src/SyncEngine.php:2792–2804`:

```php
    private static function productRowsSignature(array $rows): string
    {
        $values = [];
        foreach ($rows as $row) {
            if (!is_array($row) || !is_string($row['PRODUCT_NAME'] ?? null)
                || !is_numeric($row['PRICE'] ?? null) || !is_numeric($row['QUANTITY'] ?? null)) {
                throw new \RuntimeException('invalid product row');
            }
            $values[] = [$row['PRODUCT_NAME'], (float)$row['PRICE'], (float)$row['QUANTITY']];
        }

        return hash('sha256', serialize($values));
    }
```

## Текущие вызовы

`src/SyncEngine.php:2767–2768`:

```php
            $existingSignature = self::productRowsSignature($existing);
            $desiredSignature = self::productRowsSignature($rows);
```

Других обращений к `productRowsSignature` в двух разрешённых файлах не найдено.

## Текущее содержимое `ProductRowWriter.php`

Полный файл, `src/ProductRowWriter.php:1–19`:

```php
<?php

declare(strict_types=1);

namespace KintB24;

final class ProductRowWriter
{
    public function __construct(private B24Client $b24)
    {
    }

    public function replace(int $dealId, array $rows): void
    {
        if ($this->b24->call('crm.deal.productrows.set', ['id' => $dealId, 'rows' => $rows]) !== true) {
            throw new \RuntimeException('crm.deal.productrows.set did not confirm the write');
        }
    }
}
```

## Расчёт diff

Расчёт предполагает перенос 13 строк метода в `ProductRowWriter` с заменой `private static` на `public static`, удаление исходного метода и замену обоих вызовов на `ProductRowWriter::productRowsSignature(...)`.

| Файл | Добавлено | Удалено | Всего затронуто | Лимит |
|---|---:|---:|---:|---:|
| `src/SyncEngine.php` | 2 | 15 | 17 | ≤80 |
| `src/ProductRowWriter.php` | 13 | 0 | 13 | ≤80 |

Для `SyncEngine.php` удаляются 13 строк метода и 2 исходные строки вызовов; добавляются 2 обновлённые строки вызовов. В `ProductRowWriter.php` добавляются 13 строк метода. Метод останется в одном экземпляре.

## Поведение и блокеры

При сохранении тела метода без изменений и вызове его как публичного статического метода вычисление подписи остаётся тем же: та же валидация полей, преобразование цены и количества, сериализация и SHA-256. Это структурный вывод; код не менялся, тесты не запускались согласно ограничениям задания.

**Блокеров для лимита diff не обнаружено.** Сам перенос не выполнялся.

PASS
