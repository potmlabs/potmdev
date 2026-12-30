"use client"

import { Tabs } from "@base-ui/react/tabs"

import { CopyButton } from "@/components/copy-button"

const CONFIG = `{
  "mcpServers": {
    "mitroo": {
      "command": "npx",
      "args": ["-y", "@ihym/mitroo@latest", "--stdio"],
      "env": { "GEMI_API_KEY": "your-key" }
    }
  }
}`

const CLIENTS = [
  {
    name: "Claude Code",
    how: "Run this in your terminal:",
    code: "claude mcp add mitroo --env GEMI_API_KEY=your-key -- npx -y @ihym/mitroo@latest --stdio",
  },
  {
    name: "Claude Desktop",
    how: "Open Settings → Developer → Edit Config, add this and restart Claude:",
    code: CONFIG,
  },
  {
    name: "Other",
    how: "Most MCP clients take the same settings:",
    code: CONFIG,
  },
]

export function Connect() {
  return (
    <Tabs.Root defaultValue={CLIENTS[0].name} className="text-sm">
      <Tabs.List
        activateOnFocus
        aria-label="Your assistant"
        className="flex gap-5 border-b border-sand-6"
      >
        {CLIENTS.map(({ name }) => (
          <Tabs.Tab
            key={name}
            value={name}
            className="-mb-px cursor-pointer border-b border-transparent py-2.5 text-sand-11 transition-colors outline-none hover:text-sand-12 focus-visible:text-sand-12 focus-visible:underline focus-visible:underline-offset-4 data-[active]:border-sand-12 data-[active]:text-sand-12"
          >
            {name}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {CLIENTS.map(({ name, how, code }) => (
        <Tabs.Panel key={name} value={name} className="pt-4 outline-none">
          <p className="text-sand-11">{how}</p>
          <div className="mt-3 flex items-start rounded-lg border border-sand-6 bg-sand-2">
            <pre className="min-w-0 flex-1 overflow-x-auto p-4 leading-6 break-words whitespace-pre-wrap">
              <code>{code}</code>
            </pre>
            <div className="p-1.5">
              <CopyButton text={code} />
            </div>
          </div>
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  )
}
