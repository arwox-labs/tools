Атом 79.1 реализован. `SearchText::normalize` воспроизводит преобразование из `SyncEngine.php:976–980`. Вызовы и интеграция с КИНТ не затронуты. [SearchText.php](/tmp/opencode/kint-b24-lego/src/SearchText.php:16)

```text
$ php -l /tmp/opencode/kint-b24-lego/src/SearchText.php
No syntax errors detected in /tmp/opencode/kint-b24-lego/src/SearchText.php

$ rg -n '^(declare\(strict_types=1\);|namespace KintB24;)|\bfunction\b' src/SearchText.php
3:declare(strict_types=1);
5:namespace KintB24;
16:    public static function normalize(

$ git -C /tmp/opencode/kint-b24-lego status --porcelain
?? src/SearchText.php
```

PASS
