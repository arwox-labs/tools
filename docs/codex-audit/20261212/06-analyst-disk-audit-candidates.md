# Дисковый аудит `disk-audit-candidates` · 12.12.2026

**Вердикт по цели 10 GB — данных недостаточно.** В доступной части сервера найдено **4,295 GB условно достижимой экономии**. Из них **0,569 GB** приходятся на воспроизводимый каталог сборки и сжатие уже ротированного журнала PM2. Для остальных кандидатов нужны условия, указанные в таблице. До цели остаётся **5,705 GB**. Расчёт приведён после таблицы.

На момент замера `/` был заполнен на 91%. Команда `df -B1 --output=source,size,used,avail,pcent /` вернула `105582346240 95059533824 10506035200 91%` для `/dev/sda1`. Уже свободное место в результат аудита не входит. Здесь GB = `10^9` байт, MB = `10^6` байт.

## R6. Кандидаты по убыванию ожидаемой экономии

В колонке «Команда» приведена проверка без записи. `C`, `W` и `T` раскрыты ниже. `safe` означает низкий риск потери уникальных данных при указанном условии. `careful` требует проверки использования или сохранения истории. `forbidden` исключён из расчёта.

| Кандидат | Измеренный объём, GB | Экономия, GB | Риск | Команда | Что увидит владелец |
|---|---:|---:|---|---|---|
| `/root/.codex.disable` | 1,949 на диске | **≈1,136** | careful | `du -xsB1 /root/.codex.disable` → `1948643328`; выборка `C` | После архивирования старое окружение потребует распаковки. Оценка относится к обследованной части содержимого. |
| 15 корзин `.agent-work/trash-*` | 1,276 занято, 0,963 исключительно в корзинах | **до 0,963** | careful | `T` → `1276047360 962936832` | Исчезнет локальный откат к выброшенным материалам. Включать можно после проверки срока хранения. |
| `/tmp/opencode/mcpfs-rust` | 0,791 | **до 0,791** | careful | `du -xsB1 /tmp/opencode/mcpfs-rust` → `790560768` | Следующая локальная сборка потребует восстановления Rust toolchain и Cargo-кэша. Сборка была 11.12. |
| `/tmp/opencode/mcpfs-build/target` | 0,470 | **0,470** | safe после окончания сборки | `du -xsB1 /tmp/opencode/mcpfs-build/target` → `469630976`; `git -C /tmp/opencode/mcpfs-build ls-files -- target` → пусто | Следующая сборка заново скомпилирует зависимости. Установленный драйвер размещён отдельно. |
| 16 старых рабочих деревьев Git | 0,367 | **до 0,367** | careful | Проверка `W` → `16`, `367247360` | Исчезнут рабочие каталоги. Проверены изменения, игнорируемые файлы и подмодули. Использование путей заданиями хоста остаётся открытым. |
| Сеансы Codex с `mtime` до 01.12 | 0,228 логического содержимого | **≈0,181** | careful | Выборка `C` с `mtime < 1796072400` → `228327215` байт | Старые диалоги потребуют восстановления для обычного просмотра. Декабрьские сеансы исключены. |
| `acc1-scripts/logs/conductor.log` | 0,186 | **до 0,179** | careful | `head -c 186353331 /root/workspaces/tools/acc1-scripts/logs/conductor.log \| zstd -q -3 -c \| wc -c` → `6890570` | История сохранится в сжатом сегменте. Процессу записи нужен действующий текущий журнал. |
| `/var/lib/disk-rotate/zones.tsv` | 0,112 | **до 0,109** | careful | `zstd -q -3 -c /var/lib/disk-rotate/zones.tsv \| wc -c` → `3084858` при входе `111635634` | Старые измерения перейдут в архив. Контролю молчащих зон нужны последние `run-done` в доступном для чтения TSV. |
| Ротированный журнал PM2 от 25.11 | 0,101 | **0,100** | safe при сохранении архива | `zstd -q -3 -c /root/.pm2/pm2__2026-11-25_12-06-28.log \| wc -c` → `1458483` при входе `101149481` | История PM2 сохранится. Для чтения старого сегмента потребуется распаковка. |

