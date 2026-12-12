# План архивирования `beads-and-backup-archive-plan` · 12.12.2026

**Гипотеза о завершении переноса `hh-scoring` подтверждена. Гипотеза о том, что `.beads/backup/*.darc` можно удалять поштучно после выгрузки, опровергнута.** Dolt регистрирует `.beads/backup` как назначение резервного копирования. Имена 110 из 111 файлов входят в его `manifest`.

**Порядок раунда:** 1 — `hh-clean`, который серверный backup явно исключает. 2 — `repo-migration-backups`, где сохранились уникальные refs. 3 — проверка покрытия `.beads/backup`, с отдельным архивом только при недостаточной квитанции. Сейчас подтверждённый объём для немедленного удаления — **0 байт**. Все пути R1 прочитаны. **Код отчёта по контракту — `0`.**

## R1. Размеры и решения

`P=/root/workspaces/projects`. Размеры ниже — занятые байты из `du -xsB1`. Родительские строки включают дочерние.

| Путь | Занято, байт | Решение и основание |
|---|---:|---|
| `$P/.beads` | 2 033 082 368 | **KEEP**. Включает рабочую БД `dcfg`, настройки и резервную копию. |
| `$P/.beads/dolt` | 1 058 893 824 | **KEEP**. `metadata.json` указывает `backend=dolt`, `dolt_mode=server`, `dolt_database=dcfg`. |
| `$P/.beads/backup` | 961 314 816 | **KEEP** на зарегистрированном пути `backup_export`. Условие дополнительного архивирования приведено в R5. |
| `/root/workspaces/system/beads-backup` | 237 260 800 | **KEEP**. Подкаталог `dcfg` зарегистрирован как назначение `default`. |
| `$P/.tmp` | 614 920 192 | **KEEP** как родитель. Решения по содержимому различаются. |
| `$P/.tmp/repo-migration-backups` | 364 613 632 | **ARCHIVE № 2**. Зеркала Git, снимки refs, проверочные клоны и журнал миграции. Сохранить исходник. |
| `$P/.tmp/hh-clean` | 241 102 848 | **ARCHIVE № 1**. Рабочая копия завершённого переноса, исключена из серверного backup. В архив должны войти `.git` и игнорируемые файлы. |
| `$P/.tmp/cs-clean` | 5 955 584 | **KEEP**. Ветка очистки `claude/main-import`. Документ миграции отмечает вывод старой копии `claude-state` из обращения. Пригодность этой копии для обычной выгрузки не установлена. |
| `$P/.tmp/cs-check` | 1 134 592 | **KEEP**. Отдельная проверочная копия `claude/claude-state-clean`, с другим HEAD. |
| `$P/.tmp/mplan-docs` | 630 784 | **KEEP**. Рабочий журнал с итогами переноса и реестром refs. |
| `$P/.tmp/sanitize-dev` | 98 304 | **KEEP**. Содержит `sanitize.py` и `.backup`. Восстановимость исходной резервной копии не подтверждена. |
| `$P/.tmp/hh-clean-work` | 4 096 | **KEEP**. При осмотре 0 записей. Архивировать содержимое не требуется. |
| 17 файлов непосредственно в `$P/.tmp` | 1 376 256 | **KEEP** вне раунда. Среди них журналы, снимки и записи сеансов. Ещё 4 096 байт занимает сам каталог `.tmp`. |

Команды измерения и проверки остатка:

```bash
P=/root/workspaces/projects
for p in "$P/.beads" "$P/.beads/backup" "$P/.beads/dolt" "$P/.tmp" \
         /root/workspaces/system/beads-backup; do
  du -xsB1 -- "$p"
done
find "$P/.tmp" -mindepth 1 -maxdepth 1 -type d -exec du -xsB1 -- {} \;
find "$P/.tmp" -maxdepth 1 -type f -printf '%b\n' |
  awk '{blocks += $1} END {print NR, blocks * 512}'
stat -c '%b %B' "$P/.tmp"
```

## R2. Что подтверждает `bd` и какие `.darc` лежат на диске

Установлен `bd version 1.3.4 (7ef2fd05e)`. Команда `bd --help` описывает `backup` как `Back up your beads database`. Команда `bd backup --help` даёт прямое свидетельство назначения:

```text
This is a Dolt-native database backup.
bd backup sync           Push to configured backup destination
bd backup restore [path] Restore from a backup directory
```

Привязку именно этих каталогов доказывает команда:

```bash
jq -r '.backups | to_entries[] | [.key,.value.url] | @tsv' \
  /root/workspaces/projects/.beads/dolt/dcfg/.dolt/repo_state.json
```

```text
backup_export  file:///root/workspaces/projects/.beads/backup
default        file:///root/workspaces/system/beads-backup/dcfg
```

