# sd-28 — safe-delete: тесты под новую политику

## Goal
Обновить устаревшие проверки старой политики «откажи по имени» на согласованную политику «сохрани в BK и удали»; dup-purge через batch_delete.

## Files
- bin/safe-delete
- bin/safe-delete-test

## Contract
REMOVES: bin/safe-delete-test 105
Ожидания тестов T13, T32, T39, T44, T51, T54, T62, T63, T69, T75, T77, T80, T86, T87, T90, T91, T95, T97, T98, T116, T126, T128, T129, T148, T149, Tnamed untracked_db_denied, T43, T74, T76, T79, T83, T84, T92, T93, T94, T100, T103, T124 приведены к новой политике; негативы жёстких запретов сохранены (rc=2).

## Roadmap
- [x] тесты A обновлены
- [x] dup purge через batch_delete
- [x] наборы 12/17b/19/21, check-test, rerun-test зелёные

## Checks
- check-test 7/7; rerun-test 15/0; atom12 8/8; atom17b 3/3; atom19 2/2; atom21 2/2.

## Prohibitions
- Жёсткие запреты не ослаблены.

## Fail condition
Ослаблен негатив; регрессия наборов.
