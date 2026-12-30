import React from "react"
import Link from "next/link"
import GradleLogo from "@/components/icons/Gradle"
import NexthinkLogo from "@/components/icons/Nexthink"
import PblworksLogo from "@/components/icons/Pblworks"
import InfiniteworldLogo from "@/components/icons/Infiniteworld"
import ZulutradeLogo from "@/components/icons/Zulutrade"
import { Enter } from "@/components/satisui/enter"
import PotmLogo from "@/components/icons/Potm"
import { Section } from "@/components/section"

const LINKS = [
  { href: "mailto:potmdev@gmail.com", label: "Mail" },
  { href: "https://github.com/ihym", label: "GitHub" },
  { href: "https://linkedin.com/in/vasilis-diakomanolis", label: "LinkedIn" },
]

type SvgIcon = React.ComponentType<React.SVGProps<SVGSVGElement>>

const CAREER: {
  year: string
  icon?: SvgIcon
  name: string
  title?: string
  description?: string
  entries?: string[]
}[] = [
  {
    year: "2023",
    name: "POTM Labs",
    icon: PotmLogo,
    title: "Fullstack Product Engineer",
    description:
      "Partnering with founders and early-stage startups to turn ideas into real web and SaaS products.",
    entries: [
      "HiAPI",
      "GC Partners",
      "We Build Products",
      "D1srupt1ve",
      "Air GmbH",
    ],
  },
  {
    year: "2023",
    icon: GradleLogo,
    name: "Gradle Technologies",
    title: "Senior Frontend Engineer",
    description: "Data visualizations, enterprise OAuth & SCIM integrations.",
  },
  {
    year: "2021",
    icon: InfiniteworldLogo,
    name: "InfiniteWorld",
    title: "Founding Engineer",
    description: "Building an NFT marketplace platform from the ground up.",
  },
  {
    year: "2020",
    icon: NexthinkLogo,
    name: "Nexthink",
    title: "Frontend Engineer",
    description: "Design systems and internal tools.",
  },
  {
    year: "2016",
    icon: ZulutradeLogo,
    name: "ZuluTrade",
    title: "Fullstack Engineer",
    description: "ZuluTrade.com redesign, trading stations and internal tools.",
  },
]

const PROJECTS = [
  {
    href: "/mitroo",
    name: "mitroo",
    description: `Created an open-source MCP server and React widget for Greece's public registers (GEMI, KIMDIS,
Diavgeia, AADE): company records, ownership, public contracts and payments.`,
  },
  {
    href: "https://payeeverify.hiapi.com",
    name: "PayeeVerify",
    description: `Built a platform for HiAPI that collects payee details and checks bank accounts and account-holder
names through several providers, with a public API and webhooks.`,
  },
  {
    href: "https://revxp.hiapi.com",
    name: "RevXP",
    description: `Built a client referral platform for HiAPI, taking each referral from a partner's submission through
anonymised proposals to the final deal and commission.`,
  },
  {
    href: "https://grail-ui.vercel.app",
    name: "grail-ui",
    description: `Architected and contributed to the development of the first Svelte headless component library, explicitly
designed for high accessibility (A11y), flexibility, and custom styling. Defined and implemented the
public API surface and component architecture, focusing heavily on developer experience and
comprehensive documentation.`,
  },
  {
    href: "https://github.com/ng-lightning/ng-lightning",
    name: "ng-lightning",
    description: `Contributed to the development of a reusable Angular components library for Salesforce's
Lightning Design System (40+ components). Received public community recognition, including being
mentioned at the keynote of NG-Conf 2016 and achieving 900+ stars on GitHub.`,
  },
  {
    href: "https://github.com/ihym/ngx-timeago",
    name: "ngx-timeago",
    description: `Developed an Angular library for displaying live-updating timestamps. It remains the go-to solution to this day, averaging ~75k downloads per month.`,
  },
  {
    href: "https://github.com/ihym/ngx-card",
    name: "ngx-card",
    description: "Created an Angular wrapper for card.js.",
  },
]