Сумма учитывает каждый кандидат 1 раз. Для работающих журналов полное сжатие измеренного сегмента даёт верхнюю оценку. Для 2 каталогов Codex использована экстраполяция по образцам. Расчёт в GB:

```bash
python3 -B - <<'PY'
disabled = 1703918466 * (1 - 607043 / 1821138)
sessions = 228327215 * (1 - 434939 / 2097152)
build = 469630976
pm2 = 101149481 - 1458483
total = sum([disabled, 962936832, 790560768, build, 367247360,
             sessions, 186353331 - 6890570, 111635634 - 3084858, pm2]) / 1e9
print(round(total, 3), round(10 - total, 3), round((build + pm2) / 1e9, 3))
PY
# 4.295 5.705 0.569
```

## R1. Docker

| Проверка | Результат |
|---|---|
| `docker image ls -aq --no-trunc` | `permission denied while trying to connect to the docker API at unix:///var/run/docker.sock` |
| `docker ps -aq --no-trunc` | Та же ошибка, включая запрос остановленных контейнеров |
| Образы с 0 ссылок, количество и сумма GB | **Неизвестны** |
| Соответствие каждого образа контейнерам | Недоступно |
| Имена локально собранных образов и возможность повторной загрузки | Не установлены |

**R1 не прошёл проверку.** Образам не присвоена экономия. Файл резервной копии `image-2.15.1.tar.gz`, найденный в R5, сам по себе не подтверждает наличие образа в текущем Docker или возможность его загрузки из реестра.

## R2. Рабочие деревья

В доступных путях найдены **13 каталогов `.worktrees` и 72 каталога с маркером `.git`**. Из них 57 зарегистрированы как связанные рабочие деревья, 4 являются главными каталогами самостоятельных репозиториев и 11 отсутствуют по своему пути в доступном реестре Git. Размер 11 корней под `/root/workspaces` составил **2,943 GB** по сумме уникальных inode. Ещё 2 корня лежат внутри `/root/.codex.disable` и уже учтены в R3.

Проверка `W` использовала следующие команды. Время активности — наиболее поздний `mtime` внутри дерева, включая `.git`. Флаг «старое» установлен, если и дата коммита, и дата активности не позднее 12.11.2026. При недоступном `HEAD` флаг отражает только `mtime`.

```bash
find / -xdev \( -path /root/workspaces/secrets -o -path /var/lib/docker \
  -o -path /var/lib/containerd -o -name node_modules -o -name .git \
  -o -name .venv \) -prune -o -type d -name .worktrees -print -prune

# Для каждого найденного корня r и каталога дерева p
du -xsB1 "$r"
find "$r" -name .git -printf '%h\n' -prune
git -C "$(dirname "$r")" worktree list --porcelain
git -C "$p" worktree list --porcelain
du -xsB1 "$p"
git -C "$p" log -1 --format=%cs
find "$p" -printf '%T@\n' | sort -nr | head -1
git --no-optional-locks -C "$p" -c core.fsmonitor=false \
  status --porcelain --untracked-files=normal --ignore-submodules=all

# Дополнительный фильтр для включения старого связанного дерева в R6
git --no-optional-locks -C "$p" -c core.fsmonitor=false \
  status --porcelain --untracked-files=normal --ignore-submodules=none --ignored=matching
```

**37** старых связанных деревьев прошли обычную проверку чистоты Git, суммарно `695615488` байт по `du -xsB1 "$p"`. Из них **16** дали пустой вывод при дополнительной проверке. Их блоки с учётом жёстких ссылок составили `367247360` байт. В списке они помечены `*`.

