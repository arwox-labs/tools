The highest-impact defect is the short-link fallback loop. An expired or unresolved b244 link can keep `agent-download.sh` running indefinitely. A successful b244 download also violates the stdout contract by printing a preview before the path.

I read all three files in full. This was a static, read-only review. I did not edit files, contact the services, or inspect the Google Drive helper. Each finding quotes the relevant source and gives a proposed fix.

### `share`

1. [share:12](/root/workspaces/tools/bin/share:12) | **wrong-result** | `public="https://io.b244.ru/files/$name"` inserts the raw object key into a URL, so spaces can invalidate the target and characters such as `#`, `?`, and `%` can change which object it identifies.  
   **Fix:** `public="https://io.b244.ru/files/$(jq -rn --arg name "$name" '$name|@uri')"`

2. [share:11](/root/workspaces/tools/bin/share:11) | **wrong-result** | `name="$(date +%Y%m%d-%H%M%S)-$(basename "$file")"` gives two uploads with the same basename in the same second the same key, so an already-issued short link can serve the other caller’s bytes.  
   **Fix:** `name="$(python3 -c 'import uuid; print(uuid.uuid4().hex)')-${file##*/}"`

3. [share:10](/root/workspaces/tools/bin/share:10) | **crash** | `file=$(realpath "$file")` drops the `--` already used on line 7, so a readable relative filename beginning with `-` can be parsed as an option.  
   **Fix:** `file=$candidate`

4. [share:16](/root/workspaces/tools/bin/share:16) | **crash** | `ct=$(file --mime-type -b "$file")` exits under `set -e` for ordinary video uploads when the optional `file` utility is missing.  
   **Fix:** `ct=$(file --mime-type -b -- "$file" 2>/dev/null) || ct=application/octet-stream`

5. [share:23](/root/workspaces/tools/bin/share:23) | **crash** | `timeout "${SHARE_TIMEOUT:-120}" docker exec` kills a healthy 1 GB upload if it takes more than two minutes, and `timeout` itself is an undeclared dependency.  
   **Fix:** Use the following prefix on the existing upload command, and make the line 30 timeout optional the same way.
   ```bash
   limit=(); if [[ -n ${SHARE_TIMEOUT:-} ]] && command -v timeout >/dev/null; then limit=(timeout "$SHARE_TIMEOUT"); fi
   "${limit[@]}" docker exec -i -e SHARE_TARGET="files/$name" \
   ```

6. [share:39](/root/workspaces/tools/bin/share:39) | **crash** | `printf 'X-API-Key: %s\n' "$(cat "$keyfile")" >"$hdr"` masks a failed credential read behind `printf`’s success status, allowing repeated requests with an empty key after the upload.  
   **Fix:** Replace the line with the following and move the credential check before the upload.
   ```bash
   key=$(cat -- "$keyfile") && [[ -n $key ]] || { echo 'share: cannot read Kutt key' >&2; exit 3; }
   printf 'X-API-Key: %s\n' "$key" >"$hdr"
   ```

7. [share:51](/root/workspaces/tools/bin/share:51) | **crash** | `link=$(jq -r '.link // empty' <<<"${response%$'\n'*}")` runs before the HTTP status check, so a proxy’s HTML `502` response makes `set -e` terminate the script before its Kutt error handling.  
   **Fix:** Gate parsing on HTTP success and put the assignment in the existing success condition.
   ```bash
   last=${response##*$'\n'}
   if [[ $last == 2[0-9][0-9] ]] && link=$(jq -er '.link | strings' <<<"${response%$'\n'*}"); then
   ```

8. [share:52](/root/workspaces/tools/bin/share:52) | **wrong-result** | `[[ $last =~ ^2[0-9][0-9]$ && -n $link ]]` accepts any nonempty `.link`, including a wrong host or a string containing multiple output lines.  
   **Fix:** Inside the successful parse branch from finding 7, verify the expected URL before printing.
   ```bash
   [[ $link == "https://b244.ru/$slug" ]] && { printf '%s\n' "$link"; exit 0; }
   ```

9. [share:45](/root/workspaces/tools/bin/share:45) | **crash** | `for ((try=1; try<=100; try++)); do` retries even after an authentication rejection, although choosing another slug cannot make the key valid.  
   **Fix:** Immediately after extracting the HTTP status, use `case $last in 401|403) break ;; esac` to reach the existing failure exit.

10. [share:54](/root/workspaces/tools/bin/share:54) | **crash** | `printf '%s\n' "$len" >/root/workspaces/tools/.kutt-link-counter` aborts under `set -e` on a read-only tools installation precisely when the retry loop needs a longer slug.  
    **Fix:** Keep the increased length in memory and remove the shared counter write.
    ```bash
    if (( try % 50 == 0 )); then len=$((len+1)); fi
    ```

