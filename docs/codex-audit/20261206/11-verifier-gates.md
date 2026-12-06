```text
cd /root/workspaces/projects && git status --porcelain | wc -l && git rev-list --left-right --count origin/main...HEAD
0
0	0
```

```text
cd /root/workspaces/tools && git status --porcelain | wc -l && git rev-list --left-right --count origin/chore/opencode/wip-snapshot-20261206...HEAD
2
0	0
```

```text
git -C /root/workspaces/projects log --oneline -1
dd2332930 opencode-deepseek-v4.1-flash-1017: chore(contour): игнорировать вложенные репо ytDownloader* живой сессии (dcfg-nemi5) (#587)
```

```text
ps -eo pid,etime,args | grep -c '[c]odex exec'
0
```

```text
df -h / | tail -1
/dev/sda1        99G   82G   18G  83% /
```

VERDICT: FAIL — в tools команда git status --porcelain дала 2 строки при требуемом 0.