Ниже размер дан в **байтах**. Даты в формате `ММ-ДД`, год `2026`. `C` — зарегистрировано и чисто по обычной проверке; `D` — зарегистрировано, есть изменения; `M` — главный каталог самостоятельного репозитория; `U` — путь отсутствует в доступном реестре. В именах `c/` означает `claude/`, `k/` — `codex/`. Пути корней, начинающиеся с `projects/`, `tools/` или `system/`, отсчитываются от `/root/workspaces/`.

```text
Корень .worktrees / дерево                           Байты  Git  Коммит  Активн. Старое
tools/.worktrees                                1782673408
  assemblyai-sdk-1.5.2                             2326528  M    09-11   12-08   нет
  c/dcfg-4rqr4                                     5931008  C    12-07   10-17   нет
  c/goal-check-ac-1909                             6459392  C    12-07   10-25   нет
  c/probe-1909                                     6443008  C    12-07   10-25   нет
  k/dcfg-ccil-rotation                             6901760  C    11-20   11-20   нет
  k/dcfg-fzuj9-teamorouter                         6918144  C    12-07   11-18   нет
  k/dcfg-hd2z                                      6950912  C    11-20   11-20   нет
  k/tools-51o-opencode-profile                     6959104  C    12-07   11-28   нет
  dcfg-19nq-pm2-policy                           864882688  M    09-13   12-08   нет
  dcfg-19nq-pm2-policy-clean                     848887808  M    09-13   12-08   нет
  dcfg-i2dv                                        5038080  M    09-13   12-08   нет
  deps-perf                                        7299072  C    12-07   11-25   нет
  tmp-leak                                         7299072  C    11-25   11-25   нет

projects/.worktrees                               22896640
  c/sweep-2026-12-07                              22884352  D    12-06   12-08   нет
projects/arwox-biz/.worktrees                    126246912
  c/dcfg-36b5h                                    27795456  C    10-28   10-28   да
  k/arwb-i0h                                      98439168  C    10-05   10-11   да
projects/incidents/.worktrees                    234221568
  k/dcfg-52n6r-archive-deny                      179372032  C    11-20   11-20   нет
  k/dcfg-8kr0n-20261115-reset                     13963264  D    11-15   11-15   нет
  k/dcfg-mg4h-contract                               24576  D    11-21   11-21   нет
projects/telegram-ai-bot/.worktrees                   8192  без .git     10-04   да

projects/arwox-v3-src/.worktrees                 414412800
  c/dcfg-61g8c                                    73015296  C    10-15   10-15   да
  c/dcfg-drillstate                               65863680  C*   10-15   10-15   да
  c/dcfg-gured                                    65921024  C*   10-16   10-16   да
  c/dcfg-nr5cz                                    65818624  C*   10-16   10-16   да
  k/dcfg-fswg9-yc-cost-alerts                     71843840  D    11-17   11-17   нет
  k/dcfg-kv70j-telegram-format                    71856128  C    11-17   11-17   нет

projects/clients/eurosteklo/.worktrees           267886592
  c/dcfg-0mfpb                                    11177984  D    10-27   10-27   да
  c/dcfg-0mfpb-restore                            11177984  C*   10-27   10-27   да
  c/dcfg-0mfpb-t33                                11087872  D    10-15   10-27   да
  c/dcfg-0mfpb-t45                                10354688  D    10-15   10-27   да
  c/dcfg-0mfpb-tlink                              10387456  D    10-15   10-27   да
  c/dcfg-allmat                                   25980928  C    10-27   10-27   да
  c/dcfg-allmat-r1                                19746816  C*   10-27   10-27   да
  c/dcfg-allmat-r2                                19746816  C*   10-27   10-27   да
  c/dcfg-allmat2                                  25980928  C*   10-27   10-27   да
  c/dcfg-kv8b5                                    10346496  C*   10-15   10-27   да
  c/dcfg-kv8b5-t1                                 10346496  C*   10-15   10-27   да
  c/dcfg-kv8b5-t3                                 10366976  C*   10-27   10-27   да
  c/ds6f                                           8966144  C    10-05   10-11   да
  c/eurosteklo-2o0                                10215424  C    10-13   10-13   да
  c/eurosteklo-7ti                                10342400  C*   10-15   10-15   да
  c/eurosteklo-abc                                10063872  C    10-09   10-11   да
  c/eurosteklo-edm                                10338304  C*   10-15   10-15   да
  c/eurosteklo-ee2                                10330112  C*   10-15   10-15   да
  c/eurosteklo-rdy                                10330112  C*   10-15   10-15   да
  c/eurosteklo-xeb                                10260480  C*   10-15   10-15   да
  c/eurosteklo-y3w                                10330112  C*   10-15   10-15   да

projects/.codex-kit/.worktrees                     4812800
  k/5c46-kit-agents-refresh                         614400  C    09-25   10-11   да
  k/5c46-kit-agents-refresh-exec                    704512  C    09-25   10-11   да
  k/5c46-kit-master-review                          790528  D    09-25   10-11   да
  k/5c46-kit-pr2-review                             729088  C    09-07   10-11   да
  k/5c46-kit-symlink                                610304  C    09-25   10-11   да
  k/5c46-kit-symlink-exec                           638976  C    09-25   10-11   да
  k/70e9-gpt6-routing                               688128  C    09-23   10-11   да
  k/a7fe-rights-tails                                28672  C    09-23   10-11   да

projects/rss-tg-ins/.worktrees                    69750784
  057-promo-until                                 12365824  C    09-25   10-11   да
  k/48ee-window-alert-date                        11530240  C    09-18   10-11   да
  k/6828-useful-channels                          11776000  C    09-19   10-11   да
  k/a686-channel-research                         11370496  C    09-17   10-11   да
  k/a686-filter-spec                              11350016  C    09-17   10-11   да
  k/deeb-feedback-contracts                       11350016  C    09-18   10-11   да

system/.worktrees                                   143360
  c/dcfg-43n91-6                                    135168  C    10-02   10-11   да
system/services/my-tw-server/.worktrees           19853312
  ce-integration                                  15904768  U      —     09-08   да
  codex-quota                                       655360  U      —     09-08   да
  context-delivery                                  503808  U      —     09-07   да
  opencode-hardening                               2785280  U      —     09-09   да

/root/.codex.disable/.worktrees                    9715712
  k/dcfg-cfbuw                                     1662976  U      —     10-14   да
  k/dcfg-j969k.1                                   1601536  U      —     10-03   да
  k/dcfg-j969k.2                                   1601536  U      —     10-03   да
  k/dcfg-j969k.4.1                                 1581056  U      —     10-03   да
  k/dcfg-l42eq                                     1638400  U      —     10-18   да
  k/dcfg-z0sy5                                     1622016  U      —     10-18   да
/root/.codex.disable/upstreams/context-guard/v0.15.1/.worktrees
                                                  19050496
  k/tools-vdj                                     19042304  U      —     10-12   да
```

