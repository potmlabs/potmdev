import GradleLogo from "@/components/icons/Gradle"
import NexthinkLogo from "@/components/icons/Nexthink"
import PblworksLogo from "@/components/icons/Pblworks"
import InfiniteworldLogo from "@/components/icons/Infiniteworld"
import ZulutradeLogo from "@/components/icons/Zulutrade"
import { Fragment } from "react/jsx-runtime"

const LINKS = [
  { href: "mailto:b.diakomanolis@gmail.com", label: "Mail" },
  { href: "https://github.com/ihym", label: "GitHub" },
  { href: "https://linkedin.com/in/vasilis-diakomanolis", label: "LinkedIn" },
]

type SvgIcon = React.ComponentType<React.SVGProps<SVGSVGElement>>

const CAREER: {
  year: string
  icon?: SvgIcon
  name: string
  description?: string
  entries: { title: string; current?: boolean }[]
}[] = [
  {
    year: "2026",
    icon: PblworksLogo,
    name: "PBLWorks",
    entries: [{ title: "Senior Product Engineer", current: true }],
  },
  {
    year: "2023",
    name: "POTM Labs",
    description:
      "Partnering with founders and early-stage startups to turn ideas into real web and SaaS products.",
    entries: [{ title: "AIR GmbH" }, { title: "D1SRUPT1VE" }],
  },
  {
    year: "2023",
    icon: GradleLogo,
    name: "Gradle Technologies",
    description: "Data visualizations, enterprise OAuth & SCIM integrations.",
    entries: [{ title: "Senior Frontend Engineer" }],
  },
  {
    year: "2021",
    icon: InfiniteworldLogo,
    name: "InfiniteWorld",
    description: "NFT marketplace platform.",
    entries: [{ title: "Senior Frontend Engineer" }],
  },
  {
    year: "2020",
    icon: NexthinkLogo,
    name: "Nexthink",
    description: "Design systems and internal tools.",
    entries: [{ title: "Frontend Engineer" }],
  },
  {
    year: "2016",
    icon: ZulutradeLogo,
    name: "ZuluTrade",
    description: "Trading stations, internal tools, ZuluTrade.com redesign.",
    entries: [{ title: "Fullstack Engineer" }],
  },
]

const PROJECTS = [
  {
    href: "https://grail-ui.vercel.app",
    name: "grail-ui",
    description:
      "Accessible component primitives, actions and utilities for Svelte.",
  },
  {
    href: "https://github.com/ng-lightning/ng-lightning",
    name: "ng-lightning",
    description: "Native Angular components for Lightning Design System.",
  },
  {
    href: "https://github.com/ihym/ngx-timeago",
    name: "ngx-timeago",
    description: "Live updating timestamps in Angular.",
  },
  {
    href: "https://github.com/ihym/ngx-card",
    name: "ngx-card",
    description: "Interactive credit card component for Angular.",
  },
]

export default function Page() {
  return (
    <main className="flex h-full w-full flex-col px-4 pt-4 pb-32 sm:flex-1">
      <div className="mx-auto max-w-2xl">
        <div className="flex flex-col gap-12 sm:mt-12">
          <div className="flex flex-col gap-10">
            <h2 className="text-sand-12">
              Bridging product strategy, UX/UI design, and full-stack
              development to deliver delightful solutions that users love.
            </h2>
            <div className="space-y-1 text-base leading-7 text-sand-11">
              <p>
                I work as a Senior Product Engineer at{" "}
                <span className="inline-flex items-baseline gap-1 tracking-tight text-sand-12">
                  <PblworksLogo className="inline-block size-4 translate-y-0.5 text-sand-12" />
                  PBLWorks
                </span>
                .
              </p>
              <p>
                Through my engineering studio, POTM Labs, I partner with
                founders and startups.
              </p>
            </div>
          </div>

          <div className="h-px bg-sand-6"></div>

          <Section title="Connect">
            <div className="flex items-center gap-1.5 text-sm">
              {LINKS.map((link, index) => (
                <Fragment key={link.href}>
                  {index > 0 && <span>⋅</span>}
                  <a className="link-hover link-hover--slide" href={link.href}>
                    {link.label}
                  </a>
                </Fragment>
              ))}
            </div>
          </Section>

          <Section title="Career">
            <div className="flex flex-col">
              {CAREER.map((group, i) => (
                <div key={group.name} className="flex gap-6 text-sm">
                  <span className="w-10 shrink-0 pt-0.5 text-sand-11">
                    {group.year}
                  </span>
                  <div className="relative flex-1 pb-6 pl-5">
                    {/* Timeline line */}
                    <div className="absolute inset-y-0 left-0 w-px bg-sand-6" />
                    {/* Timeline dot */}
                    <div className="absolute top-[0.45rem] -left-[3px] size-[7px] rounded-full border border-sand-8 bg-background" />
                    {/* Hide line above first dot */}
                    {i === 0 && (
                      <div className="absolute top-0 left-0 h-[0.45rem] w-px bg-background" />
                    )}
                    {/* Hide line below last dot */}
                    {i === CAREER.length - 1 && (
                      <div className="absolute bottom-0 left-0 h-[calc(100%-0.75rem)] w-px bg-background" />
                    )}
                    <div className="flex flex-col gap-1">
                      <h3 className="flex items-center gap-2 font-medium">
                        {group.icon && <group.icon className="size-4" />}
                        {group.name}
                      </h3>
                      {group.description && (
                        <p className="text-sand-11">{group.description}</p>
                      )}
                      <ul className="ml-1.5 flex flex-col">
                        {group.entries.map((entry) => (
                          <CareerEntry
                            key={entry.title}
                            title={entry.title}
                            current={entry.current}
                          />
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Projects">
            <div className="flex flex-col gap-3">
              {PROJECTS.map((project) => (
                <a
                  key={project.name}
                  href={project.href}
                  className="flex items-baseline gap-4 text-sm"
                >
                  <span className="link-hover link-hover--slide shrink-0 font-medium">
                    {project.name}
                  </span>
                  <span className="text-sand-11">{project.description}</span>
                </a>
              ))}
            </div>
          </Section>

          <Section title="Education">
            <div className="space-y-5">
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
        </div>
      </div>
    </main>
  )
}

function Section({
  title,
  children,
}: {
  title: string
  action?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section>
      <div className="mb-4 flex items-baseline justify-between">
        <h3 className="text-sm text-sand-9">{title}</h3>
      </div>
      {children}
    </section>
  )
}

function CareerEntry({ title, current }: { title: string; current?: boolean }) {
  return (
    <li className="group/entry flex items-center gap-4 leading-7">
      <div className="relative w-3 self-stretch">
        <div className="absolute inset-y-0 left-0 w-px bg-sand-6 group-last/entry:bottom-1/2" />
        <div className="absolute top-1/2 left-0 h-px w-full bg-sand-6" />
      </div>
      <span>{title}</span>
      {current && (
        <span className="rounded-full border px-2 py-0.5 text-xs text-sand-11">
          Now
        </span>
      )}
    </li>
  )
}
