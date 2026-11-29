# Отчёт по проверке 197 атомов

Проверено 69 записей из `bd-atom-objects.tsv`; для путей выполнен `test -e`, для доменов — `dig +short`. Проекты проверены локально и по имени в выгрузке репозиториев; упоминаний `stroyremont` в атомах не обнаружено.

| id | obj_type | obj | команда | дословный вывод | жив/мёртв |
|---|---|---|---|---|---|
| dcfg-lteu | domain | api.hh.ru | dig +short api.hh.ru | 94.124.200.0 | жив |
| dcfg-nlnn | path | /root/.codex/.probe-cx | test -e /root/.codex/.probe-cx; echo rc=$? | rc=1 | мёртв |
| dcfg-nlnn | path | /root/.codex/hooks.json | test -e /root/.codex/hooks.json; echo rc=$? | rc=0 | жив |
| dcfg-cja1.10 | path | /etc/systemd/system/pm2-root.service | test -e /etc/systemd/system/pm2-root.service; echo rc=$? | rc=0 | жив |
| dcfg-cja1.10 | path | /etc/systemd/system/pm2-root.service.d | test -e /etc/systemd/system/pm2-root.service.d; echo rc=$? | rc=1 | мёртв |
| dcfg-cja1.10 | path | /etc/systemd/system/pm2-root.service.d/override.conf | test -e /etc/systemd/system/pm2-root.service.d/override.conf; echo rc=$? | rc=1 | мёртв |
| dcfg-cja1.10 | path | /root/workspaces/tools/bin/pm2-boot | test -e /root/workspaces/tools/bin/pm2-boot; echo rc=$? | rc=0 | жив |
| dcfg-cja1.14 | path | /root/workspaces/secrets/services/kpi-event-handler.env | test -e /root/workspaces/secrets/services/kpi-event-handler.env; echo rc=$? | rc=1 | мёртв |
| dcfg-cja1.14 | path | /root/workspaces/secrets/services/pm2-notify.env | test -e /root/workspaces/secrets/services/pm2-notify.env; echo rc=$? | rc=0 | жив |
| dcfg-1ve5 | path | /root/bin/pm2 | test -e /root/bin/pm2; echo rc=$? | rc=0 | жив |
| dcfg-2sgp | path | /root/CLAUDE.md | test -e /root/CLAUDE.md; echo rc=$? | rc=0 | жив |
| dcfg-rzqfs | path | /root/workspaces/tools/ | test -e /root/workspaces/tools/; echo rc=$? | rc=0 | жив |
| dcfg-d7qi6 | domain | code.claude.com | dig +short code.claude.com | 160.79.104.10 | жив |
| dcfg-d7qi6 | domain | platform.claude.com | dig +short platform.claude.com | 160.79.104.10 | жив |
| dcfg-itaor | domain | vphdffy.b244.ru | dig +short vphdffy.b244.ru | 45.139.76.176 | жив |
| dcfg-hskh1.3 | domain | ss.b244.ru | dig +short ss.b244.ru | 45.139.76.176 | жив |
| dcfg-demsy | path | /root/.codex | test -e /root/.codex; echo rc=$? | rc=0 | жив |
| dcfg-demsy.8 | path | /var/log/disk-rotate-ledger.tsv | test -e /var/log/disk-rotate-ledger.tsv; echo rc=$? | rc=0 | жив |
| dcfg-yozh1 | path | /etc/gitconfig | test -e /etc/gitconfig; echo rc=$? | rc=0 | жив |
| dcfg-yozh1 | path | /root/workspaces | test -e /root/workspaces; echo rc=$? | rc=0 | жив |
| dcfg-yozh1 | path | /root/workspaces/tools/git-hooks | test -e /root/workspaces/tools/git-hooks; echo rc=$? | rc=0 | жив |
| dcfg-yozh1 | domain | docs.github.com | dig +short docs.github.com | 185.199.111.154<br>185.199.109.154<br>185.199.110.154<br>185.199.108.154 | жив |
| dcfg-tcbe1 | path | /etc/systemd/ | test -e /etc/systemd/; echo rc=$? | rc=0 | жив |
| dcfg-tcbe1 | path | /etc/systemd/journald.conf.d/50-agenthub-retention.conf | test -e /etc/systemd/journald.conf.d/50-agenthub-retention.conf; echo rc=$? | rc=0 | жив |
| dcfg-tcbe1 | path | /root/.claude/settings.json | test -e /root/.claude/settings.json; echo rc=$? | rc=0 | жив |
| dcfg-nac9w | path | /root/workspaces/tools/.worktrees/054-server-attestation | test -e /root/workspaces/tools/.worktrees/054-server-attestation; echo rc=$? | rc=1 | мёртв |
| dcfg-5ijzh | path | /root/CLAUDE.md | test -e /root/CLAUDE.md; echo rc=$? | rc=0 | жив |
| dcfg-5ijzh | path | /root/dcfg_demsy_probe_test.py | test -e /root/dcfg_demsy_probe_test.py; echo rc=$? | rc=1 | мёртв |
| dcfg-a3k6y | path | /root/.bashrc | test -e /root/.bashrc; echo rc=$? | rc=0 | жив |
| dcfg-a3k6y | path | /root/secrets-vault | test -e /root/secrets-vault; echo rc=$? | rc=1 | мёртв |
| dcfg-a3k6y | path | /root/secrets-vault/ | test -e /root/secrets-vault/; echo rc=$? | rc=1 | мёртв |
| dcfg-a3k6y | path | /root/workspaces/secrets/ | test -e /root/workspaces/secrets/; echo rc=$? | rc=0 | жив |
| dcfg-pgfcq | path | /root/workspaces/tools/scripts/disk-rotate.sh | test -e /root/workspaces/tools/scripts/disk-rotate.sh; echo rc=$? | rc=0 | жив |
| dcfg-r62wp | path | /root/workspaces/tools | test -e /root/workspaces/tools; echo rc=$? | rc=0 | жив |
| dcfg-rpx44 | path | /var/log/disk-rotate-ledger.tsv | test -e /var/log/disk-rotate-ledger.tsv; echo rc=$? | rc=0 | жив |
| dcfg-rpx44 | path | /var/log/disk-rotate.log | test -e /var/log/disk-rotate.log; echo rc=$? | rc=0 | жив |
| dcfg-67k1n | path | /root/workspaces/secrets/projects/openrouter.env | test -e /root/workspaces/secrets/projects/openrouter.env; echo rc=$? | rc=1 | мёртв |
| dcfg-8jt2g | domain | io.b244.ru | dig +short io.b244.ru | 45.139.76.176 | жив |
| dcfg-8jt2g.3 | domain | ui.shadcn.com | dig +short ui.shadcn.com | cname.vercel-dns.com.<br>66.33.60.34<br>76.76.21.164 | жив |
| dcfg-8jt2g.4 | path | /root/workspaces/tools/ | test -e /root/workspaces/tools/; echo rc=$? | rc=0 | жив |
| dcfg-8jt2g.5 | path | /root/.local/share/pnpm/playwright-mcp | test -e /root/.local/share/pnpm/playwright-mcp; echo rc=$? | rc=1 | мёртв |
| dcfg-aidxt | path | /root/workspaces/secrets/projects/ | test -e /root/workspaces/secrets/projects/; echo rc=$? | rc=0 | жив |
| dcfg-aidxt | path | /root/workspaces/secrets/services/openrouter.env | test -e /root/workspaces/secrets/services/openrouter.env; echo rc=$? | rc=0 | жив |
| dcfg-01juu | path | /var/log/disk-rotate-deletions.tsv | test -e /var/log/disk-rotate-deletions.tsv; echo rc=$? | rc=0 | жив |
| dcfg-01juu | path | /var/log/disk-rotate-ledger.tsv | test -e /var/log/disk-rotate-ledger.tsv; echo rc=$? | rc=0 | жив |
| dcfg-n98sx | domain | code.claude.com | dig +short code.claude.com | 160.79.104.10 | жив |
| dcfg-6inc2 | path | /root/workspaces/tools/acc1-scripts/assemblyai-transcribe.py | test -e /root/workspaces/tools/acc1-scripts/assemblyai-transcribe.py; echo rc=$? | rc=0 | жив |
| dcfg-jq2a3 | path | /root/ecosystem.config.js | test -e /root/ecosystem.config.js; echo rc=$? | rc=1 | мёртв |
| dcfg-xkcq4 | path | /root/workspaces/projects/hh-scoring/migrations/024_card_dates.sql | test -e /root/workspaces/projects/hh-scoring/migrations/024_card_dates.sql; echo rc=$? | rc=1 | мёртв |
| dcfg-b2cnk | path | /root/.claude_expert_acc1/data/pm2-status-reasons.json | test -e /root/.claude_expert_acc1/data/pm2-status-reasons.json; echo rc=$? | rc=1 | мёртв |
| dcfg-c8r0e | path | /root/CLAUDE.md | test -e /root/CLAUDE.md; echo rc=$? | rc=0 | жив |
| dcfg-qgof3 | path | /root/workspaces/projects/test-b24-deal/lib/.env | test -e /root/workspaces/projects/test-b24-deal/lib/.env; echo rc=$? | rc=1 | мёртв |
| dcfg-qgof3 | path | /root/workspaces/secrets/quarantine/20260924T190044Z/projects/test-b24-deal/lib/.env | test -e /root/workspaces/secrets/quarantine/20260924T190044Z/projects/test-b24-deal/lib/.env; echo rc=$? | rc=0 | жив |
| dcfg-6l1bp | path | /etc/apparmor.d/bwrap | test -e /etc/apparmor.d/bwrap; echo rc=$? | rc=1 | мёртв |
| dcfg-6l1bp | path | /root/workspaces/projects | test -e /root/workspaces/projects; echo rc=$? | rc=0 | жив |
| dcfg-6l1bp | domain | code.claude.com | dig +short code.claude.com | 160.79.104.10 | жив |
| dcfg-qvses | path | /root/workspaces/tools | test -e /root/workspaces/tools; echo rc=$? | rc=0 | жив |
| dcfg-jm1nw | path | /root/workspaces/projects/claude-test-apps/chat | test -e /root/workspaces/projects/claude-test-apps/chat; echo rc=$? | rc=1 | мёртв |
| dcfg-jm1nw | path | /root/workspaces/sandbox/test-ui- | test -e /root/workspaces/sandbox/test-ui-; echo rc=$? | rc=1 | мёртв |
| dcfg-jm1nw.39 | path | /root/workspaces/sandbox | test -e /root/workspaces/sandbox; echo rc=$? | rc=0 | жив |
| dcfg-g6zp7 | domain | learn.chatgpt.com | dig +short learn.chatgpt.com | 08d9e9b18d2ea32e.vercel-dns-013.com.<br>64.239.109.65<br>64.239.123.65 | жив |
| dcfg-qal8o | path | /root/.codex/config.toml | test -e /root/.codex/config.toml; echo rc=$? | rc=0 | жив |
| dcfg-qal8o | path | /root/workspaces/system/contour-config.git | test -e /root/workspaces/system/contour-config.git; echo rc=$? | rc=0 | жив |
| dcfg-wl57a | path | /root/.claude/skills/csb | test -e /root/.claude/skills/csb; echo rc=$? | rc=0 | жив |
| dcfg-wl57a | path | /root/workspaces/projects/.claude/skills/csb | test -e /root/workspaces/projects/.claude/skills/csb; echo rc=$? | rc=0 | жив |
| dcfg-7vk89.13 | path | /root/workspaces/tools | test -e /root/workspaces/tools; echo rc=$? | rc=0 | жив |
| dcfg-w6qdy | path | /root/.codex/hooks.json | test -e /root/.codex/hooks.json; echo rc=$? | rc=0 | жив |
| dcfg-w6qdy | path | /root/workspaces/projects | test -e /root/workspaces/projects; echo rc=$? | rc=0 | жив |
| dcfg-w6qdy | path | /root/workspaces/projects/clients/eurosteklo | test -e /root/workspaces/projects/clients/eurosteklo; echo rc=$? | rc=0 | жив |

