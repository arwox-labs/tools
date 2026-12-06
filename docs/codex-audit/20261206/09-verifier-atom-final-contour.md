| Проверка | Дословный вывод | PASS или FAIL |
|---|---|---|
| `contour-check`, полный вывод | <pre>OK проекты-дубли    0<br>Traceback (most recent call last):<br>  File "&lt;string&gt;", line 1, in &lt;module&gt;<br>  File "/usr/lib/python3.12/json/__init__.py", line 293, in load<br>    return loads(fp.read(),<br>           ^^^^^^^^^^^^^^^^<br>  File "/usr/lib/python3.12/json/__init__.py", line 346, in loads<br>    return _default_decoder.decode(s)<br>           ^^^^^^^^^^^^^^^^^^^^^^^^^^<br>  File "/usr/lib/python3.12/json/decoder.py", line 337, in decode<br>    obj, end = self.raw_decode(s, idx=_w(s, 0).end())<br>               ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^<br>  File "/usr/lib/python3.12/json/decoder.py", line 355, in raw_decode<br>    raise JSONDecodeError("Expecting value", s, err.value) from None<br>json.decoder.JSONDecodeError: Expecting value: line 1 column 1 (char 0)<br>FAIL имена-с-подчёркиванием got= want=0<br>OK правило-19-opencode   1<br>OK правило-19-codex      1<br>OK правило-20-opencode   1<br>OK правило-20-codex      1<br>OK блок-дальнейшие-шаги 1<br>OK cred-find-находит     0<br>OK cred-find-отказ-rc      3<br>OK суперскиллы       15<br>OK ссылки-суперскиллов 0<br>OK шлюз-скиллов-тест 0<br>OK политика-скиллов 0<br>OK сжатие-buffer          70%<br>OK контракт-блок-7  1<br>OK инит-зовёт-шлюз 2<br>OK чистота projects      0<br>OK расхождение projects 0 0<br>FAIL чистота tools       got=2 want=0<br>OK расхождение tools 0 0<br>OK чистота contour-config 0<br>RESULT: fail=1</pre> | FAIL — 19 из 21 строк `OK`, код возврата `1` |
| `projects` — чистота | `0` | PASS |
| `projects` — `origin/main...HEAD` | <pre>0	0</pre> | PASS |
| `tools` — чистота | `2` | FAIL |
| `tools` — `origin/main...HEAD` | <pre>0	0</pre> | PASS |
| `contour-config` — чистота, прямой вызов Git | `0` | PASS |
| Дубли `worktree` — отдельный запрос SQLite | `approval required by policy, but AskForApproval is set to Never` | BLOCKED — среда отклонила запуск. В составе `contour-check` запрос вернул `0` |

PASSPORT: FAIL: проверка имён завершилась ошибкой JSON, в `tools` 2 записи `git status --porcelain`, отдельный запуск SQLite заблокирован.
