import { execFile } from "node:child_process"
import { promisify } from "node:util"

const run = promisify(execFile)
const executable = "/root/workspaces/tools/bin/todo-capture"

async function capture(sessionID, messageID, text) {
  if (!sessionID || !messageID) {
    console.error("todo-capture: missing session or message ID")
    return
  }
  try {
    await run(executable, ["append", "--session", sessionID, "--message-id", messageID, `--text=${text}`])
  } catch (error) {
    if (error.code === 3 && error.stderr?.trim() === "TODO_CAPTURE_DB_MISSING") return
    // Error.message from execFile includes the owner text in its command line.
    console.error("todo-capture: append failed", error.stderr?.trim() || error.code || error.name)
  }
}

export async function todoCapture({ client, $ }) {
  return {
    "chat.message": async (input, output) => {
      if (output?.message?.role !== "user") return
      const text = (output.parts ?? [])
        .filter((part) => part.type === "text" && !part.synthetic)
        .map((part) => part.text)
        .join("\n")
      await capture(input.sessionID, output.message.id ?? input.messageID, text)
    },
  }
}

// OpenCode's current local plugin loader uses setup and the session prompt hook.
export default {
  id: "todo-capture",
  async setup(ctx) {
    await ctx.session.hook("prompt", async (event) => {
      await capture(event.sessionID, event.messageID, event.prompt?.text ?? "")
      return event
    })
  },
}
