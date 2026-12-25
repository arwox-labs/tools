id: dcfg-w42p2
# 1.4
Goal: Restore Build roadmap-first ordering after model guard removal.
Allowed files: /root/.config/opencode/opencode.jsonc only
Contract: CE ce-work. AGENTS.md, CSB alignment, lean, direct executor; no Goals/delegation. Gitleaks mandatory first. SHA256 e2eb93a7623af412eecb0972d783d452e656bf760e0247bb8288621a08df7cf8. Single byte replacement of unique "You are the Software/DevOps Team Lead and Chief Architect." with that same text plus space plus "If the roadmap is empty or missing, use todowrite as the first tool call to write the plan and acceptance criteria before any shell call. Preserve the selected session model and provider unless the owner explicitly requests a change." Do not reserialize file. Do not retry old parser. JSONC parser below already verified. Single Python invocation with pathlib, hashlib, re, json. Keep it short.
Checks: assert unique prefix; parse both before writing via json.loads(re.sub(r'"(?:\\.|[^"\\])*"|//[^\n]*',lambda m:'' if m[0].startswith('//') else m[0],data.decode())); assert only agents.build.system differs as specified, then write once and check bytes equal. Return digest and result promptly.
Forbidden: other changes, session access, credentials, Opencode commands, git changes, other projects.
Failure: mismatch or failed scan.
## Roadmap
- [ ] Validate
- [ ] Restore ordering
