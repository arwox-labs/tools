FAIL

# OpenCode tool-part decode investigation

## Schema found

The installed bundle contains `SessionV1.ToolPart` and its state schemas. Its required tool-part fields are:

> `{ id, sessionID, messageID, type: "tool", callID, tool, state }`

The shared base requires `id`, `sessionID`, and `messageID`. The tool part adds `type`, `callID`, `tool`, and `state`. `metadata` is optional.

`state` is a discriminated union:

- `pending`: required `status`, `input`, `raw`
- `running`: required `status`, `input`, `title`, `time.start`
- `completed`: required `status`, `input`, `output`, `title`, `metadata`, `time.start`, `time.end`
- `error`: required `status`, `input`, `error`, `time.start`, `time.end`

## Malformed-part comparison

The supplied description of the SQLite row says it has `type`, `id`, `name`, `executed`, `state{status,input,content}`, and top-level `time`. Compared with the schema:

- Missing required top-level fields: `sessionID`, `messageID`, `callID`, `tool`.
- Wrong field name: `name`; the schema requires `tool`.
- Unexpected fields: `executed` and top-level `time`.
- `state.content` does not match the schema’s `output` field for a completed state.
- The described state also lacks the remaining required fields for any identified state variant. The state’s `status` value was not provided, so the exact variant-specific missing fields cannot be determined.

The requested SQLite query could not be read in this sandbox: `sqlite3` was rejected by the execution policy, and a read-only Python SQLite connection returned `unable to open database file`. The comparison above uses the supplied description, not independently verified row contents.

## Release check

The GitHub releases page marks **v2.5.1** as `Latest`; this matches the version named in the task. Its release notes do not mention tolerant tool-part decoding. No newer published OpenCode release was found in the registry page checked. [OpenCode GitHub releases](https://github.com/anomalyco/opencode/releases)

## Verdict

**NO** — `opencode upgrade` is not supported as a plausible fix based on the checked evidence: the registry identifies v2.5.1 as latest, and its notes do not describe tolerant decoding. The schema evidence indicates the described record does not satisfy the installed tool-part schema. This does not establish whether a future release will change that behavior.

### Acceptance checks

- (a) Schema required-field list: quoted above.
- (b) Field diff: listed above, based on the supplied row description.
- (c) Registry version line: GitHub releases shows `v2.5.1` as `Latest`.

The SQLite row itself was not independently verified, and no newer release was available to assess for tolerance.