У 2 крупнейших каталогов `tools/.worktrees` основное место занимают собственные базы `.git`: `du -x -B1 -d1 /root/workspaces/tools/.worktrees/dcfg-19nq-pm2-policy{,-clean}` показал `854278144` и `848777216` байт в `.git`. Оба репозитория имеют активность 08.12. Их объём исключён из R6.

## R3. Сжатие и история OpenCode

**Гипотеза о сжимаемости подтверждена для всех 3 источников.** Измерены выходы настоящих `zstd -19` и `xz -9e`. Образцы передавались через память. Отдельно проверена старая часть каталога сеансов, поскольку декабрьская часть продолжала меняться.

| Источник | Вход, MB | zstd -19, MB | Вход / выход | xz -9e, MB | Вход / выход |
|---|---:|---:|---:|---:|---:|
| `/root/.codex.disable` | 1,821138 | 0,607043 | 3,000× | 0,589356 | 3,090× |
| `/root/.codex/sessions` | 2,097152 | 0,368144 | 5,697× | 0,357360 | 5,868× |
| `/root/.codex/thread_history_1.sqlite` | 2,097152 | 0,385687 | 5,437× | 0,360184 | 5,822× |
| Только сеансы с `mtime` до 01.12 | 2,097152 | 0,434939 | 4,822× | 0,424324 | 4,942× |

