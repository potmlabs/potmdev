"use client"

import { useRef, useState } from "react"
import { Check, Copy } from "lucide-react"

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // The browser refused: the text can still be selected by hand.
      return
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  const Icon = copied ? Check : Copy
  return (
    <button
      type="button"
      onClick={copy}
      className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-md text-sand-11 transition-colors outline-none hover:text-sand-12 focus-visible:ring-2 focus-visible:ring-sand-8"
    >
      <Icon className="size-4" aria-hidden="true" />
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied" : "Copy"}
      </span>
    </button>
  )
}
