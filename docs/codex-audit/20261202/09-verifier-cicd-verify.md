1. **PASS** — `--check`. Скрипт пропустил `fetch`.

   ```text
   WARN: fetch skipped (2026-12-02T10:00:56Z)
   UP-TO-DATE: 677f70ec6ef96c6ad0519fab14c118d1e6917e6c
   rc=0
   ```

2. **PASS** — `--manifest`. Хеши совпали для всех четырёх файлов.

   ```text
   WARN: fetch skipped (2026-12-02T10:00:56Z)
   demo/index.php dev=0b595c3e322debeb9108295580a2f457fe1ee32912ff069fa8b0a83d00180b57 main=0b595c3e322debeb9108295580a2f457fe1ee32912ff069fa8b0a83d00180b57
   src/SyncEngine.php dev=12cd5ef79d1252bc8d288030bcac6343f3f28b01a14a8a9d49c587732af3620d main=12cd5ef79d1252bc8d288030bcac6343f3f28b01a14a8a9d49c587732af3620d
   src/FieldMapper.php dev=38d1f27d3de5b02d5e60f5e459f6c763b399a0b5fb7bb2a818b4f6bee8972a82 main=38d1f27d3de5b02d5e60f5e459f6c763b399a0b5fb7bb2a818b4f6bee8972a82
   bin/check.sh dev=f4e0326371da2e8d8bfc2925b766d10a612ec4f2c3940e949dc2766bb3bd9470 main=f4e0326371da2e8d8bfc2925b766d10a612ec4f2c3940e949dc2766bb3bd9470
   MANIFEST: equal (4 files)
   rc=0
   ```

3. **FAIL** — стенд и исходники совпали. Общий `GATE` сообщил о сбое в двух группах проверок.

   ```text
   -- 1g/7 Dev and prod sources are identical --
     OK   dev stand matches main
     OK   dev and prod sources identical
   GATE: FAILED (2 check group(s) red)
   ```

4. **PASS** — SHA совпали. Первая строка — dev, вторая — prod.

   ```text
   677f70e
   677f70e
   ```

5. **PASS** — архивный тег найден.

   ```text
   archive/dev-2026-12-02
   ```

6. **PASS** — оба сервиса вернули `401`. Первая строка — dev, вторая — prod.

   ```text
   401
   401
   ```

VERDICT: FAIL
