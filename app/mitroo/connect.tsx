"use client"

import type { ReactNode } from "react"
import { Tabs } from "@base-ui/react/tabs"

import { CopyButton } from "@/components/copy-button"

/** The hosted mitroo. */
const HOSTED_URL = "https://mitroo.potm.dev/mcp"

interface Client {
  name: string
  how: ReactNode
  code: string
  /** Opens the app with the settings filled in. */
  install?: { href: string; label: string }
  note?: ReactNode
}

const HOSTED_CONFIG = `{
  "mcpServers": {
    "mitroo": { "url": "${HOSTED_URL}" }
  }
}`

const HOSTED_VS_CODE = JSON.stringify({
  name: "mitroo",
  type: "http",
  url: HOSTED_URL,
})

const HOSTED_CLIENTS: Client[] = [
  {
    name: "Claude",
    how: (
      <>
        On the web or in the desktop app, open{" "}
        <TextLink href="https://claude.ai/customize/connectors">
          Connectors
        </TextLink>
        , choose Add → Add custom connector and paste this address. Then choose
        Continue and Add.
      </>
    ),
    code: HOSTED_URL,
    note: "The free plan allows one custom connector. On Team and Enterprise, an owner adds it for everyone.",
  },
  {
    name: "Claude Code",
    how: "Run this in your terminal:",
    code: `claude mcp add --scope user --transport http mitroo ${HOSTED_URL}`,
  },
  {
    name: "ChatGPT",
    how: "In the desktop app, open Settings → MCP servers → Add server, choose Streamable HTTP, paste this address, save and restart.",
    code: HOSTED_URL,
    note: (
      <>
        On the web, open{" "}
        <TextLink href="https://chatgpt.com/plugins">Plugins</TextLink>, choose
        + → Add custom MCP server, paste the address and choose No
        authentication. Install the plugin it creates, then type @ in a chat to
        pick it. OpenAI offers this on Business (to admins and owners),
        Enterprise and Edu plans.
      </>
    ),
  },
  {
    name: "Codex",
    how: "Run this in your terminal:",
    code: `codex mcp add mitroo --url ${HOSTED_URL}`,
  },
  {
    name: "Cursor",
    how: "Use the button, or add this to ~/.cursor/mcp.json:",
    code: HOSTED_CONFIG,
    install: {
      href: `cursor://anysphere.cursor-deeplink/mcp/install?name=mitroo&config=${encodeURIComponent(btoa(JSON.stringify({ url: HOSTED_URL })))}`,
      label: "Add to Cursor",
    },
    note: "Cursor is now called Grok Build.",
  },
  {
    name: "VS Code",
    how: "Use the button, or run “MCP: Add Server” from the Command Palette, choose HTTP and paste this address:",
    code: HOSTED_URL,
    install: {
      href: `vscode:mcp/install?${encodeURIComponent(HOSTED_VS_CODE)}`,
      label: "Add to VS Code",
    },
  },
  {
    name: "Gemini CLI",
    how: "Run this in your terminal:",
    code: `gemini mcp add --scope user --transport http mitroo ${HOSTED_URL}`,
    note: (
      <>
        Gemini CLI now needs a company licence or a paid API key. With a
        personal Google account, use its successor, Antigravity CLI:{" "}
        <code className="break-words text-sand-12">
          agy mcp add mitroo {HOSTED_URL}
        </code>
      </>
    ),
  },
  {
    name: "Other",
    how: "Most other apps that support MCP servers ask for this address, with no sign-in:",
    code: HOSTED_URL,
  },
]

const LOCAL_CONFIG = `{
  "mcpServers": {
    "mitroo": {
      "command": "npx",
      "args": ["-y", "@ihym/mitroo@latest", "--stdio"],
      "env": { "GEMI_API_KEY": "your-key" }
    }
  }
}`

// ChatGPT's desktop app reads the same file as Codex.
const LOCAL_CODEX_CONFIG = `[mcp_servers.mitroo]
command = "npx"
args = ["-y", "@ihym/mitroo@latest", "--stdio"]
env = { GEMI_API_KEY = "your-key" }`

const LOCAL_VS_CODE =
  '{"name":"mitroo","command":"npx","args":["-y","@ihym/mitroo@latest","--stdio"],"env":{"GEMI_API_KEY":"your-key"}}'

const LOCAL_CLIENTS: Client[] = [
  {
    name: "Claude Code",
    how: "Run this in your terminal:",
    code: "claude mcp add --scope user mitroo --env GEMI_API_KEY=your-key -- npx -y @ihym/mitroo@latest --stdio",
  },
  {
    name: "Claude Desktop",
    how: "Open Settings → Developer → Edit Config, add this and restart Claude:",
    code: LOCAL_CONFIG,
  },
  {
    name: "ChatGPT",
    how: "In the desktop app: add this to ~/.codex/config.toml and restart ChatGPT:",
    code: LOCAL_CODEX_CONFIG,
  },
  {
    name: "Codex",
    how: "Run this in your terminal:",
    code: "codex mcp add mitroo --env GEMI_API_KEY=your-key -- npx -y @ihym/mitroo@latest --stdio",
  },
  {
    name: "Cursor",
    how: "Add this to ~/.cursor/mcp.json:",
    code: LOCAL_CONFIG,
  },
  {
    name: "VS Code",
    how: "Run this in your terminal:",
    code: `code --add-mcp '${LOCAL_VS_CODE}'`,
  },
  {
    name: "Other",
    how: "Gemini CLI and most other clients take these settings:",
    code: LOCAL_CONFIG,
  },
]

/** How to add the hosted mitroo to each app. */
export function ConnectHosted() {
  return <Clients clients={HOSTED_CLIENTS} />
}

/** How to run mitroo on one's own computer from each app. */
export function ConnectLocal() {
  return <Clients clients={LOCAL_CLIENTS} />
}

function Clients({ clients }: { clients: Client[] }) {
  return (
    <Tabs.Root defaultValue={clients[0].name} className="text-sm">
      <Tabs.List
        activateOnFocus
        aria-label="Your assistant"
        className="flex gap-5 overflow-x-auto border-b border-sand-6 [scrollbar-width:none]"
      >
        {clients.map(({ name }) => (
          <Tabs.Tab
            key={name}
            value={name}
            className="shrink-0 cursor-pointer border-b border-transparent py-2.5 text-sand-11 transition-colors outline-none hover:text-sand-12 focus-visible:text-sand-12 focus-visible:underline focus-visible:underline-offset-4 data-[active]:border-sand-12 data-[active]:text-sand-12"
          >
            {name}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {clients.map(({ name, how, code, install, note }) => (
        <Tabs.Panel key={name} value={name} className="pt-4 outline-none">
          {install && (
            <a
              href={install.href}
              className="mb-4 inline-flex h-10 items-center rounded-md border border-sand-7 px-4 transition-colors outline-none hover:bg-sand-3 focus-visible:ring-2 focus-visible:ring-sand-8"
            >
              {install.label}
            </a>
          )}
          <p className="text-sand-11">{how}</p>
          <div className="mt-3 flex items-start rounded-lg border border-sand-6 bg-sand-2">
            <pre className="min-w-0 flex-1 overflow-x-auto p-4 leading-6 break-words whitespace-pre-wrap">
              <code>{code}</code>
            </pre>
            <div className="p-1.5">
              <CopyButton text={code} />
            </div>
          </div>
          {note && <p className="mt-3 text-sand-11">{note}</p>}
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  )
}

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      className="link-hover underline"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  )
}