Таким образом, `.darc` принадлежат резервной копии. Для `sync` и `restore` каталог имеет операционное значение. В `backup_state.json` записано время `2026-12-11T14:18:39.759273966Z`. В текущем `manifest` встречаются имена 110 файлов. Единственное исключение — `d3sftcgdvjtr6osaqt3bmqejf6g9dkpu.darc`, 345 533 байта. Отсутствие его имени в текущем манифесте не доказывает безопасность удаления. **KEEP для всех 111 файлов.** [Регистрация назначений](/root/workspaces/projects/.beads/dolt/dcfg/.dolt/repo_state.json:4) · [Режим рабочей БД](/root/workspaces/projects/.beads/metadata.json:2)

**Пофайловая опись.** Сумма длин файлов — **961 019 058 байт**. Дата — `mtime` по Москве. В каждой строке `префикс=байты`. Первые 6 символов уникальны для каждого из 111 имён. Полные имена, даты и размеры воспроизводятся командой:

```bash
B=/root/workspaces/projects/.beads/backup
TZ=Europe/Moscow find "$B" -maxdepth 1 -type f -name '*.darc' \
  -printf '%TY-%Tm-%Td %f %s\n' | LC_ALL=C sort
find "$B" -maxdepth 1 -type f -name '*.darc' -printf '%s\n' |
  awk '{s += $1} END {printf "%d %.0f\n", NR, s}'
for f in "$B"/*.darc; do
  name=${f##*/}
  grep -Fq -- "${name%.darc}" "$B/manifest" || printf '%s\n' "$name"
done
```

```text
2026-10-13  eculi6=480284255
2026-10-20  nui3oq=187638775
2026-11-05  gsrsph=168147101
2026-11-27  4o2l0n=57478 6a9gr9=94069149
2026-11-28  11nv30=670 3tlbep=101271 5bacfm=111332 627mkg=316806 8ik2c3=910209 b74st0=667 cqfrge=442377 dlu0ah=91900 dp8au6=390643 glktec=92142 k9orvi=1033018 n8o7jk=79463 nktcsg=93407 qc3ie0=105930
2026-11-29  2rtucg=180498 69994c=252837 6s2jeg=276637 7lfcdk=257925 84cdk9=211554 8t88n9=686637 9bmeth=72859 akndt5=151493 d3sftc=345533 gaijnl=353246 h1aism=332398 hbom23=232676 imsk7j=99573 lgmbnf=172507 mvmqjg=2169185 n7ghb9=71863 sk4gm6=1458545 uube5k=511568
2026-11-30  6o5s98=73219 8qon4j=85048 glbgrb=86671 nm1bjv=73219
2026-12-01  1fdjjc=85833 j6eunj=71135
2026-12-02  0iev8r=172738 afctt6=82395 gkulug=63927 illl0f=166661 mipecg=436569 p0djsg=280409 pn9aa3=432728 s7pdqq=122510 t4gh49=96928
2026-12-03  0e4lc4=103229
2026-12-05  8ml3rs=231294
2026-12-06  166m1c=129241 5uisuv=90434 hn40fp=86990 hrickn=114096 lbq689=316514 nf215g=46753 s9uv1s=61851 utgqkq=335931 uv9b1m=185290
2026-12-07  6s9idt=67836 cj9f62=95989 ejue9e=1668301 m6iu69=198995 pkjqpj=76210
2026-12-08  07u1m6=163312 0b4b76=67184 7r6o00=156330 d5mjes=229299 l83452=136514 so6228=96556
2026-12-09  0kbs6i=171878 38mmo5=324696 l3el1t=116127 limek5=601267
2026-12-10  1o55jp=83638 4t0qei=258321 77vm9v=112043 8cvv33=434851 8evgjk=199178 93dce4=123216 9alffk=122723 bueqmi=403879 chbddi=168094 dqu5qc=117520 eiqc4r=465182 fh93ah=276030 fvfht5=88029 j9kde8=64892 kr9qjf=778984 ofbh4r=400103 q7bemo=339742 r563il=952643 tihj0n=357224 up8drn=639676
2026-12-11  10jqrq=355355 3vi8d7=342300 7u1aqm=514337 8r0836=122271 99pmhq=752084 cj98m8=380647 jim7ad=1103894 jl4lgj=84720 k30r1f=148192 ooqmg1=115254 rbo6pr=233130 ru5kpu=345909 up4blk=128763
```

## R3. Покрытие серверным снимком