Команда `C` воспроизводит отбор и расчёт. 32 позиции распределены по логическому размеру файлов, жёсткие ссылки учитываются 1 раз. Маленький файл может дать меньше 65536 байт. Имена, указывающие на реквизиты доступа, исключены из выборки. Все 4 образца прошли `gitleaks stdin` перед сжатием.

```bash
python3 -B - <<'PY'
import os, stat, subprocess as sp
from pathlib import Path
for name, cutoff in [
    ('/root/.codex.disable', None),
    ('/root/.codex/sessions', None),
    ('/root/.codex/thread_history_1.sqlite', None),
    ('/root/.codex/sessions', 1796072400),
]:
    p = Path(name)
    files, seen = [], set()
    for f in (sorted(p.rglob('*')) if p.is_dir() else [p]):
        s = f.lstat()
        key = (s.st_dev, s.st_ino)
        if not stat.S_ISREG(s.st_mode) or not s.st_size or key in seen:
            continue
        if cutoff is not None and s.st_mtime >= cutoff:
            continue
        seen.add(key)
        if any(v in f.name.lower() for v in
               ('auth','credential','secret','.env','token','keyring')):
            continue
        files.append((f, s.st_size))
    total = sum(n for f, n in files)
    chunks = []
    for i in range(32):
        pos = (2*i+1)*total//64
        for f, n in files:
            if pos < n:
                with f.open('rb') as src:
                    src.seek(min(pos, max(0, n-65536)))
                    chunks.append(src.read(65536))
                break
            pos -= n
    data = b''.join(chunks)
    sp.run(['gitleaks','stdin','--redact','--no-banner','--log-level','error'],
           input=data, stdout=sp.DEVNULL, stderr=sp.DEVNULL, check=True)
    print(name, cutoff, len(files), total, len(data))
    for cmd in (['zstd','-q','-19','-c'], ['xz','-9e','-T1','-c']):
        print(cmd[0], len(sp.run(cmd, input=data, capture_output=True,
                                 check=True).stdout))
PY
```

`du -x -B1 -s /root/.codex.disable /root/.codex/sessions /root/.codex/thread_history_1.sqlite` вернул `1948643328`, `1126809600` и `420638720` байт. Размеры источников и выходы образцов измерены отдельно. Прогноз R6 не учитывает возможную дополнительную экономию на упаковке мелких файлов.

**Действующая `thread_history_1.sqlite` — `forbidden` для замены сжатым файлом.** Команда `ls -l /root/.codex/thread_history_1.sqlite*` показала основной файл `420605952` байта и действующие `-wal` и `-shm`. Коэффициент в таблице относится к образцу основного файла. Экономия в R6 отсутствует.

**Строки OpenCode до декабря — данных недостаточно.** Команды `sqlite3 -readonly /root/.local/share/opencode/opencode.db 'PRAGMA table_info(session_message)'` и соответствующий `PRAGMA table_info(session_part)` подтвердили обе таблицы и поля `time_created`, `data`. Команда `stat -c '%s %n' /root/.local/share/opencode/opencode.db` дала `1729720320` байт. Автоматическая проверка разрешений отклонила запуск агрегации `count(*)` и `sum(length(cast(data as blob)))` по месяцам с сообщением `approval required by policy, but AskForApproval is set to Never`. Помесячных значений и оценки экспорта нет. Размер всей БД исключён из суммы.

## R4. Журналы

