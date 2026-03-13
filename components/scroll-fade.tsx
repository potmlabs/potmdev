"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export function ScrollFade({
  height = 96,
  blurAmount = 10,
  className,
}: {
  height?: number
  blurAmount?: number
  className?: string
}) {
  const [showTop, setShowTop] = useState(false)
  const [showBottom, setShowBottom] = useState(false)

  useEffect(() => {
    const update = () => {
      setShowTop(window.scrollY > 0)
      const { scrollHeight, clientHeight } = document.documentElement
      setShowBottom(window.scrollY + clientHeight < scrollHeight - 2)
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update, { passive: true })
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  const shared = cn(
    "pointer-events-none fixed inset-x-0 z-50 transition-opacity duration-300",
    className
  )

  return (
    <>
      <div
        className={cn(shared, "top-0")}
        style={{
          height,
          opacity: showTop ? 1 : 0,
          backdropFilter: `blur(${blurAmount}px)`,
          WebkitBackdropFilter: `blur(${blurAmount}px)`,
          maskImage: "linear-gradient(to bottom, black 20%, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, black 20%, transparent)",
        }}
      />
      <div
        className={cn(shared, "bottom-0 hidden sm:block")}
        style={{
          height,
          opacity: showBottom ? 1 : 0,
          backdropFilter: `blur(${blurAmount}px)`,
          WebkitBackdropFilter: `blur(${blurAmount}px)`,
          maskImage: "linear-gradient(to top, black 20%, transparent)",
          WebkitMaskImage: "linear-gradient(to top, black 20%, transparent)",
        }}
      />
    </>
  )
}
