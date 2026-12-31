"use client"

import { Pause, Play } from "lucide-react"
import { useTheme } from "next-themes"
import { useRef, useState, useSyncExternalStore } from "react"

const PHONE = "(max-width: 639px)"
const STILL = "(prefers-reduced-motion: reduce)"

/** Whether a media query matches; null until the page has loaded. */
function useMedia(query: string): boolean | null {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(query)
      media.addEventListener("change", onChange)
      return () => media.removeEventListener("change", onChange)
    },
    () => window.matchMedia(query).matches,
    () => null
  )
}

/** A silent recording of the mitroo widget, on invented data. */
export function Demo() {
  const phone = useMedia(PHONE)
  const still = useMedia(STILL)
  const { resolvedTheme } = useTheme()
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  const name = `/mitroo/demo-${phone ? "phone" : "desktop"}-${resolvedTheme === "dark" ? "dark" : "light"}`
  const Icon = playing ? Pause : Play

  return (
    <div className="relative aspect-[2/3] w-full overflow-hidden rounded-lg border border-sand-6 sm:aspect-[4/3]">
      {phone !== null && (
        <>
          <video
            key={name}
            ref={video}
            className="size-full"
            src={`${name}.mp4`}
            poster={`${name}.jpg`}
            aria-label="Demo on sample data: someone asks which companies a person is involved in, then opens one to see its owners and public contracts"
            autoPlay={!still}
            preload={still ? "none" : "auto"}
            muted
            loop
            playsInline
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
          <button
            type="button"
            aria-label={playing ? "Pause the demo" : "Play the demo"}
            className="absolute right-0 bottom-0 flex h-10 w-7 cursor-pointer items-center justify-center text-sand-11 hover:text-sand-12 sm:w-10"
            onClick={() =>
              playing ? video.current?.pause() : void video.current?.play()
            }
          >
            <Icon className="size-3 sm:size-3.5" />
          </button>
        </>
      )}
    </div>
  )
}
