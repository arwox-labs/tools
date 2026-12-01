Обновил только [`bin/share`](/root/workspaces/tools/bin/share). Проверки завершились успешно:

1. `bash -n /root/workspaces/tools/bin/share` — rc 0.
2. `cd /root/workspaces/tools && bin/share-test; echo rc=$?`:

   ```text
   PASS 1
   PASS 2
   PASS 3
   PASS 4
   PASS 5
   rc=0
   ```

3. `git -C /root/workspaces/tools diff --stat`:

   ```text
    bin/share      | 23 ++++++++++++++---------
    bin/share-test | 28 ++++++++++++++++++++++++++-- 
   ```

   `bin/share-test` уже был изменён до моей правки; также до неё были посторонние незакоммиченные файлы. Мой diff затрагивает только `bin/share`.

4. Прямая публикация файла с пробелом:

   ```text
   https://b244.ru/hXv
   rc=0
   ```

   Проверка ссылки напечатала `200`.