## Сводка групп

| группа | число | атомы (id через запятую) |
|---|---:|---|
| G1 | 7 | dcfg-nac9w, dcfg-67k1n, dcfg-8jt2g.5, dcfg-jq2a3, dcfg-xkcq4, dcfg-b2cnk, dcfg-jm1nw |
| G2 | 0 | — |
| G3 | 0 | — |
| G4 | 7 | dcfg-nlnn, dcfg-cja1.10, dcfg-cja1.14, dcfg-5ijzh, dcfg-a3k6y, dcfg-qgof3, dcfg-6l1bp |
| G5 | 183 | dcfg-8vg, dcfg-5q4, dcfg-p8j, dcfg-plm, dcfg-9tkw, dcfg-wuxb, dcfg-nr7z, dcfg-vri8, dcfg-k7ja, dcfg-xer4, dcfg-p89a, dcfg-yl4s, dcfg-wpx6, dcfg-lteu, dcfg-wd09, dcfg-rlmf, dcfg-ww3h, dcfg-pjhk, dcfg-5umo, dcfg-1kma, dcfg-77uo, dcfg-cja1, dcfg-cja1.18, dcfg-8jpq, dcfg-1ve5, dcfg-oqf8, dcfg-mplx, dcfg-2sgp, dcfg-wq79, dcfg-iydu, dcfg-cfq9, dcfg-wd3d, dcfg-gcr9g, dcfg-yujhq, dcfg-25w9s, dcfg-2tgig, dcfg-vzgak, dcfg-gzhdv, dcfg-voo4l, dcfg-ini63, dcfg-rzqfs, dcfg-rzqfs.2, dcfg-rzqfs.4, dcfg-zvseh, dcfg-fn034, dcfg-u99jw, dcfg-m3aav, dcfg-p7w5k, dcfg-6zt46, dcfg-mi0tz, dcfg-etoco, dcfg-2g748, dcfg-d7qi6, dcfg-gxqnf, dcfg-idgdp, dcfg-coetm, dcfg-peuyj, dcfg-zdrbe, dcfg-fhubq, dcfg-t64qa, dcfg-itaor, dcfg-2gxld, dcfg-0li67, dcfg-qp81l.5, dcfg-wvyds, dcfg-yol0d, dcfg-en0ny, dcfg-wabkm, dcfg-lam8r, dcfg-iaaof, dcfg-1qbma, dcfg-ls528, dcfg-6llns, dcfg-rv0ox, dcfg-htiwe, dcfg-scn74, dcfg-r6z84, dcfg-mhu31, dcfg-hskh1, dcfg-hskh1.3, dcfg-ymwiy, dcfg-m76cf, dcfg-demsy, dcfg-demsy.8, dcfg-h1qb4, dcfg-yozh1, dcfg-tcbe1, dcfg-pgfcq, dcfg-wxcry, dcfg-ml3de, dcfg-y3lsa, dcfg-8m9xl, dcfg-p2yqu, dcfg-wqzcd, dcfg-yutej, dcfg-fphl8, dcfg-woz2j, dcfg-yx08i, dcfg-4msao, dcfg-r62wp, dcfg-rpx44, dcfg-nlr9p, dcfg-8jt2g, dcfg-8jt2g.2, dcfg-8jt2g.3, dcfg-8jt2g.4, dcfg-9nxk6, dcfg-k5nr5, dcfg-aidxt, dcfg-k4voq, dcfg-01juu, dcfg-xqj3w, dcfg-n98sx, dcfg-8jt2g.7, dcfg-8jt2g.8, dcfg-8jt2g.9, dcfg-mumvf, dcfg-f8te0, dcfg-6inc2, dcfg-1usu7, dcfg-rg3o4, dcfg-pq8w1, dcfg-kba0v, dcfg-kba0v.5, dcfg-kba0v.6, dcfg-kba0v.7, dcfg-kba0v.8, dcfg-cyikc, dcfg-qouo7, dcfg-9mc3q, dcfg-oulrh, dcfg-d78gk, dcfg-4ozdk, dcfg-def3v, dcfg-vn9qv, dcfg-nzcwl, dcfg-obly5, dcfg-q1r8k, dcfg-c8r0e, dcfg-rlpah, dcfg-e2lbc, dcfg-8l3t1, dcfg-myetk, dcfg-iyoor, dcfg-66ztz, dcfg-4zu5g, dcfg-hbwpi, dcfg-ccp1g, dcfg-5olwd, dcfg-d20zv, dcfg-4o463, dcfg-4xwd7, dcfg-6xbnt, dcfg-8ugs6, dcfg-d4eza, dcfg-ez8sl, dcfg-qvses, dcfg-jb8wg, dcfg-iydfu, dcfg-6p5k7, dcfg-9u86o, dcfg-jm1nw.10, dcfg-jm1nw.13, dcfg-drv9n, dcfg-jm1nw.22, dcfg-jm1nw.23, dcfg-7ts6v, dcfg-jm1nw.39, dcfg-g6zp7, dcfg-qal8o, dcfg-wl57a, dcfg-ftv8c, dcfg-qbnhr, dcfg-7vk89, dcfg-7vk89.9, dcfg-7vk89.10, dcfg-7vk89.11, dcfg-7vk89.13, dcfg-7vk89.14, dcfg-ifsdc, dcfg-w6qdy, dcfg-clb16, dcfg-d9d1c |

