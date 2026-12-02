**Evidence block**

1. `gh api -H 'Accept: application/vnd.github.star+json' 'user/starred?per_page=6&sort=created&direction=desc' --jq '.[] | "\(.starred_at)  \(.repo.full_name)"'`
```text
2026-12-02T16:55:44Z  inworld-ai/voice-isolator
2026-12-02T16:52:10Z  EL4CTEO/fast-anything
2026-12-02T16:48:13Z  obra/superpowers
2026-12-02T16:42:47Z  seo-skills/seo-audit-skill
2026-12-02T16:37:58Z  felipebasurto/unslop-ui
2026-12-01T18:25:40Z  Lee-xeo/Claude-Cage
```

2. `gh api -i 'user/starred?per_page=1' | grep -i '^link:'`
```text
Link: <https://api.github.com/user/starred?per_page=1&page=2>; rel="next", <https://api.github.com/user/starred?per_page=1&page=64>; rel="last"
```

3. `gh api 'orgs/arwoxbx24/repos?per_page=100' --jq 'length'`
```text
23
```
