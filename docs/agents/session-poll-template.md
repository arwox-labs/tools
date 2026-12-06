# Допрос сессии: архитектурный шаблон (владелец 06.12.2026)

Назначение: получать от агента технические причины помех, а не пересказ результата. Английский язык: поля машинно разбираемые и короче русского на 30-40%. Ответ — ровно 8 строк `FIELD: value`, без пересказа задачи, без кода, без путей к своим артефактам.

## Шаблон отправки
Answer with exactly these 8 lines, one per field, no preamble, no task recap:
BLOCKER: <the single operation that failed, what you tried, why it stopped>
DENIAL: <exact refusal text you saw, and the enforcing layer if you know it>
FRAGMENT: <how many partial writes/retries the refusal forced, from → to>
CONTEXT: <where your instructions or context changed or were truncated during the turn>
MISSING: <which role, skill, tool or config key would have removed the blocker>
NOISE: <which of your own sections burned the most owner-visible tokens, and why you kept them>
DELIVERED: <the one verifiable outcome you actually produced>
OPEN: <what stayed unfinished and the exact prerequisite>

## Правила разбора (для лида)
- Один и тот же `DENIAL` в трёх и более ответах = дефект прослойки прав, а не отдельного агента.
- `FRAGMENT` больше двух = агент дробил файл; это нарушение правила LOOP-BREAKER 1a.
- `MISSING` повторяющийся = кандидат на роль, ключ конфига или навык, а не на «постараться лучше».
- `NOISE` обязан указывать свои же разделы: если агент винит правила, ответ не принимается.

## Язык
Английский для полей ответа (разбор машинный). Итог владельцу — по-русски.