**По конфигурации `.beads/backup` включён. Для фактического наличия всех 111 файлов в снимке данных недостаточно.** В корни задания входит `/root/workspaces`. У него и `.beads/backup` одинаковый номер устройства `2049` по `stat -c '%d %n'`. На пути от `/root/workspaces` до `backup` не обнаружен `CACHEDIR.TAG`. Серверный журнал фиксирует успешный снимок `628a0bc1` от 12.12.2026 03:33 МСК. Предыдущий аудит этого же снимка также не получил пофайловую квитанцию `.darc`. [Корни задания](/root/workspaces/tools/scripts/pm2/server-backup.sh:385) · [Снимок в журнале](/root/workspaces/system/tools/scripts/logs/server-backup.log:1860) · [Проверка покрытия `.darc`](/root/workspaces/tools/docs/codex-audit/20261212-w2/06-analyst-s3-coverage-audit.md:20)

Выдержка из `grep -n 'exclude' /root/workspaces/tools/scripts/pm2/server-backup.sh` для путей рабочего пространства:

```text
440:  --exclude '*.pyc' --exclude /root/workspaces/system/archives --exclude /root/.pm2/logs \
451:  --exclude '*/.worktrees' --exclude /root/workspaces/projects/.agent-work \
452:  --exclude /root/workspaces/projects/.tmp/hh-clean \
453:  --exclude /root/workspaces/projects/.tmp/cs-check \
454:  --exclude /root/workspaces/projects/.tmp/cs-clean \
455:  --exclude /root/workspaces/projects/.tmp/hh-clean-work \
456:  --exclude /root/workspaces/projects/.tmp/mplan-docs \
457:  --exclude /root/workspaces/projects/.tmp/sanitize-dev \
458:  --exclude '/root/workspaces/projects/.tmp/*.log' \
459:  --exclude '/root/workspaces/projects/.tmp/dump_session.py' \
460:  --exclude '/root/workspaces/projects/.tmp/gitlinks.txt' \
461:  --exclude '/root/workspaces/projects/.tmp/live.txt' \
462:  --exclude '/root/workspaces/projects/.tmp/mirror.txt' \
463:  --exclude '/root/workspaces/projects/.tmp/r1.tsv' \
464:  --exclude '/root/workspaces/projects/.tmp/r2.tsv' \
465:  --exclude '/root/workspaces/projects/.tmp/sess-s1.txt' \
466:  --exclude '/root/workspaces/projects/.tmp/sess-s2.txt' \
467:  --exclude '/root/workspaces/projects/.tmp/sess-s3.txt' \
468:  --exclude '/root/workspaces/projects/.tmp/sess-s4.txt' \
469:  --exclude '/root/workspaces/projects/.tmp/sess-s5.txt' \
470:  --exclude '/root/workspaces/projects/.tmp/t-new.txt' \
471:  --exclude '/root/workspaces/projects/.tmp/t-old.txt' \
472:  --exclude '/root/workspaces/projects/.tmp/opencode-jsonc-20261104.snapshot' \
473:  --exclude '/root/workspaces/projects/.tmp/opencode-jsonc-20261104b.snapshot' \
```

Среди исключений нет `.beads`. Для `repo-migration-backups` строки 396–397 содержат отдельный входной путь и пояснение «единственная копия refs миграции». Этот путь также указан среди корней состоявшегося снимка. `hh-clean` прямо исключён строкой 452. [Отдельный путь зеркал](/root/workspaces/tools/scripts/pm2/server-backup.sh:396) · [Корни состоявшегося снимка](/root/workspaces/system/tools/scripts/logs/server-backup.log:1865)

## R4. Миграция и необходимость локальных копий

**`hh-clean` — архивировать первым.** Журнал от 03.11.2026 фиксирует перенос `hh-scoring` в `arwox-labs` и слияние PR `#417` и `#418`. Локальная история подтверждает связь этой копии с работой: коммит `94eb12c` сливает `#417`, а HEAD `9beb7e96ba2d0422c778b902d87eed1f4b9c8b4d` относится к очистке `data/qa` и клиентских резервных копий. Это shallow-клон. `status --porcelain` дал 0 строк, при этом Git перечислил **1057 игнорируемых записей**. Кроме того, прежний аудит ссылался на SQL-файл именно в `hh-clean`. Поэтому чистого `git status` и факта слияния PR недостаточно для удаления рабочего каталога. [Итог миграции](/root/workspaces/projects/.tmp/mplan-docs/docs/PROGRESS.md:35) · [Ссылка прежнего аудита на локальный SQL-файл](/root/workspaces/tools/docs/10-reviewer-atom-reviewer.md:10)

```bash
H=/root/workspaces/projects/.tmp/hh-clean
git --no-optional-locks -C "$H" rev-parse --is-shallow-repository HEAD
git --no-optional-locks -C "$H" log -5 --format='%h %cs %s'
git --no-optional-locks -c core.fsmonitor=false -C "$H" status --porcelain
git --no-optional-locks -C "$H" ls-files --others --ignored --exclude-standard | wc -l
```

