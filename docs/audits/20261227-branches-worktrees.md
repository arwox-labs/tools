# Аудит веток и worktrees — atom-tools-fix-3

## Сводка

Снято (UTC): 2026-12-27T12:18:34.245414+00:00

BASE origin/main: `80ec4ad5c3f8bc5a6992b37b578ebf59b4a28be0`.
HEAD: `4aafe614c9476f0007dcb50d241aa2be0b2cd608`; текущая ветка: `codex/wip-snapshot-20261225`.

Локальных refs/heads: 237. Неслитых с BASE: 209 (ожидалось 209; совпадает с числом строк git branch --no-merged origin/main).
Кандидатов с 0 коммитов: 0. На решение владельца: 209. Worktrees: 3.

Область классификации — только ветки из git branch --no-merged origin/main. У такой ветки обязательно есть достижимый из TIP коммит вне BASE; поэтому 0 кандидатов в этой выборке ожидаемо. Слитые ветки здесь не признаны готовыми к удалению. DELETE-READY считает только кандидатов этой выборки, а не разрешает операции.

Микро-бриф: цель — доказательный снимок без удалений; ограничение — 1 файл, локальные читающие команды Git, без сети, секретов и Git-записи; неизвестное — состояние чужих worktrees; маршрут — закрепить BASE/TIP, посчитать BASE..TIP, сохранить снимки и сравнить статус.

MCP: project root-workspaces-tools, ready, indexed_at 2026-12-27T12:07:54Z, branch codex/wip-snapshot-20261225, SHA 4aafe614c9476f0007dcb50d241aa2be0b2cd608. Совпадение индекса с чистым HEAD не доказано: рабочее дерево содержит изменения. check_index_coverage целевого отчёта: coverage_unavailable, freshness missing. parse_unusable: bin/delegation-audit-test, bin/pm2-loop-guard, bin/project-init-apply-test, etc/disk-rotate-logrotate.conf, opt/security-baseline/testssl/testssl.sh. Структура кода не исследовалась; источники этого отчёта — прямые читающие команды Git по полным SHA; индекс не изменялся.

## Таблица кандидатов (0 коммитов)

| Ветка | TIP SHA | Коммитов BASE..TIP | Последний коммит (committer ISO 8601) | Решение |
|---|---|---:|---|---|

## Таблица остальных

