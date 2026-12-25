В описание [PR #639](https://github.com/arwoxbx24/kint-b24/pull/639) добавил и повторно прочитал строку:

```text
REVIEW: sha=768645f1d880aa63650cfb14ed82427a6c34cac1 verdict=PASS rc=0
```

CI `test` прошёл на этом SHA. Слияние заблокировано зависимостью от 5a, указанной в описании PR и артефакте ревью. Текущий `main` ещё не записывает `UF_CRM_KINT_PAYMENT_STATUS_ENUM` из `queuePaymentProjection()`, а PR удаляет запись этого поля из `applyStatusEnums()`.

PR остался `OPEN`. `main` — `2a2c3d584e3792c9d5dd44d78abb568f971f1544`. Merge commit не создан, ветка сохранена.

FAIL