11. [share:34](/root/workspaces/tools/bin/share:34) | **leak** | `hdr=$(mktemp); payload=$(mktemp); chmod 600 "$hdr" "$payload"; trap` installs cleanup after both allocations and `chmod`, so a failure during setup leaves temporary files behind.  
    **Fix:**
    ```bash
    tmpdir=$(mktemp -d); trap 'rm -rf -- "$tmpdir"' EXIT
    hdr=$tmpdir/header; payload=$tmpdir/payload
    ```

12. [share:25](/root/workspaces/tools/bin/share:25) | **leak** | `mc alias set local http://localhost:9000 "$MINIO_ROOT_USER" "$MINIO_ROOT_PASSWORD"` puts the MinIO root password in `mc`’s process arguments inside the container and writes the credential to its alias configuration; the fetch helper repeats this on lines 93 and 102.  
    **Fix:** Provision a bucket-scoped `mc` alias as part of service setup, remove the runtime `mc alias set` calls, and invoke the existing operations directly, for example `exec mc pipe --quiet --attr "$SHARE_ATTR" "local/$SHARE_TARGET"`.

### `b244-fetch.sh`

13. [b244-fetch.sh:68](/root/workspaces/tools/acc1-scripts/b244-fetch.sh:68) | **crash** | `exec bash /root/workspaces/tools/acc1-scripts/agent-download.sh "$INPUT"` passes the original short URL back to the dispatcher, whose line 184 calls this helper again when resolution fails; lines 64 and 66 do the same with output options.  
    **Fix:** Replace lines 62–69 with `printf 'ERROR: short link did not resolve to a supported object\n' >&2; exit 1` and let the dispatcher alone select the Google Drive handler.

14. [b244-fetch.sh:54](/root/workspaces/tools/acc1-scripts/b244-fetch.sh:54) | **crash** | `curl -sL --max-time 10 -o /dev/null -w "%{url_effective}" "$INPUT" 2>/dev/null || true` performs a GET of the final object just to discover its URL, discards the bytes, and hides transport failure.  
    **Fix:** For redirect discovery, use `REDIRECT_URL=$(AGENT_DOWNLOAD_INTERNAL=1 curl -qgfsSIL --max-time 10 -o /dev/null -w '%{url_effective}' -- "$INPUT") || exit 1`. Also pass an already-resolved MinIO URL from the dispatcher so this probe is unnecessary on that path.

15. [b244-fetch.sh:49](/root/workspaces/tools/acc1-scripts/b244-fetch.sh:49) | **wrong-result** | `FILENAME="${INPUT#https://io.b244.ru/files/}"` treats URL encoding and query text as literal MinIO key bytes, so `a%20b` requests a different key from `a b`; line 56 repeats this for redirects.  
    **Fix:** Apply this conversion to the direct or resolved HTTP URL on the `mc` route, leaving raw `b244://` keys alone.
    ```bash
    FILENAME=$(python3 -c 'import sys,urllib.parse as u; print(u.unquote(u.urlsplit(sys.argv[1]).path[len("/files/"):]))' "$url")
    ```

16. [b244-fetch.sh:50](/root/workspaces/tools/acc1-scripts/b244-fetch.sh:50) | **crash** | `FETCH_VIA="mc"` forces even a public HTTPS object through a local container named `minio`, so a sandbox with working network and Docker CLI still fails if it lacks access to that daemon or container.  
    **Fix:** For the direct HTTPS branch use `FETCH_VIA=curl; FETCH_URL=$INPUT`, and for the resolved HTTPS branch use `FETCH_VIA=curl; FETCH_URL=$REDIRECT_URL`.

17. [b244-fetch.sh:107](/root/workspaces/tools/acc1-scripts/b244-fetch.sh:107) | **wrong-result** | `curl -sL --max-time 30 -o "$TMPFILE" "${FETCH_URL}"` saves HTTP error pages as successful downloads and cuts off healthy transfers after thirty seconds.  
    **Fix:** `if ! AGENT_DOWNLOAD_INTERNAL=1 curl -qgfsSL --connect-timeout 15 --speed-limit 1 --speed-time 60 -o "$TMPFILE" -- "$FETCH_URL"; then`

18. [b244-fetch.sh:192](/root/workspaces/tools/acc1-scripts/b244-fetch.sh:192) | **noise** | `echo "╔══════════════════════════════════════════════════════════════╗"` starts an unconditional stdout summary, including a content preview, before the requested path; even a successful `agent-download.sh` therefore emits non-path lines.  
    **Fix:** Move the existing lines 203–214 save-and-print block immediately after line 111. Its existing `exit 0` also skips the extra full-size copy and scan of a 1 GB video.

19. [b244-fetch.sh:218](/root/workspaces/tools/acc1-scripts/b244-fetch.sh:218) | **wrong-result** | `cat "$RAW_TEXT_FILE"` sends the body of a video or other binary to stdout when the helper is invoked directly without an output option; the current `agent-download.sh` supplies an output option and does not reach this line.  
    **Fix:** Before the relocated save-and-print block, supply a default destination.
    ```bash
    if [[ -z $OUTPUT_PATH && -z $OUTPUT_DIR ]]; then OUTPUT_DIR=${CLAUDE_DOWNLOAD_DIR:-/tmp/claude-gdrive}; fi
    ```

