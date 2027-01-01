import type { Metadata } from "next"
import { Roboto_Mono } from "next/font/google"
import Image from "next/image"
import Link from "next/link"

import { ConnectHosted, ConnectLocal } from "./connect"
import widgetDark from "@/public/mitroo/widget-dark.png"
import widgetLight from "@/public/mitroo/widget-light.png"
import { Enter } from "@/components/satisui/enter"
import { Section } from "@/components/section"
import { cn } from "@/lib/utils"

// The site's Geist Mono has no Greek letters.
const greekMono = Roboto_Mono({ subsets: ["greek"] })

const title = "mitroo: Greek company data for AI assistants"
const description =
  "Ask Claude about any Greek company: who owns it, its financial statements, public contracts and payments. Free and open source."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/mitroo" },
  openGraph: {
    title,
    description,
    url: "/mitroo",
    type: "website",
    images: [
      {
        url: widgetLight.src,
        width: widgetLight.width,
        height: widgetLight.height,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [widgetLight.src],
  },
}

const QUESTIONS = [
  ["Who owns this company?", "Σε ποιον ανήκει αυτή η εταιρεία;"],
  [
    "What public contracts did it sign this year?",
    "Τι δημόσιες συμβάσεις υπέγραψε φέτος;",
  ],
  [
    "What were its turnover and profit in recent years?",
    "Τι τζίρο και κέρδη είχε τα τελευταία χρόνια;",
  ],
  [
    "Which cleaning tenders in Crete close this month?",
    "Ποιοι διαγωνισμοί καθαριότητας στην Κρήτη λήγουν αυτόν τον μήνα;",
  ],
]

const REGISTERS = [
  ["GEMI", "Registration, people, owners and financial statements"],
  ["KIMDIS", "Public contracts and open tenders"],
  ["Diavgeia", "Payments and decisions of public bodies"],
  ["AADE", "Companies with large overdue debts to the State"],
]

const LINKS = [
  { href: "https://github.com/potmlabs/mitroo", label: "GitHub" },
  { href: "https://www.npmjs.com/package/@potmlabs/mitroo", label: "npm" },
  { href: "https://mcprush.com/ihym/mitroo-mcp", label: "mcprush" },
]

export default function Page() {
  return (
    <main className="flex h-full w-full flex-col px-4 pt-4 pb-32 sm:flex-1">
      <div className="mx-auto w-full max-w-2xl">
        <div className="flex flex-col gap-12 sm:mt-12">
          <Enter duration={0.7} blurAmount={10} y={20}>
            <div className="flex flex-col gap-2 text-base leading-7 text-sand-12">
              <p className="mb-6 text-sm text-sand-11">
                <Link href="/" className="link-hover link-hover--slide">
                  potm.dev
                </Link>
              </p>
              <h1 className="font-medium">mitroo</h1>
              <p>
                Ask your AI assistant about any Greek company: who owns it, its
                financial statements, public contracts and payments.
              </p>
              <p className="text-sand-11">Free and open source.</p>
            </div>
          </Enter>

          <Enter duration={0.7} blurAmount={10} y={20} delay={0.15}>
            <Section title="Connect">
              <ConnectHosted />
              <p className="mt-4 text-sm text-sand-11">
                Free, with a daily limit. Need more?{" "}
                <a className="link-hover underline" href="#run-it-yourself">
                  Run it yourself
                </a>{" "}
                or{" "}
                <a
                  className="link-hover underline"
                  href="mailto:potmdev@gmail.com?subject=mitroo"
                >
                  ask me about a paid version
                </a>
                .
              </p>
            </Section>
          </Enter>

          <Enter duration={0.7} blurAmount={10} y={20} delay={0.3}>
            <div>
              {[
                { src: widgetLight, theme: "dark:hidden" },
                { src: widgetDark, theme: "hidden dark:block" },
              ].map(({ src, theme }) => (
                <Image
                  key={theme}
                  src={src}
                  alt="A company's page in the mitroo widget: its registration details, public contracts and payments, in Greek"
                  sizes="(min-width: 704px) 672px, 100vw"
                  className={cn(
                    "h-auto w-full rounded-lg border border-sand-6",
                    theme
                  )}
                />
              ))}
            </div>
          </Enter>

          <Enter duration={0.7} blurAmount={10} y={20} delay={0.45}>
            <Section title="What you can ask">
              <ul className="flex flex-col gap-3 text-sm">
                {QUESTIONS.map(([english, greek]) => (
                  <li key={english}>
                    {english}
                    <span
                      lang="el"
                      className={cn(
                        "mt-1 block text-sand-11",
                        greekMono.className
                      )}
                    >
                      {greek}
                    </span>
                  </li>
                ))}
              </ul>
            </Section>
          </Enter>

          <Enter duration={0.7} blurAmount={10} y={20} delay={0.6}>
            <Section title="Where the data comes from">
              <dl className="flex flex-col gap-3 text-sm">
                {REGISTERS.map(([name, what]) => (
                  <div
                    key={name}
                    className="flex flex-col sm:flex-row sm:gap-6"
                  >
                    <dt className="sm:w-20 sm:shrink-0">{name}</dt>
                    <dd className="text-sand-11">{what}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-sm text-sand-11">
                Not affiliated with any of these registers.
              </p>
            </Section>
          </Enter>

          <Enter duration={0.7} blurAmount={10} y={20} delay={0.75}>
            <div id="run-it-yourself" className="scroll-mt-24">
              <Section title="Run it yourself">
                <ConnectLocal />
                <p className="mt-4 text-sm text-sand-11">
                  You need{" "}
                  <a className="link-hover underline" href="https://nodejs.org">
                    Node.js
                  </a>{" "}
                  22.13 or later and a free{" "}
                  <a
                    className="link-hover underline"
                    href="https://opendata.businessportal.gr/register"
                  >
                    GEMI key
                  </a>
                  .
                </p>
              </Section>
            </div>
          </Enter>

          <Enter duration={0.7} blurAmount={10} y={20} delay={0.9}>
            <Section title="Links">
              <div className="flex items-center gap-5 text-sm">
                {LINKS.map(({ href, label }) => (
                  <a
                    key={href}
                    className="link-hover link-hover--slide"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </Section>
          </Enter>
        </div>
      </div>
    </main>
  )
}