## G1 — все привязанные объекты мертвы

Это атомы о канале кода и конфигурации, недоступном Playwright MCP, а также о файлах и миграции, которые в проверенной среде отсутствуют. По заданному критерию каждый объект из выгрузки этих атомов вернул ненулевой код `test -e`; живых доменов среди них нет.

Закрытие безопасно в узком смысле проверенного состояния: целевые пути и файлы отсутствуют сейчас, поэтому действие над этими объектами не затронет существующий файл или сервис по указанному пути. Проверка исключает ошибочное закрытие из-за живого указанного объекта; она не подтверждает, что исходная задача уже выполнена другим способом. Для упомянутого проекта `hh-scoring` каталог также проверен по пути; содержимое не читалось.

## G2 — заголовок только из маркера

Атомов с заголовком, полностью соответствующим заданному UUID-шаблону без смыслового текста, не найдено. Поэтому в G2 нет задач-кандидатов.

Закрывать по одному лишь маркерному заголовку нечего: шаблонная проверка не нашла ни одного совпадения. Это исключает случайное включение заголовков с обычным описанием или иным форматом идентификатора. Содержимое и статус задач не менялись.

## G3 — точный нормализованный дубль закрытого

Полных совпадений нормализованных заголовков с закрытыми атомами не найдено. Нормализация сняла квадратный префикс, убрала `dcfg-*`, привела текст к нижнему регистру и оставила только буквы и цифры.

В G3 нет кандидатов, поэтому закрытые задачи не предлагаются к повторному закрытию как дубли. Проверка полного нормализованного заголовка снижает риск совпадения только по общей теме или отдельным словам. Состояние закрытых и открытых атомов не менялось.

## Проекты

- `dcfg-qgof3` (`test-b24-deal`): локальный каталог — нет (`/root/workspaces/projects/test-b24-deal`); имя в repo-inventory — нет.
- `dcfg-wl57a` (`.claude`): локальный каталог — есть (`/root/workspaces/projects/.claude`); имя в repo-inventory — нет.
- `dcfg-w6qdy` (`eurosteklo`): локальный каталог — есть (`/root/workspaces/projects/clients/eurosteklo`); имя в repo-inventory — нет.

## Итог: id к закрытию

dcfg-nac9w, dcfg-67k1n, dcfg-8jt2g.5, dcfg-jq2a3, dcfg-xkcq4, dcfg-b2cnk, dcfg-jm1nw