20. [b244-fetch.sh:210](/root/workspaces/tools/acc1-scripts/b244-fetch.sh:210) | **crash** | `DEST="$OUTPUT_DIR/${FILENAME:-$(basename "$INPUT")}"` uses a remote key as a local pathname, so a valid 300-byte component exceeds common filesystem limits and nested keys can require nonexistent directories.  
    **Fix:** `DEST=$(mktemp -- "$OUTPUT_DIR/b244-XXXXXXXX")` gives directory-mode downloads a short, collision-free local name. `--output` still permits an explicitly chosen name.

21. [b244-fetch.sh:133](/root/workspaces/tools/acc1-scripts/b244-fetch.sh:133) | **leak** | `sed '/^[[:space:]]*$/d' > "$RAW_TEXT_FILE.full"` creates a potentially sensitive HTML-derived file outside the EXIT trap, with permissions determined by the caller’s umask, and leaves it behind if the pipeline fails.  
    **Fix:** If retaining the preview code, set `umask 077` before creating this file and extend line 125 to `trap 'rm -f -- "$TMPFILE" "$RAW_TEXT_FILE" "$RAW_TEXT_FILE.full"' EXIT`.

22. [b244-fetch.sh:103](/root/workspaces/tools/acc1-scripts/b244-fetch.sh:103) | **leak** | `mc ls "local/files/" 2>/dev/null' | grep -F "$(basename "$FILENAME" .html)"` discloses unrelated matching object names on stderr when a caller requests a missing object.  
    **Fix:** Delete lines 100–103 and retain the error for the requested object.

### `agent-download.sh`

23. [agent-download.sh:93](/root/workspaces/tools/acc1-scripts/agent-download.sh:93) | **wrong-result** | `mapfile -t paths < <(bash "$GDRIVE" --output-dir "$tmp_dir" "$INPUT")` observes `mapfile`’s exit status, so a helper that emits a path and later fails can be reported as a successful download despite `set -e`.  
    **Fix:**
    ```bash
    output=$(bash "$GDRIVE" --output-dir "$tmp_dir" "$INPUT") || return "$?"
    paths=(); if [[ -n $output ]]; then mapfile -t paths <<<"$output"; fi
    ```

24. [agent-download.sh:92](/root/workspaces/tools/acc1-scripts/agent-download.sh:92) | **leak** | `tmp_dir="$(mktemp -d /tmp/agent-download-gdrive-XXXXXX)"` has no cleanup on success or failure, leaving a second copy of downloaded content under `/tmp`.  
    **Fix:** Immediately after creation, use `trap "$(printf 'rm -rf -- %q' "$tmp_dir")" EXIT` so cleanup retains the path after the function-local variable goes out of scope.

25. [agent-download.sh:96](/root/workspaces/tools/acc1-scripts/agent-download.sh:96) | **wrong-result** | `cp "${paths[0]}" "$OUTPUT_PATH"` silently discards every result after the first when a Drive operation returns multiple paths for one explicit destination.  
    **Fix:** `(( ${#paths[@]} == 1 )) || { echo 'ERROR: --output requires exactly one downloaded file' >&2; return 1; }`

26. [agent-download.sh:68](/root/workspaces/tools/acc1-scripts/agent-download.sh:68) | **wrong-result** | `[[ "$1" =~ drive\.google\.com|docs\.google\.com|sheets\.google\.com|slides\.google\.com|googleapis\.com ]]` searches the entire URL, so a valid MinIO URL whose filename contains `drive.google.com` is dispatched to Google Drive.  
    **Fix:** `[[ $1 =~ ^https?://((drive|docs|sheets|slides)\.google\.com|([[:alnum:]-]+\.)*googleapis\.com)(:[0-9]+)?(/|[?#]|$) ]]`

**Caller prerequisites.** None of the three scripts directly expands an unset `HOME`. Quoting preserves ordinary spaces in the inspected `cp`, shell-redirection, and `mc` arguments. The failures for those names are at the URL boundary. Upload portability has a separate deployment constraint: `share` requires access to the named MinIO container, a readable Kutt credential, and Kutt at `localhost:3000`. Installing the listed CLI tools alone cannot provide those capabilities. The Drive helper’s own stdout, credential handling, and `HOME` behavior remain unverified under the three-file read limit.

## Ranking

1. **The same-URL delegation loop at `b244-fetch.sh:64`.** This is the branch reached with the dispatcher’s default `--output-dir`. With optional resolvers absent and a short link unresolved, the two scripts repeatedly hand the same input to each other. The agent gets neither a path nor a terminal error.

## Fixed-count

`findings=26 crash=11 wrong-result=9 noise=1 leak=5`
