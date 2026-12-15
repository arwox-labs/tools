# ATOM oc-test-AB — тесты прошли
```text
$ bash bin/oc-session-key-test (rc=0)
/root/.local/share/opencode / ro,nosuid,nodev,relatime
/root/.local/share/opencode/opencode.db / ro,nosuid,nodev,relatime
/root/.local/share/opencode/opencode.db-wal / ro,nosuid,nodev,relatime
/root/.local/share/opencode/opencode.db-shm / ro,nosuid,nodev,relatime
session-2-call-1 rc=0 parent=ses_fd603891d4886d6786b27626a4221eac OPENCODE_SESSION_ID=ses_fd603891d4886d6786b27626a4221eac PARENT_SESSION_ID=ses_fd603891d4886d6786b27626a4221eac
session-1-call-1 rc=0 parent=ses_d9e9281dac2c9f3aac103f0b2f14b917 OPENCODE_SESSION_ID=ses_d9e9281dac2c9f3aac103f0b2f14b917 PARENT_SESSION_ID=ses_d9e9281dac2c9f3aac103f0b2f14b917
session-2-call-2 rc=0 parent=ses_fd603891d4886d6786b27626a4221eac OPENCODE_SESSION_ID=ses_fd603891d4886d6786b27626a4221eac PARENT_SESSION_ID=ses_fd603891d4886d6786b27626a4221eac
session-1-call-2 rc=0 parent=ses_d9e9281dac2c9f3aac103f0b2f14b917 OPENCODE_SESSION_ID=ses_d9e9281dac2c9f3aac103f0b2f14b917 PARENT_SESSION_ID=ses_d9e9281dac2c9f3aac103f0b2f14b917
empty rc=2 updated=false missing or invalid inherited OpenCode session ID
conflict rc=2 updated=false conflicting OpenCode session IDs
PASS
$ bash bin/oc-owner-turn-test (rc=0)
PASS: msg-1/call-1, msg-2/call-2, msg-3/call-3; 3 full snapshots; existing IDs preserved; no duplicates
PASS: interrupted msg-2 and status msg-3 stayed open until accepted; premature action detected
$ findmnt -nro TARGET,VFS-OPTIONS -T <path> (rc=0; output identical to the first 4 lines of A)
$ sqlite3 -readonly /root/.local/share/opencode/opencode.db "select count(*) from session_part where json_extract(data,'$.id') like 'call\_capture\_%' escape '\'" (rc=0)
0
```
PASS
