# agent-runs

Archives the session transcript whenever an OpenCode session becomes idle.
It starts `/root/workspaces/tools/bin/agent-runs-save --session <id>` as a detached process.
The same session is debounced for 20 seconds.
The process has a 60-second timeout and receives no stdin.
Output and errors are appended to `/root/workspaces/tools/logs/agent-runs.log` with timestamps.
The save script places the archive in the session repository under `docs/agent-runs/<date>/`.
This plugin does not add text to the system prompt or alter model responses.
It does not depend on `ctx.storage`.

To disable the plugin, remove the symlink at `~/.config/opencode/plugins/agent-runs`.