Итого: 209 веток; сумма BASE..TIP: 703 коммитов (сумма по веткам, общие коммиты учитываются повторно). Ниже первые 20 строк; [полный список](#полный-список-остальных) находится в этом файле.

| Ветка | TIP SHA | Коммитов BASE..TIP | Последний коммит (committer ISO 8601) | Решение |
|---|---|---:|---|---|
| 054-server-attestation | 9e612254da6c4f7146f93380711fa3d996ccf687 | 9 | 2026-09-22T16:54:59+03:00 | на решение владельца |
| 055-analytics | ae319eae88541209a9006a249a21e221c1a65fd4 | 8 | 2026-09-22T23:37:32+03:00 | на решение владельца |
| 055-disk-retention-backup-gate | d2cb8b47de4ef02fd0fb2dc6dbad46abb6fb4220 | 16 | 2026-09-22T23:44:04+03:00 | на решение владельца |
| 055-peripheral | da1ad3e2b3dc920b3a60477da1ebd2b43386c10a | 6 | 2026-09-22T22:45:40+03:00 | на решение владельца |
| 055-selfcheck | d4045516dd106d283134757c114f9aa70d7d477c | 8 | 2026-09-22T23:19:43+03:00 | на решение владельца |
| 059-transcribe | 0a8d256452cef292b2004ced037d4025bb63c957 | 13 | 2026-09-23T19:31:32+03:00 | на решение владельца |
| 059-transcribe-test | 6d255cb3c37480671aa9951ceea2df2972b9215c | 3 | 2026-09-23T19:20:52+03:00 | на решение владельца |
| 085-code-memory | 7be9be027ddf801b84e5f03dd44c5012d8e2b726 | 15 | 2026-09-28T09:07:46+03:00 | на решение владельца |
| 086-mcp-user-scope | e7eac02767308a0db08dd6eaf047f0459f30fc81 | 1 | 2026-09-28T09:17:56+03:00 | на решение владельца |
| chore/claude/wip-cs-a2b | 411b6ce0bf72c1c9e55eade66826babd571edb2c | 1 | 2026-12-07T17:46:55+03:00 | на решение владельца |
| chore/claude/wip-npm-cert | 828ace7ceec5b6bddfd60b8fd2136c4a8dcf8904 | 2 | 2026-12-07T17:08:35+03:00 | на решение владельца |
| chore/claude/wip-npm-cert-2 | 51f7df568a1be7bbfee8748b06d757254b04eb68 | 1 | 2026-12-07T17:19:27+03:00 | на решение владельца |
| chore/claude/wip-snapshot-20261207 | c6ad102ac28c1789059e774884ee3fb53cfaff63 | 2 | 2026-12-07T15:59:41+03:00 | на решение владельца |
| chore/claude/wip-snapshot-chasers | 52711636bb2025584576a93d69636ccad5845d02 | 1 | 2026-12-07T16:10:03+03:00 | на решение владельца |
| chore/codex/wip-snapshot-20261128 | aaa686fec6825f3af4e7eacddd9a57bd6016950a | 1 | 2026-11-28T13:10:42+03:00 | на решение владельца |
| chore/opencode/audit-docs-metric | 4c8811d7d0aed6675e61efa6e0b164640ec50da0 | 1 | 2026-12-07T12:27:19+03:00 | на решение владельца |
| chore/opencode/mcp-check | 5330d91e296540eb3b0a3a9495f3a9272741b9c4 | 2 | 2026-12-07T13:16:52+03:00 | на решение владельца |
| chore/opencode/wip-snapshot-20261206 | d9cfc63a2f841f860c9a75d2e3f6e2813282883b | 3 | 2026-12-06T14:17:34+03:00 | на решение владельца |
| chore/opencode/wip-snapshot-20261214 | d7a0f1ab86afb3bbc4d5dc7cf1086adfcbd0ee41 | 1 | 2026-12-14T10:46:46+03:00 | на решение владельца |
| chore/opencode/wip-snapshot-todogate-20261214 | 9b1bc089e49f89e8bbd9ff8255b687d93645ae6e | 1 | 2026-12-14T11:26:26+03:00 | на решение владельца |

## Worktrees

| Путь | Ветка | HEAD | Статус |
|---|---|---|---|
| /root/workspaces/tools | refs/heads/codex/wip-snapshot-20261225 | 4aafe614c9476f0007dcb50d241aa2be0b2cd608 | проверено: 149 строк изменений |
| /root/workspaces/projects/.agent-work/tools-5c13-transcribe | refs/heads/claude/wip-snapshot-20261207 | f64e421700cad9223bbdb720f3df94aebd4d4147 | не проверено: чужой worktree, вне назначенной границы |
| /root/workspaces/tools/.worktrees/claude/probe-1909 | detached/bare | 6934821b2211a7e06da835270c5711c92e5d75f2 | не проверено: чужой worktree, вне назначенной границы |

## Полный список остальных

| Ветка | TIP SHA | Коммитов BASE..TIP | Последний коммит (committer ISO 8601) | Решение |
|---|---|---:|---|---|
| 054-server-attestation | 9e612254da6c4f7146f93380711fa3d996ccf687 | 9 | 2026-09-22T16:54:59+03:00 | на решение владельца |
| 055-analytics | ae319eae88541209a9006a249a21e221c1a65fd4 | 8 | 2026-09-22T23:37:32+03:00 | на решение владельца |
| 055-disk-retention-backup-gate | d2cb8b47de4ef02fd0fb2dc6dbad46abb6fb4220 | 16 | 2026-09-22T23:44:04+03:00 | на решение владельца |
| 055-peripheral | da1ad3e2b3dc920b3a60477da1ebd2b43386c10a | 6 | 2026-09-22T22:45:40+03:00 | на решение владельца |
| 055-selfcheck | d4045516dd106d283134757c114f9aa70d7d477c | 8 | 2026-09-22T23:19:43+03:00 | на решение владельца |
| 059-transcribe | 0a8d256452cef292b2004ced037d4025bb63c957 | 13 | 2026-09-23T19:31:32+03:00 | на решение владельца |
| 059-transcribe-test | 6d255cb3c37480671aa9951ceea2df2972b9215c | 3 | 2026-09-23T19:20:52+03:00 | на решение владельца |
| 085-code-memory | 7be9be027ddf801b84e5f03dd44c5012d8e2b726 | 15 | 2026-09-28T09:07:46+03:00 | на решение владельца |
| 086-mcp-user-scope | e7eac02767308a0db08dd6eaf047f0459f30fc81 | 1 | 2026-09-28T09:17:56+03:00 | на решение владельца |
| chore/claude/wip-cs-a2b | 411b6ce0bf72c1c9e55eade66826babd571edb2c | 1 | 2026-12-07T17:46:55+03:00 | на решение владельца |
| chore/claude/wip-npm-cert | 828ace7ceec5b6bddfd60b8fd2136c4a8dcf8904 | 2 | 2026-12-07T17:08:35+03:00 | на решение владельца |
| chore/claude/wip-npm-cert-2 | 51f7df568a1be7bbfee8748b06d757254b04eb68 | 1 | 2026-12-07T17:19:27+03:00 | на решение владельца |
| chore/claude/wip-snapshot-20261207 | c6ad102ac28c1789059e774884ee3fb53cfaff63 | 2 | 2026-12-07T15:59:41+03:00 | на решение владельца |
| chore/claude/wip-snapshot-chasers | 52711636bb2025584576a93d69636ccad5845d02 | 1 | 2026-12-07T16:10:03+03:00 | на решение владельца |
| chore/codex/wip-snapshot-20261128 | aaa686fec6825f3af4e7eacddd9a57bd6016950a | 1 | 2026-11-28T13:10:42+03:00 | на решение владельца |
| chore/opencode/audit-docs-metric | 4c8811d7d0aed6675e61efa6e0b164640ec50da0 | 1 | 2026-12-07T12:27:19+03:00 | на решение владельца |
| chore/opencode/mcp-check | 5330d91e296540eb3b0a3a9495f3a9272741b9c4 | 2 | 2026-12-07T13:16:52+03:00 | на решение владельца |
| chore/opencode/wip-snapshot-20261206 | d9cfc63a2f841f860c9a75d2e3f6e2813282883b | 3 | 2026-12-06T14:17:34+03:00 | на решение владельца |
| chore/opencode/wip-snapshot-20261214 | d7a0f1ab86afb3bbc4d5dc7cf1086adfcbd0ee41 | 1 | 2026-12-14T10:46:46+03:00 | на решение владельца |
| chore/opencode/wip-snapshot-todogate-20261214 | 9b1bc089e49f89e8bbd9ff8255b687d93645ae6e | 1 | 2026-12-14T11:26:26+03:00 | на решение владельца |
| chore/remove-bitrix-sdk-updater | 588ada642242935612adc73f75d83c64ef4c7cbd | 1 | 2026-09-25T09:59:54+03:00 | на решение владельца |
| chore/snapshot-a1-20261207 | 00f32451e7a65e7fb30cceb4cba618767664b722 | 1 | 2026-12-07T14:19:13+03:00 | на решение владельца |
| claude/2bo2d-git-hooks | 8ae8e2e807daef9ae8017404b2d870ec5e8351b8 | 1 | 2026-09-28T09:39:01+03:00 | на решение владельца |
| claude/535c-code-channel-audit | f57119c9f090eea4e7dfee4c7fd4cc817b86bdd2 | 1 | 2026-09-23T17:06:21+03:00 | на решение владельца |
| claude/code-archive-owners | d659a799d1abf1b0d0d1a799e1c70cd57e2ea938 | 5 | 2026-11-05T10:33:11+03:00 | на решение владельца |
| claude/context7-mcp-2411 | acbe860acefc982261ec8bc12806edef78b50356 | 1 | 2026-11-24T13:28:27+03:00 | на решение владельца |
| claude/dcfg-1ci20.11-beget-api | c2bc64530bfcf7bbc635c2a72d46641f57eeb3bc | 1 | 2026-10-08T22:44:32+03:00 | на решение владельца |
| claude/dcfg-1ci20.13-forms-backup | a6bb1dadeb84d8eaaf9fed84f0fc9689ab818fc6 | 1 | 2026-10-08T23:06:16+03:00 | на решение владельца |
| claude/dcfg-1ci20.16-npm-env | 34efbdc113d13b2c5af89d7193bcde36e7927d8b | 1 | 2026-10-08T23:13:00+03:00 | на решение владельца |
| claude/dcfg-1ci20.17-pm2-forms-backup | da84cd3a4f98b679837c4bd8dca2432b98fecc16 | 1 | 2026-10-08T23:23:48+03:00 | на решение владельца |
| claude/dcfg-1ci20.21-pm2-observe | 12b2c7c08c7e86f5a914853846ff179d3cc7f4ea | 1 | 2026-10-09T10:33:52+03:00 | на решение владельца |
| claude/dcfg-1ci20.22-le-meta | f9f51b5267731743e3f0ef7189ae5b4e6bcef248 | 1 | 2026-10-09T10:35:59+03:00 | на решение владельца |
| claude/dcfg-1ci20.22-v2-le-meta | be98db1c055d82a6627edb3b3ef23e78f6aac4d8 | 1 | 2026-10-09T10:53:35+03:00 | на решение владельца |
| claude/dcfg-1ci20.3-dns-switch | 057e3cae061880a70e8bee700457f7cb322ca740 | 1 | 2026-10-08T21:55:46+03:00 | на решение владельца |
| claude/dcfg-1ci20.32-prod-guard | 2766715bf0b29bcbb53e07f145793fdafc0e7623 | 1 | 2026-10-09T14:23:23+03:00 | на решение владельца |
| claude/dcfg-43n91-11-local-event | 9f5d4a958478357d61b8c35b7e5d08420cb6a7fd | 1 | 2026-10-02T18:07:23+03:00 | на решение владельца |
| claude/dcfg-4j1mb.1-m1 | f4168b8b42e995345429d09937b381b2ba84ecf3 | 1 | 2026-10-13T15:23:41+03:00 | на решение владельца |
| claude/dcfg-4j1mb.1-m2 | 87880551895a2c399f4d58eb3dd4b2459a51a3e0 | 1 | 2026-10-13T15:17:23+03:00 | на решение владельца |
| claude/dcfg-4rqr4 | c486417b9e0317abc12f96f1474804afb38d295d | 4 | 2026-12-07T18:00:53+03:00 | на решение владельца |
| claude/dcfg-4ua5b-opencode-go | 6f2193433fda396a6f20eb51053407ee224df262 | 1 | 2026-10-10T11:58:58+03:00 | на решение владельца |
| claude/dcfg-6namg | c53d0955aafd15b4ab46cd990ef95e5471d26fd5 | 1 | 2026-10-09T17:07:52+03:00 | на решение владельца |
| claude/dcfg-86nzi-live-active | 684e3d36ccdb73cc6ec5d0b951dd90739a7e46f3 | 3 | 2026-10-05T12:16:52+03:00 | на решение владельца |
| claude/dcfg-8kev5.4-check-gate | e33b37ae6562a589bf4f4bac3e9f9f642c8ad27f | 1 | 2026-10-04T15:10:13+03:00 | на решение владельца |
| claude/dcfg-8kev5.5-close | efcec558cd0848bcd4ef7322a4a9bf97942ed922 | 2 | 2026-10-04T15:32:33+03:00 | на решение владельца |
| claude/dcfg-8yqv4.12 | b269e9bb87fff0d8f29fefbbcabc1113bd2dcb25 | 1 | 2026-10-09T20:18:22+03:00 | на решение владельца |
| claude/dcfg-8yqv4.21-merge-not-squash | 39c758134ba99a6b51f871c8cb7f33e9cf50c82a | 1 | 2026-10-10T15:53:15+03:00 | на решение владельца |
| claude/dcfg-9jdfv-git-auto | c4a07103948c063ba54ac5abf1b21d8791c0ce0f | 19 | 2026-10-01T22:23:15+03:00 | на решение владельца |
| claude/dcfg-9jdfv-git-ci-enable | 183c74bb606cd98efe36e3ef39dfbe05a3357da6 | 1 | 2026-10-01T20:47:37+03:00 | на решение владельца |
| claude/dcfg-9jdfv-pm2-loop | b028ece2a4b7b7725343425d18f14e0e98456608 | 1 | 2026-10-01T21:27:30+03:00 | на решение владельца |
| claude/dcfg-9jdfv-ship-rebase-fix | 9779d0b20290638924a4338f9d82b0ef16045bad | 1 | 2026-10-01T22:54:31+03:00 | на решение владельца |
| claude/dcfg-9jdfv-ship2 | 724f248804bea3a1991a8ad02f983a3fc530b67a | 14 | 2026-10-01T22:05:34+03:00 | на решение владельца |
| claude/dcfg-9jdfv-tools-handover | 7b683e1ae79f14cb7d2238ca9dce4a9b0f68b5ed | 44 | 2026-10-01T22:55:27+03:00 | на решение владельца |
| claude/dcfg-b52sn-ci-tests | 261b1e2b0d022d78334317809767e7c3caba5ceb | 1 | 2026-10-16T13:15:37+03:00 | на решение владельца |
| claude/dcfg-bqocd-self-call | 5f15771df7aa561f996ead75f2b4f020ecaade7f | 1 | 2026-10-09T18:02:45+03:00 | на решение владельца |
| claude/dcfg-demsy.10-codex-classes | 8ba3f64ade6f2184bdf83377232867cadc93e2c0 | 1 | 2026-10-10T12:21:06+03:00 | на решение владельца |
| claude/dcfg-demsy.12-codex-sessions-off | b8700085e8333f7a7bc6423283f88cbfef32605d | 1 | 2026-10-10T12:48:05+03:00 | на решение владельца |
| claude/dcfg-demsy.13-backups-class | ea7d24dca6e773fe9351752651abd9d89f9d1b7f | 2 | 2026-10-10T13:29:41+03:00 | на решение владельца |
| claude/dcfg-demsy.14-dormant-dry | 2e6eed91497b5a33025475965698b2f4f784aff6 | 8 | 2026-10-10T13:56:10+03:00 | на решение владельца |
| claude/dcfg-demsy.16-selfcheck-tsv | 09ed8e864e529ea9f1eec4fce597f742345fe75b | 10 | 2026-10-10T15:04:41+03:00 | на решение владельца |
| claude/dcfg-demsy.17-backups-switch | d9b9cc588303ca13d5ef5b92d876c05810a7b925 | 3 | 2026-10-10T13:31:31+03:00 | на решение владельца |
| claude/dcfg-demsy.18-docker-rule | 58846f2ef19d810287d0b63ca6996a1600f3481f | 4 | 2026-10-10T13:33:32+03:00 | на решение владельца |
| claude/dcfg-demsy.19-keep-archive | c5016652ba6c56ddeb230f63f2eb8d5d59296200 | 5 | 2026-10-10T13:38:40+03:00 | на решение владельца |
| claude/dcfg-demsy.20-kept-before-delete | a6d214c47bc473446e2bbb89d6eb87076c366f17 | 6 | 2026-10-10T13:45:13+03:00 | на решение владельца |
| claude/dcfg-demsy.21-backups-before | 8ca4c8db25d75cadb4fc6856a3f58314bfdd73a8 | 7 | 2026-10-10T13:54:45+03:00 | на решение владельца |
| claude/dcfg-demsy.22-merge-main | 2e6eed91497b5a33025475965698b2f4f784aff6 | 8 | 2026-10-10T13:56:10+03:00 | на решение владельца |
| claude/dcfg-demsy.23.3-mirror-skip | f63c593d8d6f736ffda8263900fbd9428b6a48be | 1 | 2026-10-22T11:10:22+03:00 | на решение владельца |
| claude/dcfg-demsy.9-offload | 25b23f765577af5a7b893c438fed0f9a15a4aa79 | 1 | 2026-10-09T22:08:34+03:00 | на решение владельца |
| claude/dcfg-dt7rk-gh-errors | 1b7b6b841a14f68bcc3f0ff12ff5aa303a85565f | 1 | 2026-10-06T22:51:40+03:00 | на решение владельца |
| claude/dcfg-e3kyr | 158fe1c134661d69d1c4913edf5805e7337f7e97 | 1 | 2026-10-09T18:56:07+03:00 | на решение владельца |
| claude/dcfg-f0s2v-go-fallback | f9a7481a0c725974618d97e1879950d2fdf38b77 | 1 | 2026-10-17T16:12:52+03:00 | на решение владельца |
| claude/dcfg-fl9er.4-tmux-send-help | ab170788cdf796e61653f3fbe74c22afacb7ac03 | 1 | 2026-10-09T17:19:45+03:00 | на решение владельца |
| claude/dcfg-fl9er.5.1-help | 24dc957f01e82ce2eb6d589ec3c624556674a74c | 1 | 2026-10-09T17:50:29+03:00 | на решение владельца |
| claude/dcfg-fl9er.5.2-help | 2b713697bf57c9b28dd834ab4a27762c1c0a0424 | 1 | 2026-10-09T17:55:57+03:00 | на решение владельца |
| claude/dcfg-fl9er.5.3-help | 552238880be3a6fad8d0d526a705c3abddcad03d | 1 | 2026-10-09T18:10:08+03:00 | на решение владельца |
| claude/dcfg-fl9er.5.4-help | fe5f3d6dd20fa1a5db166e1f11816ec2361bc4fb | 1 | 2026-10-09T17:46:23+03:00 | на решение владельца |
| claude/dcfg-g1ubc-goal-guard | 5ef852fedc3c3008a407b4b74842342067ec5446 | 2 | 2026-10-05T18:16:23+03:00 | на решение владельца |
| claude/dcfg-hd5at.1-config-ladder | 711d8e7bb1bfe7009d159ae1d9bb7763505856b7 | 1 | 2026-10-10T14:31:15+03:00 | на решение владельца |
| claude/dcfg-hd5at.2-recursion-effort | cecd112c5d1ca7e45324bb74986df2d1b92b44e0 | 2 | 2026-10-10T14:56:27+03:00 | на решение владельца |
| claude/dcfg-hd5at.4-doc | 258058121cce251fd95fda51fa26dd0d1a6bc8d6 | 1 | 2026-10-10T14:17:25+03:00 | на решение владельца |
| claude/dcfg-hd5at.5-go-run | e4a78189289dbcf7015bd3a477049906c3c745cc | 1 | 2026-10-10T15:13:13+03:00 | на решение владельца |
| claude/dcfg-hd5at.6-merge-main | 02f866cc74bea48c9bb7d06298cda796c6b714ae | 3 | 2026-10-10T15:24:05+03:00 | на решение владельца |
| claude/dcfg-hd5at.8-tools-index | 0a8f716c78d13b8d0e2acbe5b48c75f7de674dd7 | 1 | 2026-10-10T15:32:17+03:00 | на решение владельца |
| claude/dcfg-hd5at.9-failure-per-atom | fb74793b0d288009a69f129b21c7837dbb0b6f9c | 2 | 2026-10-10T16:12:09+03:00 | на решение владельца |
| claude/dcfg-klq75-goal-gate | d2b75ba3842d05d7c8f87e6c9d6ffffddf414793 | 1 | 2026-10-27T16:05:06+03:00 | на решение владельца |
| claude/dcfg-l9a29-journal | 7e06f7df8f422578b331c2768afebb2e53250977 | 1 | 2026-10-06T23:01:18+03:00 | на решение владельца |
| claude/dcfg-m2lzu | 2a3a37b3a5a7ced398259eca3fdc1357a91d4a1c | 1 | 2026-10-09T18:40:40+03:00 | на решение владельца |
| claude/dcfg-q2o1e-projects-gate | f4e251c37f906873e250cc54924ca52d64517299 | 2 | 2026-10-08T17:31:22+03:00 | на решение владельца |
| claude/dcfg-rd1em-gate | a0f82ecbba1bff62afcb55e7695897258617286d | 1 | 2026-10-18T18:14:51+03:00 | на решение владельца |
| claude/dcfg-rd1em-pre | bd821409efb8d3c86d115ab042186e0178e4ee62 | 1 | 2026-10-18T18:14:52+03:00 | на решение владельца |
| claude/dcfg-rtbvl-realpath | 112900ca59634c6cb66922613ac51331a11711f2 | 2 | 2026-10-10T14:01:24+03:00 | на решение владельца |
| claude/dcfg-sw0b3.1-one-task | 37c28276629719e3729b816a760b2911645eeab8 | 1 | 2026-10-09T16:38:04+03:00 | на решение владельца |
| claude/dcfg-sw0b3.3-jscpd | 3214f48fc29aeba25c39848a3fdb14d0702b908a | 1 | 2026-10-09T16:38:10+03:00 | на решение владельца |
| claude/dcfg-ta2r0 | 00b3400ee287caa201ab74bf18022bdb0582ea7e | 1 | 2026-10-09T18:20:29+03:00 | на решение владельца |
| claude/dcfg-u13ui-ci-wait | 631c56e5dfb8ad9af269e1d6e42d8e1f0ecf0b74 | 1 | 2026-10-04T21:14:15+03:00 | на решение владельца |
| claude/dcfg-vt31j-builtin-edit | ba4f61d1fd001fd7cf2d4196c63d61388840167e | 1 | 2026-10-16T14:21:18+03:00 | на решение владельца |
| claude/dcfg-vzy6r | a2a6ad5a5a5fb856ba63c01cfc591b642fa0743d | 1 | 2026-10-09T16:47:40+03:00 | на решение владельца |
| claude/dcfg-wowp4.3-safe-delete-link | da050ea2a72334d8e826b6c5a1e2bd56dd12846a | 1 | 2026-10-09T14:46:45+03:00 | на решение владельца |
| claude/dcfg-yb2ys-channel-sdk | d31acffbcd4fadcf2e5dc95e635c6d33cd242d99 | 2 | 2026-10-19T19:51:30+03:00 | на решение владельца |
| claude/dcfg-yozh1-10-ship-warn-only | 82e410b28a26c498c869ac0cfe1f67fe3145fa93 | 1 | 2026-10-02T18:57:40+03:00 | на решение владельца |
| claude/dcfg-yozh1-1b-hooks | 12749a19d0af11018f9e7cebb6a1022f08772f92 | 1 | 2026-10-02T14:30:17+03:00 | на решение владельца |
| claude/goal-check-ac-1909 | a8c1c28405837d3296497fbebcfd8fb11ba5f916 | 2 | 2026-12-07T18:00:47+03:00 | на решение владельца |
| claude/wip-20261202-audit | 8d2fbd254abd84746061e78fb86b441410f369fd | 1 | 2026-12-02T19:02:50+03:00 | на решение владельца |
| claude/wip-snapshot-2026-11-28b | e8c98fd6362c3dc22477564891b61dce703bc70a | 1 | 2026-11-28T21:37:44+03:00 | на решение владельца |
| claude/wip-snapshot-2026-11-30 | a4a10f1843194e82bdbda83802fb6802267efa48 | 1 | 2026-11-30T11:22:31+03:00 | на решение владельца |
| claude/wip-snapshot-2026-11-30b | 9908493208fb438f18529031c5282ea171a62201 | 1 | 2026-11-30T11:30:09+03:00 | на решение владельца |
| claude/wip-snapshot-2026-11-30c | 6b27645280167e77cb4e5ad30aa2c02b44e09057 | 1 | 2026-11-30T11:52:10+03:00 | на решение владельца |
| claude/wip-snapshot-2026-11-30d | c3a23d0520e5882dfbb50dc2df442a1d1824cb7e | 1 | 2026-11-30T14:36:31+03:00 | на решение владельца |
| claude/wip-snapshot-20261202 | 26df53baa3d8aca13fd49b5f34c9931ba3586b85 | 1 | 2026-12-02T19:58:35+03:00 | на решение владельца |
| claude/wip-snapshot-20261202b | 2c099e8f2b8fd5600a7e96ca5bf556e8d2022738 | 1 | 2026-12-02T21:32:09+03:00 | на решение владельца |
| claude/wip-snapshot-20261202c | 296f1f9378ecf33f55645ce137426f09b712dabf | 1 | 2026-12-02T21:47:00+03:00 | на решение владельца |
| claude/wip-snapshot-20261207 | f64e421700cad9223bbdb720f3df94aebd4d4147 | 1 | 2026-12-07T15:49:44+03:00 | на решение владельца |
| claude/wip-snapshot-20261208T062851Z-3020789 | 9e495dcda5af8bbf356c64d5fae5dd2cd089405a | 1 | 2026-12-08T09:29:02+03:00 | на решение владельца |
| claude/wip-snapshot-20261208T062851Z-3020789-11962 | afc302c34dbc5bc8ff05a08b2acd75b18d8a3910 | 2 | 2026-12-08T09:29:09+03:00 | на решение владельца |
| claude/wip-snapshot-20261208T062851Z-3020789-11962-25875 | afc302c34dbc5bc8ff05a08b2acd75b18d8a3910 | 2 | 2026-12-08T09:29:09+03:00 | на решение владельца |
| claude/wip-snapshot-20261208T062943Z-3027473 | 6c06d6f007abcfad0ec35dc1e209a6bb1eb17e44 | 3 | 2026-12-08T09:29:54+03:00 | на решение владельца |
| claude/wip-snapshot-20261208T072001Z-3301680-1647 | 7fc8a3941b68c818ed8bd286d2290f24dd9af8fa | 1 | 2026-12-08T10:20:42+03:00 | на решение владельца |
| claude/wip-snapshot-20261208T072555Z-3332365 | 7bde282e2e639d8bdd12c3590814ef413ed9e73f | 2 | 2026-12-08T10:26:11+03:00 | на решение владельца |
| claude/wip-snapshot-tools-20261130 | 06ef80afac53681343ebe1ee95defb6a9fbc8094 | 1 | 2026-11-30T17:33:16+03:00 | на решение владельца |
| claude/wip-snapshot-tools-20261130b | def7a927823899ae50f0ab54be95aad86c02fed0 | 1 | 2026-11-30T19:02:28+03:00 | на решение владельца |
| claude/wip-snapshot-tools-20261130d | f8cda6ba4c25d2431e174b0f47b0b4c3e2c5e53e | 1 | 2026-11-30T20:19:21+03:00 | на решение владельца |
| codex/70e9-delivery-proof | 6153d66d015d524787b855ab0d6dc4050c9ad28e | 1 | 2026-09-23T20:30:23+03:00 | на решение владельца |
| codex/766f-required-calls | 672d47f56e0ea4f8d6cef608a7e3ee0924b29319 | 1 | 2026-09-18T19:17:41+03:00 | на решение владельца |
| codex/90.018-mcp-codex-role | 4d6889181df502bf350178c51abf1beac176953d | 2 | 2026-12-22T12:33:06+03:00 | на решение владельца |
| codex/90.018-mcp-codex-role-v2 | f42031684882bbae65c343c2143b5297e0f03810 | 1 | 2026-12-22T14:31:41+03:00 | на решение владельца |
| codex/90.021-todo-recovery | e8b83034ae8fa6f344e6d15324de935ab8e495e6 | 1 | 2026-12-22T14:52:17+03:00 | на решение владельца |
| codex/a30b-code-channel | 70225d3882cc07565b02504e9b9c2c20e8c10a04 | 40 | 2026-10-01T11:53:40+03:00 | на решение владельца |
| codex/artifacts-s8-20261221 | 6f8e099d0f2f5efb2b0cc9e3b180a7ef7d21e2fa | 6 | 2026-12-21T22:12:38+03:00 | на решение владельца |
| codex/atom-lock-28.11 | 0d5caf85d1fd06502f8610e95e3f029e8af2a66c | 1 | 2026-11-28T22:15:45+03:00 | на решение владельца |
| codex/ba-sanatory-audit-20261128 | d05d56f69a4e33e397475303fc74bc6f9d8e2e98 | 1 | 2026-11-28T13:03:27+03:00 | на решение владельца |
| codex/ba-sanatory-audit-final | ac9d294f5d6e1f0671482a9158035d24da7ae657 | 1 | 2026-11-28T13:10:10+03:00 | на решение владельца |
| codex/ba-sanatory-ba4 | 4b47447b06b80f08c24d02dbe7bda9d70a6a4d5e | 1 | 2026-11-28T17:09:31+03:00 | на решение владельца |
| codex/ba-sanatory-lastmsg | 4ba56d93f02c40dd1c295c483da3c85c7872638f | 1 | 2026-11-28T16:53:25+03:00 | на решение владельца |
| codex/ba-sanatory-wrappers | dc95a5d8d6b6a355a386618eab1708b60e5a11b8 | 2 | 2026-11-28T13:06:15+03:00 | на решение владельца |
| codex/ba4-final | 3212eac97adec007c7ed594349a4e0f057645759 | 1 | 2026-11-28T17:25:02+03:00 | на решение владельца |
| codex/backup-stats-slot-fix | a6c6c83d4fc3d2543ae073d867606d6a6de81ec6 | 1 | 2026-11-21T23:12:42+03:00 | на решение владельца |
| codex/commit-msg-agent-tag | d51d7d27af312b241c5e7a025f1b1b6151dc8f49 | 4 | 2026-11-24T11:20:21+03:00 | на решение владельца |
| codex/dcfg-1ci20.1-fallback-switch | 15d1216a66af3066e5eb55842a528665751338b6 | 1 | 2026-10-08T18:00:42+03:00 | на решение владельца |
| codex/dcfg-4ecoz-guard-reminders | 8135cff20a0798c6d13605b19f5f0eb958fe74b7 | 1 | 2026-10-08T17:11:49+03:00 | на решение владельца |
| codex/dcfg-8fiao-alert | 0717f6e1c64938145e226a2b5d48347e25af0393 | 1 | 2026-10-07T12:02:48+03:00 | на решение владельца |
| codex/dcfg-9jp05-image-stream | dc2158e7cb74904bfc5b2f73cfc26832ef25c66e | 1 | 2026-10-07T10:26:44+03:00 | на решение владельца |
| codex/dcfg-9jp05-u3 | 561fa21228732fdadbada273bb5f4c1a0ca7d020 | 1 | 2026-10-07T10:44:53+03:00 | на решение владельца |
| codex/dcfg-ccil-rotation | e2d055109236b9e504629c33f7bfa44718c6148f | 1 | 2026-11-20T17:03:36+03:00 | на решение владельца |
| codex/dcfg-fzuj9-teamorouter | 6724fc653915359ba4e6e1d4cad65a66eda15ee4 | 2 | 2026-12-07T18:01:07+03:00 | на решение владельца |
| codex/dcfg-lfief-volumes | 51fbf82992656be1929a2379226507ae4d22edde | 1 | 2026-10-07T12:16:26+03:00 | на решение владельца |
| codex/dcfg-m6vui-recovery | 3470c87c73ca4847ea351f649754cfad60d52793 | 1 | 2026-10-06T15:13:26+03:00 | на решение владельца |
| codex/dcfg-p84uh-tools | 20e8560d411a9ca19c3200bc57f5475ab87a7018 | 1 | 2026-10-08T14:03:56+03:00 | на решение владельца |
| codex/dcfg-pxy4e-task-delivery | b68848cbaf4f97476aeb9d35b4760b31bebe1edc | 2 | 2026-10-06T14:39:59+03:00 | на решение владельца |
| codex/dcfg-pxy4e.1-native-events | 549dc28f29c3077f3be473f0f7271692d0225e78 | 1 | 2026-10-06T14:18:53+03:00 | на решение владельца |
| codex/dcfg-qjj5x.1-s3-docker | f52444950121bd35706307d31c7a0baedf464354 | 9 | 2026-10-06T21:50:06+03:00 | на решение владельца |
| codex/dcfg-spfss-cleanup | 0032eac24b3613eba64a7c015e240b91844814f0 | 1 | 2026-10-06T18:23:41+03:00 | на решение владельца |
| codex/dcfg-ukpzt-telegram | a1b569b593ccea6d50c560964da93dcf608abfad | 1 | 2026-10-07T11:47:34+03:00 | на решение владельца |
| codex/dcfg-xs248-watch-evidence | 1b50315f0d3edc14686fcbb106b6e5c67a13d1db | 1 | 2026-10-08T14:11:14+03:00 | на решение владельца |
| codex/dcfg-zc2wc-free-wrapper | 7d8703489352419f12bd182cb8174b3c45cefce9 | 1 | 2026-10-08T14:09:59+03:00 | на решение владельца |
| codex/deleg-harness-20261223 | 25d9f6ec441f9407e180a8b19bfc6bf557b81954 | 5 | 2026-12-23T15:54:51+03:00 | на решение владельца |
| codex/disk-rotate-declared | 42ded1d5929769463b095f5792607b8e6e2a0887 | 2 | 2026-11-21T20:19:11+03:00 | на решение владельца |
| codex/eb49-registry-yaml | bf7f6ea7585945beea6d24ed2002dc8685c2f4f9 | 4 | 2026-09-19T12:14:55+03:00 | на решение владельца |
| codex/f9cd-code-channel-audit | 311fbea880df1a845b645ff7e837c0624ebcf8b4 | 10 | 2026-09-23T18:04:53+03:00 | на решение владельца |
| codex/final-hooks | ac2b95f684e9ea0a8d62e1fb6833dd400bc75f0a | 1 | 2026-11-22T20:53:19+03:00 | на решение владельца |
| codex/harness-audit-28.11 | ccea12d235242b70e7d32a3dcdeff6e931ba748c | 1 | 2026-11-28T21:18:39+03:00 | на решение владельца |
| codex/incidents-2211-delivery | 9be5a28a008bdbd532af76939fc4eca331c1e345 | 17 | 2026-11-24T10:30:45+03:00 | на решение владельца |
| codex/launcher-fixes-29.11 | eff64b959972495d07a2e315c81d25547a40b236 | 1 | 2026-11-29T15:23:09+03:00 | на решение владельца |
| codex/no-lastmsg | b40c127c773ac1a4d4f262667be9f43f6d9ac587 | 1 | 2026-11-28T17:24:25+03:00 | на решение владельца |
| codex/observe-pm2-fallback | 9e653cd15c982aad5ead81d67fcc96d158926a7b | 1 | 2026-11-29T18:56:10+03:00 | на решение владельца |
| codex/pi-contract-path | 4042406464eb1e98982afa2a4a532400889e2b34 | 1 | 2026-12-10T13:21:15+03:00 | на решение владельца |
| codex/session-janitor | 36dd849a7d8456c67ec18415526431aa8a9d3c16 | 1 | 2026-11-21T23:50:35+03:00 | на решение владельца |
| codex/shared-hooks-guard | 5525a6f12a2d829c2736809c848ee39536eb0b9f | 20 | 2026-11-24T21:56:05+03:00 | на решение владельца |
| codex/sweeper-snapshot | 3e2c9fe1d95f52591f9ba4139621cc87b4e1f3e2 | 1 | 2026-12-14T10:54:36+03:00 | на решение владельца |
| codex/tools-51o-opencode-profile | ac81569632d78d63cf65e218643ecaa8a989804b | 3 | 2026-12-07T18:01:00+03:00 | на решение владельца |
| codex/tools-70m-worktree-flock | ebb75479f58778c7ade5262abaed341e37dd2fab | 1 | 2026-10-12T14:18:11+03:00 | на решение владельца |
| codex/tools-b3c-archive-ownership | ae1b71d6015b67a184b272dc6c0d0c5fc717f551 | 1 | 2026-11-20T22:43:04+03:00 | на решение владельца |
| codex/tools-credential-acceptance-clean | a2f89c53a48d3556166b9382b47deb6bbe6fb991 | 2 | 2026-09-13T15:25:02+03:00 | на решение владельца |
| codex/tools-fjs-code-channel | d2bf92e55d58d91c561087fad306bb6bffb3b3a7 | 1 | 2026-10-12T11:30:13+03:00 | на решение владельца |
| codex/tools-jsk-code-channel-scope | 2c382105fdf2d216e3f6c803fba5c82a0139deac | 1 | 2026-10-12T09:32:52+03:00 | на решение владельца |
| codex/w10-artifacts | c329a7985a70e951c79c1feeaeb58d6fa3bd6184 | 1 | 2026-12-13T14:45:32+03:00 | на решение владельца |
| codex/wip-b11-unauthorized | 5dea58320583422594c5e47c37ebd81d4fb14e45 | 2 | 2026-12-14T22:11:06+03:00 | на решение владельца |
| codex/wip-kint-20261206b | 686236064f51abe915d097dec304669f30d34ee8 | 1 | 2026-12-06T19:26:26+03:00 | на решение владельца |
| codex/wip-kint-20261206c | 801bdb508b86c5ff3f72fac914633ac8af523451 | 1 | 2026-12-06T20:08:58+03:00 | на решение владельца |
| codex/wip-kint-20261206d | 589b60c1a9a3d80ff77b21bb88b49cc7bee6d33b | 1 | 2026-12-06T21:04:26+03:00 | на решение владельца |
| codex/wip-skill-add-20261206 | 9f56681b86e1c6334d4d55e8c0a62d669e5072c4 | 1 | 2026-12-06T20:46:16+03:00 | на решение владельца |
| codex/wip-snapshot-20261124 | 34b3c6769d9845ac33ab3f20236faea3241c824f | 18 | 2026-11-24T11:14:12+03:00 | на решение владельца |
| codex/wip-snapshot-20261129 | 9ce79501488ab657da9a9a0badf522d3221104a7 | 2 | 2026-11-29T15:28:34+03:00 | на решение владельца |
| codex/wip-snapshot-20261206 | d911e065eea49033059430f294ab16edf9adc5f1 | 1 | 2026-12-06T18:37:46+03:00 | на решение владельца |
| codex/wip-snapshot-20261206b | e94eb98b9ae7c2721a8084677dc26e45caa647b2 | 1 | 2026-12-06T23:26:04+03:00 | на решение владельца |
| codex/wip-snapshot-20261210c | 6feb184bd340f6fca0293736b234f8b8fa208d5d | 1 | 2026-12-10T13:37:16+03:00 | на решение владельца |
| codex/wip-snapshot-20261211 | 9aac763e29c52909f3167aa7691a731998378472 | 2 | 2026-12-11T11:43:32+03:00 | на решение владельца |
| codex/wip-snapshot-20261211b | ba84d4248759fc582882cc14dc19f66d6775c600 | 1 | 2026-12-11T12:22:34+03:00 | на решение владельца |
| codex/wip-snapshot-20261211c | bb1bfcb7734a3fe4f1b94fc46e7128d2c62f7fec | 1 | 2026-12-11T12:24:13+03:00 | на решение владельца |
| codex/wip-snapshot-20261225 | 4aafe614c9476f0007dcb50d241aa2be0b2cd608 | 71 | 2026-12-27T15:08:13+03:00 | на решение владельца |
| codex/wip-verif-20261206 | d651027f431bb7e1700de98b92c72e3de0caabce | 1 | 2026-12-06T21:06:07+03:00 | на решение владельца |
| codex/y2b-weekly-check | 6b514e0a6699460d3a58217f563f51af6481ac46 | 1 | 2026-11-22T20:25:15+03:00 | на решение владельца |
| codex/yc-cost-savings-20261121 | 51fe5a18481e2ad0b9f8035f0bab2d122590b49c | 1 | 2026-11-21T21:16:03+03:00 | на решение владельца |
| codex/yc-savings-Y123 | 38138367374a279f4e06567161751016a64ef650 | 10 | 2026-11-22T22:29:07+03:00 | на решение владельца |
| feat/ags-search-watch | 3401c69a73ba4d53672e82a17088355c9ff572a0 | 3 | 2026-09-24T19:13:53+03:00 | на решение владельца |
| fix/claude/github-clean-green | 7458d39cdece107842ebd90e0b10a63b2af495e4 | 1 | 2026-12-07T15:59:15+03:00 | на решение владельца |
| fix/claude/phase3-unblock | 86a379a671429ab919f45966c68a2adaa4bf0343 | 1 | 2026-12-07T17:08:08+03:00 | на решение владельца |
| fix/code-channel-mktemp | 69f76e2051f17e020b616fd42cfffa12455df4b0 | 2 | 2026-09-25T10:29:29+03:00 | на решение владельца |
| fix/codex/dcfg-0xqo1-secure-sync | 740011898a5731057b2ae54b518c1911b2233aef | 34 | 2026-12-25T10:53:51+03:00 | на решение владельца |
| fix/codex/deps-perf | 9705d272b4951077a60495b47f7dc7f9fe6ad939 | 1 | 2026-12-07T18:00:39+03:00 | на решение владельца |
| fix/disk-rotate-local | be3e3f85a4025969368f32715db58891311b47f0 | 3 | 2026-09-25T10:34:05+03:00 | на решение владельца |
| fix/loop-guard-tg-code | ed22a8aa5f6bdb551f1b118017d473b7be2fc414 | 1 | 2026-09-25T10:12:00+03:00 | на решение владельца |
| fix/tui43-tg-notify | fe316be4c35d7315e3cdb6db352a1ed161aef95a | 6 | 2026-09-24T18:43:53+03:00 | на решение владельца |
| opencode/audit-anomalies-20261201 | fe169910042c94673419e92e2f04b522cbeeddf3 | 1 | 2026-12-01T14:25:55+03:00 | на решение владельца |
| opencode/tools-cg-fix | cb049625e7f525298825ba767ad60520d77b021f | 1 | 2026-11-12T21:59:08+03:00 | на решение владельца |
| opencode/tools-close-gate | f569829621b991ada50808e76481b336584faa85 | 1 | 2026-11-12T21:55:07+03:00 | на решение владельца |
| opencode/tools-mcp-update | 5b62291029e72f0525fffe834df06b60a47b4b74 | 1 | 2026-11-12T21:28:11+03:00 | на решение владельца |
| opencode/wip-snapshot-20261204 | 39b71c13bf6e95bd5d19c04ae90d6713153f974e | 2 | 2026-12-04T13:25:04+03:00 | на решение владельца |
| opencode/wip-snapshot-20261207b | 73fd46693f8c8520cf64c8683f7a5916787fa67c | 1 | 2026-12-07T17:38:37+03:00 | на решение владельца |
| opencode/wip-snapshot-20261207c | 8a88de967457e78563848e29179c85fc2559fa5d | 2 | 2026-12-07T18:00:32+03:00 | на решение владельца |
| opencode/wip-snapshot-tools-2026-11-24 | 1a081fe8d54736585cc785757c86dbe91330ece7 | 20 | 2026-11-24T13:29:23+03:00 | на решение владельца |

## Исходные снимки Git

### git worktree list --porcelain

```text
worktree /root/workspaces/tools
HEAD 4aafe614c9476f0007dcb50d241aa2be0b2cd608
branch refs/heads/codex/wip-snapshot-20261225

worktree /root/workspaces/projects/.agent-work/tools-5c13-transcribe
HEAD f64e421700cad9223bbdb720f3df94aebd4d4147
branch refs/heads/claude/wip-snapshot-20261207

worktree /root/workspaces/tools/.worktrees/claude/probe-1909
HEAD 6934821b2211a7e06da835270c5711c92e5d75f2
detached
```

### git for-each-ref refs/heads

Формат: %(refname) %(objectname) %(worktreepath).

```text
refs/heads/054-server-attestation 9e612254da6c4f7146f93380711fa3d996ccf687 
refs/heads/055-analytics ae319eae88541209a9006a249a21e221c1a65fd4 
refs/heads/055-disk-retention-backup-gate d2cb8b47de4ef02fd0fb2dc6dbad46abb6fb4220 
refs/heads/055-peripheral da1ad3e2b3dc920b3a60477da1ebd2b43386c10a 
refs/heads/055-selfcheck d4045516dd106d283134757c114f9aa70d7d477c 
refs/heads/059-transcribe 0a8d256452cef292b2004ced037d4025bb63c957 
refs/heads/059-transcribe-test 6d255cb3c37480671aa9951ceea2df2972b9215c 
refs/heads/085-code-memory 7be9be027ddf801b84e5f03dd44c5012d8e2b726 
refs/heads/086-mcp-user-scope e7eac02767308a0db08dd6eaf047f0459f30fc81 
refs/heads/chore/claude/wip-cs-a2b 411b6ce0bf72c1c9e55eade66826babd571edb2c 
refs/heads/chore/claude/wip-npm-cert 828ace7ceec5b6bddfd60b8fd2136c4a8dcf8904 
refs/heads/chore/claude/wip-npm-cert-2 51f7df568a1be7bbfee8748b06d757254b04eb68 
refs/heads/chore/claude/wip-snapshot-20261207 c6ad102ac28c1789059e774884ee3fb53cfaff63 
refs/heads/chore/claude/wip-snapshot-chasers 52711636bb2025584576a93d69636ccad5845d02 
refs/heads/chore/codex/wip-snapshot-20261128 aaa686fec6825f3af4e7eacddd9a57bd6016950a 
refs/heads/chore/opencode/audit-docs-metric 4c8811d7d0aed6675e61efa6e0b164640ec50da0 
refs/heads/chore/opencode/mcp-check 5330d91e296540eb3b0a3a9495f3a9272741b9c4 
refs/heads/chore/opencode/wip-snapshot-20261206 d9cfc63a2f841f860c9a75d2e3f6e2813282883b 
refs/heads/chore/opencode/wip-snapshot-20261214 d7a0f1ab86afb3bbc4d5dc7cf1086adfcbd0ee41 
refs/heads/chore/opencode/wip-snapshot-todogate-20261214 9b1bc089e49f89e8bbd9ff8255b687d93645ae6e 
refs/heads/chore/remove-bitrix-sdk-updater 588ada642242935612adc73f75d83c64ef4c7cbd 
refs/heads/chore/snapshot-a1-20261207 00f32451e7a65e7fb30cceb4cba618767664b722 
refs/heads/claude/2bo2d-git-hooks 8ae8e2e807daef9ae8017404b2d870ec5e8351b8 
refs/heads/claude/535c-code-channel-audit f57119c9f090eea4e7dfee4c7fd4cc817b86bdd2 
refs/heads/claude/code-archive-owners d659a799d1abf1b0d0d1a799e1c70cd57e2ea938 
refs/heads/claude/context7-mcp-2411 acbe860acefc982261ec8bc12806edef78b50356 
refs/heads/claude/dcfg-1ci20.11-beget-api c2bc64530bfcf7bbc635c2a72d46641f57eeb3bc 
refs/heads/claude/dcfg-1ci20.13-forms-backup a6bb1dadeb84d8eaaf9fed84f0fc9689ab818fc6 
refs/heads/claude/dcfg-1ci20.16-npm-env 34efbdc113d13b2c5af89d7193bcde36e7927d8b 
refs/heads/claude/dcfg-1ci20.17-pm2-forms-backup da84cd3a4f98b679837c4bd8dca2432b98fecc16 
refs/heads/claude/dcfg-1ci20.21-pm2-observe 12b2c7c08c7e86f5a914853846ff179d3cc7f4ea 
refs/heads/claude/dcfg-1ci20.22-le-meta f9f51b5267731743e3f0ef7189ae5b4e6bcef248 
refs/heads/claude/dcfg-1ci20.22-v2-le-meta be98db1c055d82a6627edb3b3ef23e78f6aac4d8 
refs/heads/claude/dcfg-1ci20.3-dns-switch 057e3cae061880a70e8bee700457f7cb322ca740 
refs/heads/claude/dcfg-1ci20.32-prod-guard 2766715bf0b29bcbb53e07f145793fdafc0e7623 
refs/heads/claude/dcfg-43n91-11-local-event 9f5d4a958478357d61b8c35b7e5d08420cb6a7fd 
refs/heads/claude/dcfg-4j1mb.1-m1 f4168b8b42e995345429d09937b381b2ba84ecf3 
refs/heads/claude/dcfg-4j1mb.1-m2 87880551895a2c399f4d58eb3dd4b2459a51a3e0 
refs/heads/claude/dcfg-4rqr4 c486417b9e0317abc12f96f1474804afb38d295d 
refs/heads/claude/dcfg-4ua5b-opencode-go 6f2193433fda396a6f20eb51053407ee224df262 
refs/heads/claude/dcfg-6namg c53d0955aafd15b4ab46cd990ef95e5471d26fd5 
refs/heads/claude/dcfg-86nzi-live-active 684e3d36ccdb73cc6ec5d0b951dd90739a7e46f3 
refs/heads/claude/dcfg-8kev5.4-check-gate e33b37ae6562a589bf4f4bac3e9f9f642c8ad27f 
refs/heads/claude/dcfg-8kev5.5-close efcec558cd0848bcd4ef7322a4a9bf97942ed922 
refs/heads/claude/dcfg-8yqv4.12 b269e9bb87fff0d8f29fefbbcabc1113bd2dcb25 
refs/heads/claude/dcfg-8yqv4.21-merge-not-squash 39c758134ba99a6b51f871c8cb7f33e9cf50c82a 
refs/heads/claude/dcfg-9jdfv-git-auto c4a07103948c063ba54ac5abf1b21d8791c0ce0f 
refs/heads/claude/dcfg-9jdfv-git-ci-enable 183c74bb606cd98efe36e3ef39dfbe05a3357da6 
refs/heads/claude/dcfg-9jdfv-pm2-loop b028ece2a4b7b7725343425d18f14e0e98456608 
refs/heads/claude/dcfg-9jdfv-ship-rebase-fix 9779d0b20290638924a4338f9d82b0ef16045bad 
refs/heads/claude/dcfg-9jdfv-ship2 724f248804bea3a1991a8ad02f983a3fc530b67a 
refs/heads/claude/dcfg-9jdfv-tools-handover 7b683e1ae79f14cb7d2238ca9dce4a9b0f68b5ed 
refs/heads/claude/dcfg-b52sn-ci-tests 261b1e2b0d022d78334317809767e7c3caba5ceb 
refs/heads/claude/dcfg-bqocd-self-call 5f15771df7aa561f996ead75f2b4f020ecaade7f 
refs/heads/claude/dcfg-demsy.10-codex-classes 8ba3f64ade6f2184bdf83377232867cadc93e2c0 
refs/heads/claude/dcfg-demsy.12-codex-sessions-off b8700085e8333f7a7bc6423283f88cbfef32605d 
refs/heads/claude/dcfg-demsy.13-backups-class ea7d24dca6e773fe9351752651abd9d89f9d1b7f 
refs/heads/claude/dcfg-demsy.14-dormant-dry 2e6eed91497b5a33025475965698b2f4f784aff6 
refs/heads/claude/dcfg-demsy.16-selfcheck-tsv 09ed8e864e529ea9f1eec4fce597f742345fe75b 
refs/heads/claude/dcfg-demsy.17-backups-switch d9b9cc588303ca13d5ef5b92d876c05810a7b925 
refs/heads/claude/dcfg-demsy.18-docker-rule 58846f2ef19d810287d0b63ca6996a1600f3481f 
refs/heads/claude/dcfg-demsy.19-keep-archive c5016652ba6c56ddeb230f63f2eb8d5d59296200 
refs/heads/claude/dcfg-demsy.20-kept-before-delete a6d214c47bc473446e2bbb89d6eb87076c366f17 
refs/heads/claude/dcfg-demsy.21-backups-before 8ca4c8db25d75cadb4fc6856a3f58314bfdd73a8 
refs/heads/claude/dcfg-demsy.22-merge-main 2e6eed91497b5a33025475965698b2f4f784aff6 
refs/heads/claude/dcfg-demsy.23.3-mirror-skip f63c593d8d6f736ffda8263900fbd9428b6a48be 
refs/heads/claude/dcfg-demsy.9-offload 25b23f765577af5a7b893c438fed0f9a15a4aa79 
refs/heads/claude/dcfg-dt7rk-gh-errors 1b7b6b841a14f68bcc3f0ff12ff5aa303a85565f 
refs/heads/claude/dcfg-e3kyr 158fe1c134661d69d1c4913edf5805e7337f7e97 
refs/heads/claude/dcfg-f0s2v-go-fallback f9a7481a0c725974618d97e1879950d2fdf38b77 
refs/heads/claude/dcfg-fl9er.4-tmux-send-help ab170788cdf796e61653f3fbe74c22afacb7ac03 
refs/heads/claude/dcfg-fl9er.5.1-help 24dc957f01e82ce2eb6d589ec3c624556674a74c 
refs/heads/claude/dcfg-fl9er.5.2-help 2b713697bf57c9b28dd834ab4a27762c1c0a0424 
refs/heads/claude/dcfg-fl9er.5.3-help 552238880be3a6fad8d0d526a705c3abddcad03d 
refs/heads/claude/dcfg-fl9er.5.4-help fe5f3d6dd20fa1a5db166e1f11816ec2361bc4fb 
refs/heads/claude/dcfg-g1ubc-goal-guard 5ef852fedc3c3008a407b4b74842342067ec5446 
refs/heads/claude/dcfg-hd5at.1-config-ladder 711d8e7bb1bfe7009d159ae1d9bb7763505856b7 
refs/heads/claude/dcfg-hd5at.2-recursion-effort cecd112c5d1ca7e45324bb74986df2d1b92b44e0 
refs/heads/claude/dcfg-hd5at.4-doc 258058121cce251fd95fda51fa26dd0d1a6bc8d6 
refs/heads/claude/dcfg-hd5at.5-go-run e4a78189289dbcf7015bd3a477049906c3c745cc 
refs/heads/claude/dcfg-hd5at.6-merge-main 02f866cc74bea48c9bb7d06298cda796c6b714ae 
refs/heads/claude/dcfg-hd5at.8-tools-index 0a8f716c78d13b8d0e2acbe5b48c75f7de674dd7 
refs/heads/claude/dcfg-hd5at.9-failure-per-atom fb74793b0d288009a69f129b21c7837dbb0b6f9c 
refs/heads/claude/dcfg-klq75-goal-gate d2b75ba3842d05d7c8f87e6c9d6ffffddf414793 
refs/heads/claude/dcfg-l9a29-journal 7e06f7df8f422578b331c2768afebb2e53250977 
refs/heads/claude/dcfg-m2lzu 2a3a37b3a5a7ced398259eca3fdc1357a91d4a1c 
refs/heads/claude/dcfg-q2o1e-projects-gate f4e251c37f906873e250cc54924ca52d64517299 
refs/heads/claude/dcfg-rd1em-gate a0f82ecbba1bff62afcb55e7695897258617286d 
refs/heads/claude/dcfg-rd1em-pre bd821409efb8d3c86d115ab042186e0178e4ee62 
refs/heads/claude/dcfg-rtbvl-realpath 112900ca59634c6cb66922613ac51331a11711f2 
refs/heads/claude/dcfg-sw0b3.1-one-task 37c28276629719e3729b816a760b2911645eeab8 
refs/heads/claude/dcfg-sw0b3.3-jscpd 3214f48fc29aeba25c39848a3fdb14d0702b908a 
refs/heads/claude/dcfg-ta2r0 00b3400ee287caa201ab74bf18022bdb0582ea7e 
refs/heads/claude/dcfg-u13ui-ci-wait 631c56e5dfb8ad9af269e1d6e42d8e1f0ecf0b74 
refs/heads/claude/dcfg-vt31j-builtin-edit ba4f61d1fd001fd7cf2d4196c63d61388840167e 
refs/heads/claude/dcfg-vzy6r a2a6ad5a5a5fb856ba63c01cfc591b642fa0743d 
refs/heads/claude/dcfg-wowp4.3-safe-delete-link da050ea2a72334d8e826b6c5a1e2bd56dd12846a 
refs/heads/claude/dcfg-yb2ys-channel-sdk d31acffbcd4fadcf2e5dc95e635c6d33cd242d99 
refs/heads/claude/dcfg-yozh1-10-ship-warn-only 82e410b28a26c498c869ac0cfe1f67fe3145fa93 
refs/heads/claude/dcfg-yozh1-1b-hooks 12749a19d0af11018f9e7cebb6a1022f08772f92 
refs/heads/claude/goal-check-ac-1909 a8c1c28405837d3296497fbebcfd8fb11ba5f916 
refs/heads/claude/wip-20261202-audit 8d2fbd254abd84746061e78fb86b441410f369fd 
refs/heads/claude/wip-snapshot-2026-11-28b e8c98fd6362c3dc22477564891b61dce703bc70a 
refs/heads/claude/wip-snapshot-2026-11-30 a4a10f1843194e82bdbda83802fb6802267efa48 
refs/heads/claude/wip-snapshot-2026-11-30b 9908493208fb438f18529031c5282ea171a62201 
refs/heads/claude/wip-snapshot-2026-11-30c 6b27645280167e77cb4e5ad30aa2c02b44e09057 
refs/heads/claude/wip-snapshot-2026-11-30d c3a23d0520e5882dfbb50dc2df442a1d1824cb7e 
refs/heads/claude/wip-snapshot-20261202 26df53baa3d8aca13fd49b5f34c9931ba3586b85 
refs/heads/claude/wip-snapshot-20261202b 2c099e8f2b8fd5600a7e96ca5bf556e8d2022738 
refs/heads/claude/wip-snapshot-20261202c 296f1f9378ecf33f55645ce137426f09b712dabf 
refs/heads/claude/wip-snapshot-20261207 f64e421700cad9223bbdb720f3df94aebd4d4147 /root/workspaces/projects/.agent-work/tools-5c13-transcribe
refs/heads/claude/wip-snapshot-20261208 2433d06945ac9ed4fce3eeb5c3ae2d3bdb5f5803 
refs/heads/claude/wip-snapshot-20261208T062851Z-3020789 9e495dcda5af8bbf356c64d5fae5dd2cd089405a 
refs/heads/claude/wip-snapshot-20261208T062851Z-3020789-11962 afc302c34dbc5bc8ff05a08b2acd75b18d8a3910 
refs/heads/claude/wip-snapshot-20261208T062851Z-3020789-11962-25875 afc302c34dbc5bc8ff05a08b2acd75b18d8a3910 
refs/heads/claude/wip-snapshot-20261208T062943Z-3027473 6c06d6f007abcfad0ec35dc1e209a6bb1eb17e44 
refs/heads/claude/wip-snapshot-20261208T072001Z-3301680-1647 7fc8a3941b68c818ed8bd286d2290f24dd9af8fa 
refs/heads/claude/wip-snapshot-20261208T072555Z-3332365 7bde282e2e639d8bdd12c3590814ef413ed9e73f 
refs/heads/claude/wip-snapshot-tools-20261130 06ef80afac53681343ebe1ee95defb6a9fbc8094 
refs/heads/claude/wip-snapshot-tools-20261130b def7a927823899ae50f0ab54be95aad86c02fed0 
refs/heads/claude/wip-snapshot-tools-20261130d f8cda6ba4c25d2431e174b0f47b0b4c3e2c5e53e 
refs/heads/codex/5c13-transcribe-default 3a1a855f01f48d68b84a64681f427212ef61c5e1 
refs/heads/codex/70e9-delivery-proof 6153d66d015d524787b855ab0d6dc4050c9ad28e 
refs/heads/codex/766f-required-calls 672d47f56e0ea4f8d6cef608a7e3ee0924b29319 
refs/heads/codex/90.018-mcp-codex-role 4d6889181df502bf350178c51abf1beac176953d 
refs/heads/codex/90.018-mcp-codex-role-v2 f42031684882bbae65c343c2143b5297e0f03810 
refs/heads/codex/90.021-todo-recovery e8b83034ae8fa6f344e6d15324de935ab8e495e6 
refs/heads/codex/a30b-code-channel 70225d3882cc07565b02504e9b9c2c20e8c10a04 
refs/heads/codex/artifacts-s8-20261221 6f8e099d0f2f5efb2b0cc9e3b180a7ef7d21e2fa 
refs/heads/codex/atom-lock-28.11 0d5caf85d1fd06502f8610e95e3f029e8af2a66c 
refs/heads/codex/ba-sanatory-audit-20261128 d05d56f69a4e33e397475303fc74bc6f9d8e2e98 
refs/heads/codex/ba-sanatory-audit-final ac9d294f5d6e1f0671482a9158035d24da7ae657 
refs/heads/codex/ba-sanatory-ba4 4b47447b06b80f08c24d02dbe7bda9d70a6a4d5e 
refs/heads/codex/ba-sanatory-lastmsg 4ba56d93f02c40dd1c295c483da3c85c7872638f 
refs/heads/codex/ba-sanatory-wrappers dc95a5d8d6b6a355a386618eab1708b60e5a11b8 
refs/heads/codex/ba4-final 3212eac97adec007c7ed594349a4e0f057645759 
refs/heads/codex/backup-stats-slot-fix a6c6c83d4fc3d2543ae073d867606d6a6de81ec6 
refs/heads/codex/commit-msg-agent-tag d51d7d27af312b241c5e7a025f1b1b6151dc8f49 
refs/heads/codex/contour-visibility e0bc03a3fece92fd5a0347c84636626db6182a0b 
refs/heads/codex/dcfg-1ci20.1-fallback-switch 15d1216a66af3066e5eb55842a528665751338b6 
refs/heads/codex/dcfg-4ecoz-guard-reminders 8135cff20a0798c6d13605b19f5f0eb958fe74b7 
refs/heads/codex/dcfg-8fiao-alert 0717f6e1c64938145e226a2b5d48347e25af0393 
refs/heads/codex/dcfg-9jp05-image-stream dc2158e7cb74904bfc5b2f73cfc26832ef25c66e 
refs/heads/codex/dcfg-9jp05-u3 561fa21228732fdadbada273bb5f4c1a0ca7d020 
refs/heads/codex/dcfg-ccil-rotation e2d055109236b9e504629c33f7bfa44718c6148f 
refs/heads/codex/dcfg-fzuj9-teamorouter 6724fc653915359ba4e6e1d4cad65a66eda15ee4 
refs/heads/codex/dcfg-lfief-volumes 51fbf82992656be1929a2379226507ae4d22edde 
refs/heads/codex/dcfg-m6vui-recovery 3470c87c73ca4847ea351f649754cfad60d52793 
refs/heads/codex/dcfg-p84uh-tools 20e8560d411a9ca19c3200bc57f5475ab87a7018 
refs/heads/codex/dcfg-pxy4e-task-delivery b68848cbaf4f97476aeb9d35b4760b31bebe1edc 
refs/heads/codex/dcfg-pxy4e.1-native-events 549dc28f29c3077f3be473f0f7271692d0225e78 
refs/heads/codex/dcfg-qjj5x.1-s3-docker f52444950121bd35706307d31c7a0baedf464354 
refs/heads/codex/dcfg-spfss-cleanup 0032eac24b3613eba64a7c015e240b91844814f0 
refs/heads/codex/dcfg-ukpzt-telegram a1b569b593ccea6d50c560964da93dcf608abfad 
refs/heads/codex/dcfg-xs248-watch-evidence 1b50315f0d3edc14686fcbb106b6e5c67a13d1db 
refs/heads/codex/dcfg-zc2wc-free-wrapper 7d8703489352419f12bd182cb8174b3c45cefce9 
refs/heads/codex/deleg-harness-20261223 25d9f6ec441f9407e180a8b19bfc6bf557b81954 
refs/heads/codex/disk-rotate-declared 42ded1d5929769463b095f5792607b8e6e2a0887 
refs/heads/codex/eb49-registry-yaml bf7f6ea7585945beea6d24ed2002dc8685c2f4f9 
refs/heads/codex/f9cd-code-channel-audit 311fbea880df1a845b645ff7e837c0624ebcf8b4 
refs/heads/codex/final-hooks ac2b95f684e9ea0a8d62e1fb6833dd400bc75f0a 
refs/heads/codex/git-checks 9e4acd0c73334acdb7a10704f4f9ab4b55167b2b 
refs/heads/codex/group-verdicts-hh-vpn2 3220661da4b4687a0ec3e906c740646182dd0f62 
refs/heads/codex/harness-audit-28.11 ccea12d235242b70e7d32a3dcdeff6e931ba748c 
refs/heads/codex/ignore-prev 3280a95cf9654072069475c0496d9c2d488d7266 
refs/heads/codex/incidents-2211-delivery 9be5a28a008bdbd532af76939fc4eca331c1e345 
refs/heads/codex/kint-demo-router-2511 469270d83a7262a4d6ce8f26dc12d8d2a72fd0ce 
refs/heads/codex/launcher-fixes-29.11 eff64b959972495d07a2e315c81d25547a40b236 
refs/heads/codex/model-sol-align 00f0f1c6701cbdac7d7516710cd4a4e05e5d010f 
refs/heads/codex/no-lastmsg b40c127c773ac1a4d4f262667be9f43f6d9ac587 
refs/heads/codex/observe-pm2-fallback 9e653cd15c982aad5ead81d67fcc96d158926a7b 
refs/heads/codex/observe-readonly 0b7eabc94e180b53d670d02415443e0cb2cf6ecc 
refs/heads/codex/pi-contract-path 4042406464eb1e98982afa2a4a532400889e2b34 
refs/heads/codex/project-init-v2-impl-20261208 a9bd6ec805d14e9dbb0ce065fb91acb5fd21a00a 
refs/heads/codex/registry-skills-threat-scan 09291fc90745f5fb0f07072ec35e27909698b51a 
refs/heads/codex/session-janitor 36dd849a7d8456c67ec18415526431aa8a9d3c16 
refs/heads/codex/shared-hooks-guard 5525a6f12a2d829c2736809c848ee39536eb0b9f 
refs/heads/codex/snap-20 b5a8096621cc1b0ae2641ca1ed0406cf1bbb15ae 
refs/heads/codex/snap-23 4d0dcb6b8b0b8a472146dedd745233555497e910 
refs/heads/codex/sweeper-snapshot 3e2c9fe1d95f52591f9ba4139621cc87b4e1f3e2 
refs/heads/codex/tail-snap2 68f38f8eecd385e687aa45f51d23b66d650ab692 
refs/heads/codex/todo-required-sentinel-isolation 7252eb24e7abd5cd344ef15f10ba8b0657f87e93 
refs/heads/codex/tools-51o-opencode-profile ac81569632d78d63cf65e218643ecaa8a989804b 
refs/heads/codex/tools-70m-worktree-flock ebb75479f58778c7ade5262abaed341e37dd2fab 
refs/heads/codex/tools-b3c-archive-ownership ae1b71d6015b67a184b272dc6c0d0c5fc717f551 
refs/heads/codex/tools-credential-acceptance-clean a2f89c53a48d3556166b9382b47deb6bbe6fb991 
refs/heads/codex/tools-fjs-code-channel d2bf92e55d58d91c561087fad306bb6bffb3b3a7 
refs/heads/codex/tools-jsk-code-channel-scope 2c382105fdf2d216e3f6c803fba5c82a0139deac 
refs/heads/codex/w10-artifacts c329a7985a70e951c79c1feeaeb58d6fa3bd6184 
refs/heads/codex/watchdog-silence f026586730ac751eaaaf83d3439fe91ca4b2f5cc 
refs/heads/codex/wip-b11-unauthorized 5dea58320583422594c5e47c37ebd81d4fb14e45 
refs/heads/codex/wip-kint-20261206b 686236064f51abe915d097dec304669f30d34ee8 
refs/heads/codex/wip-kint-20261206c 801bdb508b86c5ff3f72fac914633ac8af523451 
refs/heads/codex/wip-kint-20261206d 589b60c1a9a3d80ff77b21bb88b49cc7bee6d33b 
refs/heads/codex/wip-skill-add-20261206 9f56681b86e1c6334d4d55e8c0a62d669e5072c4 
refs/heads/codex/wip-snapshot-20261124 34b3c6769d9845ac33ab3f20236faea3241c824f 
refs/heads/codex/wip-snapshot-20261129 9ce79501488ab657da9a9a0badf522d3221104a7 
refs/heads/codex/wip-snapshot-20261206 d911e065eea49033059430f294ab16edf9adc5f1 
refs/heads/codex/wip-snapshot-20261206b e94eb98b9ae7c2721a8084677dc26e45caa647b2 
refs/heads/codex/wip-snapshot-20261210c 6feb184bd340f6fca0293736b234f8b8fa208d5d 
refs/heads/codex/wip-snapshot-20261211 9aac763e29c52909f3167aa7691a731998378472 
refs/heads/codex/wip-snapshot-20261211b ba84d4248759fc582882cc14dc19f66d6775c600 
refs/heads/codex/wip-snapshot-20261211c bb1bfcb7734a3fe4f1b94fc46e7128d2c62f7fec 
refs/heads/codex/wip-snapshot-20261225 4aafe614c9476f0007dcb50d241aa2be0b2cd608 /root/workspaces/tools
refs/heads/codex/wip-verif-20261206 d651027f431bb7e1700de98b92c72e3de0caabce 
refs/heads/codex/y2b-weekly-check 6b514e0a6699460d3a58217f563f51af6481ac46 
refs/heads/codex/yc-cost-savings-20261121 51fe5a18481e2ad0b9f8035f0bab2d122590b49c 
refs/heads/codex/yc-savings-Y123 38138367374a279f4e06567161751016a64ef650 
refs/heads/feat/ags-search-watch 3401c69a73ba4d53672e82a17088355c9ff572a0 
refs/heads/feat/claude/codex-exec-wrap ee44aeca9a0711428cef2f6785740302bae9a624 
refs/heads/fix/claude/clean-ahead 2433d06945ac9ed4fce3eeb5c3ae2d3bdb5f5803 
refs/heads/fix/claude/github-clean-green 7458d39cdece107842ebd90e0b10a63b2af495e4 
refs/heads/fix/claude/phase3-unblock 86a379a671429ab919f45966c68a2adaa4bf0343 
refs/heads/fix/claude/stable-snapshot ee44aeca9a0711428cef2f6785740302bae9a624 
refs/heads/fix/code-channel-mktemp 69f76e2051f17e020b616fd42cfffa12455df4b0 
refs/heads/fix/codex/codex-role-approval-never 3a44c7be64556ad85fb3de2c4929b90dbdec42aa 
refs/heads/fix/codex/dcfg-0xqo1-secure-sync 740011898a5731057b2ae54b518c1911b2233aef 
refs/heads/fix/codex/deps-perf 9705d272b4951077a60495b47f7dc7f9fe6ad939 
refs/heads/fix/codex/safe-delete-tmp-clean 4090a0bdd26fff8d3d8b452961b5af0212445d24 
refs/heads/fix/codex/tmp-leak d1a7592f38755bf9e08ed4d72a5f062b47a35153 
refs/heads/fix/codex/wt-seg-zst af5f0f1c6aebfe59b7e64b751754688f3b1c3240 
refs/heads/fix/disk-rotate-local be3e3f85a4025969368f32715db58891311b47f0 
refs/heads/fix/kint-dev-env 5c331cf7d629c8f978a244e00fc96242fdab8ada 
refs/heads/fix/loop-guard-tg-code ed22a8aa5f6bdb551f1b118017d473b7be2fc414 
refs/heads/fix/opencode/warm-hit-metric 99a63df22733e2056943e6b1dca3ca05ab299d89 
refs/heads/fix/tui43-tg-notify fe316be4c35d7315e3cdb6db352a1ed161aef95a 
refs/heads/main 80ec4ad5c3f8bc5a6992b37b578ebf59b4a28be0 
refs/heads/opencode/audit-anomalies-20261201 fe169910042c94673419e92e2f04b522cbeeddf3 
refs/heads/opencode/codex-atom 8522ab0d21a58a5e50e463d82d9452b3b92f4406 
refs/heads/opencode/codex-atom-fix 7fbc0dc8e5700f0c1c5e308da20fd324bd8459e1 
refs/heads/opencode/tools-cg-fix cb049625e7f525298825ba767ad60520d77b021f 
refs/heads/opencode/tools-close-gate f569829621b991ada50808e76481b336584faa85 
refs/heads/opencode/tools-mcp-update 5b62291029e72f0525fffe834df06b60a47b4b74 
refs/heads/opencode/wip-snapshot-20261204 39b71c13bf6e95bd5d19c04ae90d6713153f974e 
refs/heads/opencode/wip-snapshot-20261207b 73fd46693f8c8520cf64c8683f7a5916787fa67c 
refs/heads/opencode/wip-snapshot-20261207c 8a88de967457e78563848e29179c85fc2559fa5d 
refs/heads/opencode/wip-snapshot-tools-2026-11-24 1a081fe8d54736585cc785757c86dbe91330ece7
```

### git branch --no-merged origin/main

```text
  054-server-attestation
  055-analytics
  055-disk-retention-backup-gate
  055-peripheral
  055-selfcheck
  059-transcribe
  059-transcribe-test
  085-code-memory
  086-mcp-user-scope
  chore/claude/wip-cs-a2b
  chore/claude/wip-npm-cert
  chore/claude/wip-npm-cert-2
  chore/claude/wip-snapshot-20261207
  chore/claude/wip-snapshot-chasers
  chore/codex/wip-snapshot-20261128
  chore/opencode/audit-docs-metric
  chore/opencode/mcp-check
  chore/opencode/wip-snapshot-20261206
  chore/opencode/wip-snapshot-20261214
  chore/opencode/wip-snapshot-todogate-20261214
  chore/remove-bitrix-sdk-updater
  chore/snapshot-a1-20261207
  claude/2bo2d-git-hooks
  claude/535c-code-channel-audit
  claude/code-archive-owners
  claude/context7-mcp-2411
  claude/dcfg-1ci20.11-beget-api
  claude/dcfg-1ci20.13-forms-backup
  claude/dcfg-1ci20.16-npm-env
  claude/dcfg-1ci20.17-pm2-forms-backup
  claude/dcfg-1ci20.21-pm2-observe
  claude/dcfg-1ci20.22-le-meta
  claude/dcfg-1ci20.22-v2-le-meta
  claude/dcfg-1ci20.3-dns-switch
  claude/dcfg-1ci20.32-prod-guard
  claude/dcfg-43n91-11-local-event
  claude/dcfg-4j1mb.1-m1
  claude/dcfg-4j1mb.1-m2
  claude/dcfg-4rqr4
  claude/dcfg-4ua5b-opencode-go
  claude/dcfg-6namg
  claude/dcfg-86nzi-live-active
  claude/dcfg-8kev5.4-check-gate
  claude/dcfg-8kev5.5-close
  claude/dcfg-8yqv4.12
  claude/dcfg-8yqv4.21-merge-not-squash
  claude/dcfg-9jdfv-git-auto
  claude/dcfg-9jdfv-git-ci-enable
  claude/dcfg-9jdfv-pm2-loop
  claude/dcfg-9jdfv-ship-rebase-fix
  claude/dcfg-9jdfv-ship2
  claude/dcfg-9jdfv-tools-handover
  claude/dcfg-b52sn-ci-tests
  claude/dcfg-bqocd-self-call
  claude/dcfg-demsy.10-codex-classes
  claude/dcfg-demsy.12-codex-sessions-off
  claude/dcfg-demsy.13-backups-class
  claude/dcfg-demsy.14-dormant-dry
  claude/dcfg-demsy.16-selfcheck-tsv
  claude/dcfg-demsy.17-backups-switch
  claude/dcfg-demsy.18-docker-rule
  claude/dcfg-demsy.19-keep-archive
  claude/dcfg-demsy.20-kept-before-delete
  claude/dcfg-demsy.21-backups-before
  claude/dcfg-demsy.22-merge-main
  claude/dcfg-demsy.23.3-mirror-skip
  claude/dcfg-demsy.9-offload
  claude/dcfg-dt7rk-gh-errors
  claude/dcfg-e3kyr
  claude/dcfg-f0s2v-go-fallback
  claude/dcfg-fl9er.4-tmux-send-help
  claude/dcfg-fl9er.5.1-help
  claude/dcfg-fl9er.5.2-help
  claude/dcfg-fl9er.5.3-help
  claude/dcfg-fl9er.5.4-help
  claude/dcfg-g1ubc-goal-guard
  claude/dcfg-hd5at.1-config-ladder
  claude/dcfg-hd5at.2-recursion-effort
  claude/dcfg-hd5at.4-doc
  claude/dcfg-hd5at.5-go-run
  claude/dcfg-hd5at.6-merge-main
  claude/dcfg-hd5at.8-tools-index
  claude/dcfg-hd5at.9-failure-per-atom
  claude/dcfg-klq75-goal-gate
  claude/dcfg-l9a29-journal
  claude/dcfg-m2lzu
  claude/dcfg-q2o1e-projects-gate
  claude/dcfg-rd1em-gate
  claude/dcfg-rd1em-pre
  claude/dcfg-rtbvl-realpath
  claude/dcfg-sw0b3.1-one-task
  claude/dcfg-sw0b3.3-jscpd
  claude/dcfg-ta2r0
  claude/dcfg-u13ui-ci-wait
  claude/dcfg-vt31j-builtin-edit
  claude/dcfg-vzy6r
  claude/dcfg-wowp4.3-safe-delete-link
  claude/dcfg-yb2ys-channel-sdk
  claude/dcfg-yozh1-10-ship-warn-only
  claude/dcfg-yozh1-1b-hooks
  claude/goal-check-ac-1909
  claude/wip-20261202-audit
  claude/wip-snapshot-2026-11-28b
  claude/wip-snapshot-2026-11-30
  claude/wip-snapshot-2026-11-30b
  claude/wip-snapshot-2026-11-30c
  claude/wip-snapshot-2026-11-30d
  claude/wip-snapshot-20261202
  claude/wip-snapshot-20261202b
  claude/wip-snapshot-20261202c
+ claude/wip-snapshot-20261207
  claude/wip-snapshot-20261208T062851Z-3020789
  claude/wip-snapshot-20261208T062851Z-3020789-11962
  claude/wip-snapshot-20261208T062851Z-3020789-11962-25875
  claude/wip-snapshot-20261208T062943Z-3027473
  claude/wip-snapshot-20261208T072001Z-3301680-1647
  claude/wip-snapshot-20261208T072555Z-3332365
  claude/wip-snapshot-tools-20261130
  claude/wip-snapshot-tools-20261130b
  claude/wip-snapshot-tools-20261130d
  codex/70e9-delivery-proof
  codex/766f-required-calls
  codex/90.018-mcp-codex-role
  codex/90.018-mcp-codex-role-v2
  codex/90.021-todo-recovery
  codex/a30b-code-channel
  codex/artifacts-s8-20261221
  codex/atom-lock-28.11
  codex/ba-sanatory-audit-20261128
  codex/ba-sanatory-audit-final
  codex/ba-sanatory-ba4
  codex/ba-sanatory-lastmsg
  codex/ba-sanatory-wrappers
  codex/ba4-final
  codex/backup-stats-slot-fix
  codex/commit-msg-agent-tag
  codex/dcfg-1ci20.1-fallback-switch
  codex/dcfg-4ecoz-guard-reminders
  codex/dcfg-8fiao-alert
  codex/dcfg-9jp05-image-stream
  codex/dcfg-9jp05-u3
  codex/dcfg-ccil-rotation
  codex/dcfg-fzuj9-teamorouter
  codex/dcfg-lfief-volumes
  codex/dcfg-m6vui-recovery
  codex/dcfg-p84uh-tools
  codex/dcfg-pxy4e-task-delivery
  codex/dcfg-pxy4e.1-native-events
  codex/dcfg-qjj5x.1-s3-docker
  codex/dcfg-spfss-cleanup
  codex/dcfg-ukpzt-telegram
  codex/dcfg-xs248-watch-evidence
  codex/dcfg-zc2wc-free-wrapper
  codex/deleg-harness-20261223
  codex/disk-rotate-declared
  codex/eb49-registry-yaml
  codex/f9cd-code-channel-audit
  codex/final-hooks
  codex/harness-audit-28.11
  codex/incidents-2211-delivery
  codex/launcher-fixes-29.11
  codex/no-lastmsg
  codex/observe-pm2-fallback
  codex/pi-contract-path
  codex/session-janitor
  codex/shared-hooks-guard
  codex/sweeper-snapshot
  codex/tools-51o-opencode-profile
  codex/tools-70m-worktree-flock
  codex/tools-b3c-archive-ownership
  codex/tools-credential-acceptance-clean
  codex/tools-fjs-code-channel
  codex/tools-jsk-code-channel-scope
  codex/w10-artifacts
  codex/wip-b11-unauthorized
  codex/wip-kint-20261206b
  codex/wip-kint-20261206c
  codex/wip-kint-20261206d
  codex/wip-skill-add-20261206
  codex/wip-snapshot-20261124
  codex/wip-snapshot-20261129
  codex/wip-snapshot-20261206
  codex/wip-snapshot-20261206b
  codex/wip-snapshot-20261210c
  codex/wip-snapshot-20261211
  codex/wip-snapshot-20261211b
  codex/wip-snapshot-20261211c
* codex/wip-snapshot-20261225
  codex/wip-verif-20261206
  codex/y2b-weekly-check
  codex/yc-cost-savings-20261121
  codex/yc-savings-Y123
  feat/ags-search-watch
  fix/claude/github-clean-green
  fix/claude/phase3-unblock
  fix/code-channel-mktemp
  fix/codex/dcfg-0xqo1-secure-sync
  fix/codex/deps-perf
  fix/disk-rotate-local
  fix/loop-guard-tg-code
  fix/tui43-tg-notify
  opencode/audit-anomalies-20261201
  opencode/tools-cg-fix
  opencode/tools-close-gate
  opencode/tools-mcp-update
  opencode/wip-snapshot-20261204
  opencode/wip-snapshot-20261207b
  opencode/wip-snapshot-20261207c
  opencode/wip-snapshot-tools-2026-11-24
```

## Проверки

BASE и TIP закреплены полными SHA; refs, origin/main, HEAD и текущая ветка повторно сверены перед записью. Число неслитых веток: 209; таблицы: 0 + 209 = 209.
Исходный git status --porcelain: 10 строк; SHA-256 UTF-8 вывода: 96dcf3c13cca9375ddea9119b342574f7b6702a2647f65127681597f43dac3e6.
Исходный status --porcelain=v1 --untracked-files=all: 149 строк; SHA-256 UTF-8 вывода: 51e2d4e53e7d0977219693044e52129529bba44052a44d36ded7f42c85044bb2.
После записи статус проверяется побайтово; результат приведён ниже. Удаления, Git-запись и сетевые обращения не выполнялись.

DELETE-READY: 0

Проверка после записи: git status --porcelain ИЗМЕНИЛСЯ; status --porcelain=v1 --untracked-files=all ИЗМЕНИЛСЯ.

Диагностика критерия статуса: новый разрешённый файл отражается как `?? docs/audits/20261227-branches-worktrees.md`. После исключения только этой строки SHA-256 исходного вывода совпадает для обоих вариантов status. Строгий критерий неизменности status не выполнен. Причина — противоречие методики приёмки созданию нового untracked-отчёта; Git index/ignore не менялись.
