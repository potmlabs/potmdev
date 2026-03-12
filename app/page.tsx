import GradleLogo from "@/components/icons/Gradle"
import NexthinkLogo from "@/components/icons/Nexthink"
import PblworksLogo from "@/components/icons/Pblworks"
import ZulutradeLogo from "@/components/icons/Zulutrade"
import { Fragment } from "react/jsx-runtime"

const LINKS = [
  { href: "mailto:potmdev@gmail.com", label: "Mail" },
  { href: "https://github.com/ihym", label: "GitHub" },
  { href: "https://linkedin.com/in/vasilis-diakomanolis", label: "LinkedIn" },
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
            <div className="space-y-1 text-base leading-7 text-sand-10">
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
                founders and early-stage startups.
              </p>
            </div>
          </div>

          <div className="h-px bg-sand-6"></div>

          <Section title="Connect">
            <div className="flex items-center gap-1.5 text-sm">
              {LINKS.map((link, index) => (
                <Fragment key={link.href}>
                  {index > 0 && <span>⋅</span>}
                  <a href={link.href}>{link.label}</a>
                </Fragment>
              ))}
            </div>
          </Section>

          <Section title="Career">
            <div className="flex flex-col gap-3">
              <CareerGroup icon={PblworksLogo} name="PBLWorks">
                <CareerEntry
                  year="2026"
                  title="Senior Product Engineer"
                  current
                />
              </CareerGroup>

              <CareerGroup
                name="POTM Labs"
                description="Partnering with founders and early-stage startups to turn ideas into real web and SaaS products."
              >
                <CareerEntry year="2023" title="AIR GmbH" />
                <CareerEntry year="2023" title="D1SRUPT1VE" />
              </CareerGroup>

              <CareerGroup
                icon={GradleLogo}
                name="Gradle Technologies"
                description="Data visualizations, enterprise OAuth & SCIM support."
              >
                <CareerEntry year="2023" title="Senior Frontend Engineer" />
              </CareerGroup>

              <CareerGroup
                icon={NexthinkLogo}
                name="Nexthink"
                description="Design systems and internal tools."
              >
                <CareerEntry year="2020" title="Frontend Engineer" />
              </CareerGroup>

              <CareerGroup
                icon={ZulutradeLogo}
                name="ZuluTrade"
                description="Trading stations, internal tools, ZuluTrade.com redesign."
              >
                <CareerEntry year="2016" title="Fullstack Engineer" />
              </CareerGroup>
            </div>
          </Section>

          <Section title="Projects">
            <div className="space-y-3">
              <a
                href="https://grail-ui.vercel.app"
                className="flex items-baseline gap-4 text-sm"
              >
                <span className="shrink-0 font-medium">grail-ui</span>
                <span className="text-sand-9">
                  Accessible component primitives, actions and utilities for
                  Svelte.
                </span>
              </a>
              <a
                href="https://github.com/ng-lightning/ng-lightning"
                className="flex items-baseline gap-4 text-sm"
              >
                <span className="shrink-0 font-medium">ng-lightning</span>
                <span className="text-sand-9">
                  Native Angular components for Lightning Design System.
                </span>
              </a>
              <a
                href="https://github.com/ihym/ngx-timeago"
                className="flex items-baseline gap-4 text-sm"
              >
                <span className="shrink-0 font-medium">ngx-timeago</span>
                <span className="text-sand-9">
                  Live updating timestamps in Angular.
                </span>
              </a>
              <a
                href="https://github.com/ihym/ngx-card"
                className="flex items-baseline gap-4 text-sm"
              >
                <span className="shrink-0 font-medium">ngx-card</span>
                <span className="text-sand-9">
                  Interactive credit card component for Angular.
                </span>
              </a>
            </div>
          </Section>

          <Section title="Education">
            <div className="space-y-5">
              <div className="flex gap-4 text-sm">
                <span className="w-10 shrink-0">2010</span>
                <div>
                  <p className="font-medium">University of Patras</p>
                  <p className="text-sand-9">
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

function CareerGroup({
  icon: Icon,
  name,
  description,
  children,
}: {
  icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>
  name: string
  description?: string
  children?: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="flex items-center gap-2 font-medium">
        {Icon && <Icon className="size-4" />}
        {name}
      </h3>
      {description && <p className="text-sm text-sand-10">{description}</p>}
      <ul className="ml-1.5 flex flex-col">{children}</ul>
    </div>
  )
}

function CareerEntry({
  icon: Icon,
  year,
  title,
  current,
}: {
  icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>
  year: string
  title: string
  current?: boolean
}) {
  return (
    <li className="group/entry flex items-center gap-4 text-sm leading-7">
      <div className="relative w-3 self-stretch">
        <div className="absolute inset-y-0 left-0 w-px bg-sand-6 group-last/entry:bottom-1/2" />
        <div className="absolute top-1/2 left-0 h-px w-full bg-sand-6" />
      </div>
      <span className="w-10 shrink-0 text-sand-10">{year}</span>
      <span className="flex items-center gap-1.5">
        {Icon && <Icon className="size-3.5 shrink-0" />}
        {title}
      </span>
      {current && (
        <span className="rounded-full border px-2 py-0.5 text-xs text-sand-11">
          Now
        </span>
      )}
    </li>
  )
}