| Объект | Измерение | Команда |
|---|---:|---|
| Journald, активные и архивные журналы | `187.4M` по journald; `196571136` байт по ФС | `journalctl --disk-usage`; `du -x -B1 -d1 /var/log` |
| `/var/log`, доступная часть | `396689408` байт | `du -x -B1 -d1 /var/log`; для `/var/log/redis` получен `Permission denied` |
| Крупнейшие подкаталоги `/var/log` | `journal 196571136`, `sysstat 50888704`, `cloudflare-warp 30908416` байт | `du -x -B1 -d1 /var/log` |
| `/root/.pm2/logs` | `162611200` байт | `du -xsB1 /root/.pm2/logs` |
| `/root/.local/share/opencode/log` | `41324544` байта | `du -xsB1 /root/.local/share/opencode/log` |
| `/var/lib/disk-rotate/zones.tsv` | `111635634` байта содержимого, `111640576` байт на диске | `stat -c '%s %b %y %n' /var/lib/disk-rotate/zones.tsv`; `du -xsB1 /var/lib/disk-rotate/zones.tsv` |

**2 растущих журнала больше 50 MB без обнаруженной ротации по их фактическому пути** — `conductor.log` и `zones.tsv`. Для `conductor.log` замер изменился с `186350001` до `186353331` байта. В каталоге найден 1 файл `conductor*`. Файл PM2 размером `101149481` байт уже имеет датированное имя и учитывается как кандидат для сжатия. В `/root/.pm2/logs` и `/root/.local/share/opencode/log` отдельных файлов выше порога не найдено.

```bash
find / -xdev \( -path /root/workspaces/secrets -o -path /var/lib/docker \
  -o -path /var/lib/containerd -o -name .git -o -name node_modules \
  -o -name .venv \) -prune -o -type f \
  \( -name '*.log' -o -name syslog -o -name messages -o -name zones.tsv \) \
  -size +50000000c -printf '%s %p\n' 2>/dev/null | sort -nr
find /root/workspaces/tools/acc1-scripts/logs -maxdepth 1 -name 'conductor*' -printf '%s %f\n'
cat /etc/logrotate.d/pm2-all-logs
cat /root/workspaces/tools/etc/disk-rotate-logrotate.conf
sed -n '1511,1557p' /root/workspaces/tools/scripts/disk-rotate.sh
```

**Рост `zones.tsv` резко замедлился в декабре.** Размер записей определён по дате в начале строки. В октябре записано `29883324` байта, в ноябре `81702347`, в декабре до замера 12.12 — `49806`. Ещё `157` байт принадлежат 3 строкам без месячной метки. За полные сутки 05–11.12 поступало от `4247` до `5162` байт. Скрипт `zones_check` дописывает TSV и читает из него последнюю запись зоны для оповещений.

```bash
LC_ALL=C awk '{
  m=substr($0,1,7); n[m]++; b[m]+=length($0)+1
  d=substr($0,1,10)
  if(d>="2026-12-05" && d<="2026-12-12") day[d]+=length($0)+1
} END {
  for(m in b) print m,n[m],b[m]
  for(d in day) print d,day[d]
}' /var/lib/disk-rotate/zones.tsv | sort
```

## R5. Временные каталоги и резервные копии

| Путь | Размер, байт | Вердикт |
|---|---:|---|
| `/tmp/opencode` | 1653018624 | Смешанное содержимое. В R6 включены только 2 указанных подкаталога. |
| `/tmp/opencode/mcpfs-build` | 470544384 | `target` занимает `469630976` байт; исходники и `.git` исключены. |
| `/tmp/opencode/mcpfs-rust` | 790560768 | `rustup` занимает `628891648`, `cargo` — `161665024`. Это недавняя среда сборки, её ненужность не доказана. |
| `/root/backups` | 1064579072 | `forbidden` для очистки целиком. Есть материалы восстановления и свежие резервные копии БД за 12.12. |
| `/root/backups/hh-scoring-snapshots` | 498196480 | Содержит Git bundles и архив восстановления. Независимая пригодная копия не подтверждена. |
| `/root/backups/npm-2.15.1-20261105` | 492163072 | Внутри `image-2.15.1.tar.gz` размером `446326969` байт. Возможность восстановить образ из реестра не установлена. |
| `/root/workspaces/projects/.tmp` | 614920192 | Смешанное содержимое, включая репозитории и резервные копии миграции. Исключено из R6. |
| `projects/.tmp/repo-migration-backups` и `projects/.tmp/hh-clean` | 364613632 и 241102848 | Обнаружены `.git`; замена или завершение восстановления не подтверждены. |
| `projects/.agent-work/trash-20261127` | 912490496 | Из них только `599379968` байт исключительно в этом каталоге. Входит в строку корзин R6. |
| Прочие крупные корзины | `178802688` в `bitrix/sdk-php`; `52117504`, `46415872`, `42098688` в `rss-tg-ins` | Включены в общий расчёт корзин с устранением повторного счёта. |

