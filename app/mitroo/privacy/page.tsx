import type { Metadata } from "next"
import Link from "next/link"

import { Section } from "@/components/section"

const title = "Privacy: mitroo"
const description =
  "What the hosted mitroo receives, what it keeps and for how long."
const UPDATED = "30 December 2026"

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/mitroo/privacy" },
  openGraph: { title, description, url: "/mitroo/privacy", type: "website" },
  twitter: { card: "summary", title, description },
}

const KEPT = [
  [
    "Your questions",
    "mitroo does not log them. If one fails, it logs only the kind of error.",
  ],
  [
    "Your IP address",
    "Counted with your requests each minute, so that one caller cannot use up what everyone shares. This count is deleted after two minutes. The server also holds it in memory, until a request in a later minute or until the server stops.",
  ],
  [
    "Your daily lookups",
    "Counted for the daily limit, under ChatGPT's anonymous ID when it sends one, or else your IP address, which people on the same internet connection usually share. This count is deleted 25 hours after your last counted lookup. The server also holds it in memory, until it counts someone's lookup on a later day or until it stops. On Claude's website and apps, lookups are counted only for everyone together.",
  ],
  [
    "Request log",
    "Vercel, which hosts mitroo, logs each request for one hour: the time, the result and the name of the app. It also lists the requests mitroo made to the registers to answer you, which may include a company's tax ID or GEMI number.",
  ],
  [
    "Register answers",
    "Saved so the next person gets them faster, without who asked. Most are in a temporary folder that is deleted with the server. The text of documents and companies' lists of filings go in mitroo's database, with no end date: a newer copy replaces an older one, and the oldest documents go when space runs out.",
  ],
]

export default function Page() {
  return (
    <main className="flex h-full w-full flex-col px-4 pt-4 pb-32 sm:flex-1">
      <div className="mx-auto w-full max-w-2xl">
        <div className="flex flex-col gap-12 sm:mt-12">
          <div className="flex flex-col gap-2 text-base leading-7 text-sand-12">
            <p className="mb-6 text-sm text-sand-11">
              <Link className="link-hover link-hover--slide" href="/mitroo">
                mitroo
              </Link>
            </p>
            <h1 className="font-medium">Privacy</h1>
            <p>
              This page is about the hosted mitroo, at mitroo.potm.dev. When you
              run mitroo on your own computer, none of this reaches me.
            </p>
            <p className="text-sand-11">Last changed on {UPDATED}.</p>
          </div>

          <Section title="Who runs it">
            <p className="text-sm">
              I&apos;m Vasilis Diakomanolis, a software engineer in Athens,
              Greece. For anything about your data, write to{" "}
              <a
                className="link-hover underline"
                href="mailto:potmdev@gmail.com?subject=mitroo%20privacy"
              >
                potmdev@gmail.com
              </a>
              .
            </p>
          </Section>

          <Section title="What it receives">
            <div className="flex flex-col gap-3 text-sm">
              <p>
                What your assistant sends to answer you, such as a
                company&apos;s name, a tax ID or a person&apos;s name, and the
                IP address that sends it. When ChatGPT sends an anonymous ID for
                you, mitroo receives that too. There is no account, so mitroo
                does not know who you are.
              </p>
              <p>
                Some apps, such as Claude on the web and desktop, send requests
                from their own servers. mitroo then sees their address, not
                yours.
              </p>
            </div>
          </Section>

          <Section title="What it keeps">
            <dl className="flex flex-col gap-5 text-sm">
              {KEPT.map(([what, how]) => (
                <div key={what} className="flex flex-col gap-1">
                  <dt>{what}</dt>
                  <dd className="text-sand-11">{how}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section title="People in the registers">
            <p className="text-sm">
              mitroo answers from a copy of GEMI, the public business register,
              which names the people who own and run companies. The copy is
              updated every night, a seventh of the register at a time. To
              correct a record, ask GEMI: the copy follows in about a week.
            </p>
          </Section>

          <Section title="Who else handles it">
            <dl className="flex flex-col gap-3 text-sm">
              {[
                ["Vercel", "Runs the server, in Frankfurt"],
                ["Upstash", "Holds the counts, by IP address or ChatGPT's ID"],
                ["Turso", "Holds the copy of GEMI and the saved documents"],
                [
                  "Registers",
                  "Get mitroo's requests, without your IP address or ID",
                ],
                ["Your app", "Has its own privacy policy for your chats"],
              ].map(([who, what]) => (
                <div key={who} className="flex flex-col sm:flex-row sm:gap-6">
                  <dt className="sm:w-20 sm:shrink-0">{who}</dt>
                  <dd className="text-sand-11">{what}</dd>
                </div>
              ))}
            </dl>
          </Section>
        </div>
      </div>
    </main>
  )
}