**`repo-migration-backups` — сохранить как источник восстановления.** На верхнем уровне 26 каталогов `*.git`, 23 файла `*.refs.txt`, `moved-refs.tsv`, проверочные клоны и `hh-scoring-clients-backup`. Журнал описывает назначение зеркал и отдельно выделяет независимое хранение. План прямо оставляет удаление резервных копий за рамками завершения миграции. [Назначение зеркал и refs](/root/workspaces/projects/.tmp/mplan-docs/docs/RUN-2026-11-03.md:86) · [Условие хранения](/root/workspaces/projects/.tmp/mplan-docs/MIGRATION_PLAN.md:115)

Действующее правило очистки требует точного совпадения `HEAD` зеркала с живым оригиналом. Проверка повторила поиск по 4 путям и порядок выбора из скрипта, затем сравнила `git rev-parse --verify HEAD`. Из 26 зеркал **20** не имеют оригинала в предусмотренных путях, у **6** HEAD различается, **0** проходят условие. Различия обнаружены у `arwox-cc-pitch`, `arwox-presale`, `railway-vpn-proxy`, `sanatory-avto`, `security-scanner` и `voice-to-sheet-bot`. Квитанция выгрузки целого архива сама по себе этого результата не меняет. [Правило и пути сравнения](/root/workspaces/tools/scripts/disk-rotate.sh:1032)

## R5. Очередь архивов и квитанции

Предлагаемый каталог подготовки — `/root/workspaces/projects/.agent-work/disk-20261212/`. Он уже использован для предыдущего раунда и исключён из обычного серверного backup. Копии, оставшейся только в этом каталоге, недостаточно для удаления источника. Существующая квитанция `7c2f3135…` подтверждает другие 2 архива: `agent-work-20261212.tar.zst` и `codex-sessions-before-20261201.tar.zst`. [Квитанция предыдущего раунда](/root/workspaces/tools/docs/codex-audit/20261212-w3/07-builder-s3-receipt-v3.md:3)

| № | Источник → имя архива | Прогноз, MB | Что допускает квитанция |
|---:|---|---:|---|
| 1 | `$P/.tmp/hh-clean` → `hh-clean-20261212.tar.zst` | **48,3–77,6** | **DELETE условно** для `hh-clean`, когда проверены полная опись с `.git` и игнорируемыми файлами, восстановление из независимой копии и отсутствие текущего потребителя локального пути. До этого **KEEP**. |
| 2 | `$P/.tmp/repo-migration-backups` → `repo-migration-backups-20261212.tar.zst` | **73,5–118,2** | **KEEP** исходный каталог после квитанции. Из 26 зеркал удалению по действующему правилу подлежат **0**. Для refs и проверочных клонов отдельное основание удаления не установлено. |
| 3 | `$P/.beads/backup` → `beads-backup-20261212.tar.zst`, если отсутствует полная квитанция восстановления | **около 199–320** по объёму `.darc` | Архивировать согласованное состояние каталога целиком, включая `manifest`, `backup_state.json` и `oldgen`. При подтверждённом восстановлении из серверного снимка отдельный tar можно пропустить. **KEEP** оба зарегистрированных назначения Dolt и рабочую БД. |

**Основание прогноза.** `du -xsB1 --apparent-size` дал 232 691 562 байта для `hh-clean` и 354 651 067 байт для `repo-migration-backups`. Для позиции 3 использована сумма длин 111 файлов из R2. Формула в десятичных MB: `байты / коэффициент / 1 000 000`. Границы **3,000×** и **4,822×** измерены с `zstd -19` на образцах `.codex.disable` и старых сеансов. Для Git-объектов и `.darc` это ориентир по заданному сценарию. Реальный архив может оказаться больше верхней оценки. [Замер 3,000×](/root/workspaces/tools/docs/codex-audit/20261212/06-analyst-disk-audit-candidates.md:186) · [Замер 4,822×](/root/workspaces/tools/docs/codex-audit/20261212/06-analyst-disk-audit-candidates.md:189)

**Квитанция нового раунда** должна связывать исходную опись, точное имя архива, число записей, размер, SHA-256, ID и путь независимого снимка. Подтверждение доставки — совпадение SHA-256 после чтения из этого снимка. Для `hh-clean` основание удаления дополнительно включает сверку восстановленного дерева с исходной описью. Для Dolt основание считать резервную копию проверенной — изолированное восстановление БД `dcfg` из согласованного набора. После такой квитанции можно удалить временный локальный tar соответствующей позиции. Из **исходных каталогов** условие последующего удаления установлено только для `hh-clean`.