export default function Page() {
  return (
    <main className="flex h-full w-full flex-col px-4 pt-4 pb-32 sm:flex-1">
      <div className="mx-auto max-w-2xl">
        <div className="flex flex-col gap-12 sm:mt-12">
          <Enter duration={0.7} blurAmount={10} y={20} delay={0}>
            <div className="flex flex-col gap-2 text-base leading-7 text-sand-12">
              <h1 className="sr-only">Vasilis Diakomanolis</h1>
              <p>
                Hi. I&apos;m Vasilis, a Software Engineer based in Athens,
                Greece.
              </p>
              <p>
                I specialize in the JavaScript ecosystem, Node-based backends
                and AI-native applications.
              </p>
              <p>
                Through my engineering studio,{" "}
                <span className="inline-flex items-baseline gap-1 tracking-tight text-sand-12">
                  <PotmLogo
                    className="inline-block size-4 translate-y-0.5 text-sand-12"
                    aria-hidden="true"
                  />
                  <span>
                    POTM Labs<span className="text-sand-11">,</span>
                  </span>
                </span>{" "}
                I partner with founders and early-stage startups.
              </p>
              {/* <p className="text-sand-11">
                React, React Native, Svelte, TypeScript, Tailwind CSS, Node.js,
                Postgres
              </p> */}
            </div>
          </Enter>

          <Enter duration={0.7} blurAmount={10} delay={0.15}>
            <div className="h-px bg-sand-6"></div>
          </Enter>

          <Enter duration={0.7} blurAmount={10} y={20} delay={0.3}>
            <Section title="Connect">
              <div className="flex items-center gap-1.5 text-sm">
                {LINKS.map((link, index) => (
                  <React.Fragment key={link.href}>
                    {index > 0 && <span>⋅</span>}
                    <a
                      className="link-hover link-hover--slide"
                      href={link.href}
                      {...(link.href.startsWith("mailto:")
                        ? {}
                        : { target: "_blank", rel: "noopener noreferrer" })}
                    >
                      {link.label}
                    </a>
                  </React.Fragment>
                ))}
              </div>
            </Section>
          </Enter>

          <Enter duration={0.7} blurAmount={10} y={20} delay={0.45}>
            <Section title="Career">
              <div className="flex flex-col gap-5 sm:gap-0">
                {CAREER.map((group, i) => (
                  <div
                    key={group.name}
                    className="flex flex-col gap-1.5 text-sm sm:flex-row sm:gap-6"
                  >
                    <span className="text-sand-11 sm:w-10 sm:shrink-0">
                      {group.year}
                    </span>
                    <div
                      className={`relative flex-1 sm:pl-5 ${i < CAREER.length - 1 ? "sm:pb-6" : ""}`}
                    >
                      <div className="absolute inset-y-0 left-0 hidden w-px bg-sand-6 sm:block" />
                      <div className="absolute top-[6.5px] -left-[3px] hidden size-[7px] rounded-full border border-sand-8 bg-background sm:block" />
                      {i === 0 && (
                        <div className="absolute top-0 left-0 hidden h-[6.5px] w-px bg-background sm:block" />
                      )}
                      {i === CAREER.length - 1 && (
                        <div className="absolute bottom-0 left-0 hidden h-[calc(100%-13.5px)] w-px bg-background sm:block" />
                      )}
                      <div className="flex flex-col gap-2">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
                          <h3 className="flex items-center gap-2 font-medium">
                            {group.icon && (
                              <group.icon
                                className="size-4"
                                aria-hidden="true"
                              />
                            )}
                            {group.name}
                          </h3>
                          {group.title && (
                            <span className="text-sand-11">{group.title}</span>
                          )}
                        </div>
                        {group.description && (
                          <p className="text-sand-11">{group.description}</p>
                        )}
                        {group.entries && (
                          <ul className="relative ml-2 flex flex-col gap-1 pl-4">
                            <div className="absolute top-0 bottom-2.5 left-0 w-px bg-sand-6" />
                            {group.entries.map((entry) => (
                              <li
                                key={entry}
                                className="relative flex items-center text-sm"
                              >
                                <div className="absolute top-1/2 -left-4 h-px w-2 bg-sand-6" />
                                <span>{entry}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          </Enter>

          <Enter duration={0.7} blurAmount={10} y={20} delay={0.6}>
            <Section title="Projects">
              <div className="flex flex-col gap-5">
                {PROJECTS.map((project) => (
                  <div
                    key={project.name}
                    className="flex flex-col gap-2 text-sm"
                  >
                    {project.href.startsWith("/") ? (
                      <Link
                        href={project.href}
                        className="link-hover link-hover--slide shrink-0 self-start font-medium"
                      >
                        {project.name}
                      </Link>
                    ) : (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-hover link-hover--slide shrink-0 self-start font-medium"
                      >
                        {project.name}
                      </a>
                    )}
                    <span className="text-sand-11">{project.description}</span>
                  </div>
                ))}
              </div>
            </Section>
          </Enter>

          <Enter duration={0.7} blurAmount={10} y={20} delay={0.75}>
            <Section title="Education">
              <div className="flex flex-col gap-5">
                <div className="flex gap-4 text-sm">
                  <span className="text-sand-11">2010</span>
                  <div>
                    <p className="font-medium">University of Patras</p>
                    <p className="text-sand-11">
                      BSc. & MSc., Electrical and Computer Engineering
                    </p>
                  </div>
                </div>
              </div>
            </Section>
          </Enter>
        </div>
      </div>
    </main>
  )
}