Команды для размеров и проверки назначения:

```bash
du -x -B1 -d1 /tmp/opencode /root/backups /root/workspaces/projects/.tmp
du -x -B1 -d1 /tmp/opencode/{mcpfs-rust,mcpfs-build}
find /root/backups/docker/current -maxdepth 1 -type f -printf '%TY-%Tm-%Td %TT %s %f\n'
find /root/backups -maxdepth 2 -type f -size +50000000c -printf '%s %TY-%Tm-%Td %f\n'
find /root/workspaces/projects/.tmp -maxdepth 3 -name .git -printf '%h\n'
git -C /tmp/opencode/mcpfs-build check-ignore -- target
stat -Lc '%s %h %d:%i %n' /root/workspaces/tools/bin/mcpfs-fusefs \
  /tmp/opencode/mcpfs-build/target/release/mcpfs-fusefs
```

У установленного и сборочного `mcpfs-fusefs` одинаковый размер `12404456` байт и разные inode: `2049:670150` и `2049:3028176`. Оба systemd-сервиса запускают обёртки из `/root/workspaces/tools/bin`; обе точки MCPFS наблюдались смонтированными `ro`. Пространство PID песочницы показало только 4 процесса командой `ls -d /proc/[0-9]* | wc -l`. Отсутствие открытых файлов сборки во всём хосте установить не удалось.

Проверка `T` нашла 24 корзины. Из итогового набора исключены вложенные копии из резервных копий, рабочих деревьев и `projects/.tmp`. Для остальных 15 каталогов суммировались блоки уникальных inode. Блоки файла с жёсткими ссылками засчитывались в экономию только тогда, когда найдены все его ссылки.

```bash
python3 -B - <<'PY'
import os, stat, subprocess
roots = subprocess.check_output([
    'find','/root/workspaces/projects','/root/workspaces/tools','-xdev',
    '(','-name','.git','-o','-name','node_modules','-o','-name','.venv',')',
    '-prune','-o','-type','d','-path','*/.agent-work/trash-*','-print','-prune'
], text=True).splitlines()
paths = [p for p in roots if not any(t in p for t in
         ('/.worktrees/','/.tmp/','/.agent-work/backup/'))]
inodes = {}
for root in paths:
    for d, ds, fs in os.walk(root):
        entries = [d] + [os.path.join(d, f) for f in fs]
        entries += [os.path.join(d, f) for f in ds if os.path.islink(os.path.join(d, f))]
        for f in entries:
            s = os.lstat(f)
            row = inodes.setdefault((s.st_dev,s.st_ino),
                    [0,s.st_nlink,s.st_blocks*512,stat.S_ISDIR(s.st_mode)])
            row[0] += 1
print(len(roots), len(paths), sum(b for n,h,b,d in inodes.values()),
      sum(b for n,h,b,d in inodes.values() if d or n == h))
PY
# 24 15 1276047360 962936832
```

**Итог проверок.** Реальные коэффициенты сжатия получены для 3 из 3 источников. Достижимость 10 GB остаётся открытой: инвентарь Docker недоступен, помесячный объём строк OpenCode не измерен. Все приведённые значения экономии относятся к возможным будущим действиям. В ходе аудита файлы не создавались, место на сервере не освобождалось.
