import BlurFade from "@/components/magicui/blur-fade";
import GithubCalendar from "@/components/github-calendar";
import ink from "@/components/ink-motion.module.css";
import { LocalTime } from "@/components/local-time";
import { ProjectArtDefs } from "@/components/project-art";
import { Highlighter } from "@/components/magicui/highlighter";
import { LogoImage } from "@/components/logo-image";
import ContactSection from "@/components/section/contact-section";
import HackathonsSection from "@/components/section/hackathons-section";
import ProjectsSection from "@/components/section/projects-section";
import { SectionIntro } from "@/components/section/section-pill";
import WorkSection from "@/components/section/work-section";
import { DATA } from "@/data/resume";
import { cssBlurFade } from "@/lib/css-blur-fade";
import { jsonLdHtml } from "@/lib/json-ld";
import { PERSON_ID, SITE_AVATAR, WEBSITE_ID } from "@/lib/site";
import { toolsByRecency } from "@/lib/tools/registry";
import { TOOLS_SECTION_LIVE } from "@/lib/tools/section-flag";
import { ArrowDown, ArrowDownRight, ArrowUpRight, Mail, MapPin, Trophy } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";

/**
 * Homepage, laid out after the Magic UI portfolio template
 * (github.com/magicuidesign/portfolio): hero, About, Work Experience,
 * Education, Skills, then the pill-headed Projects, Hackathons and Contact
 * blocks. Two sections are this site's own and sit where the template has
 * nothing: GitHub Contributions (the calendar) after Skills, and Tools,
 * which renders only while the tools section is live.
 */

// Stagger step within a section. BlurFade waits for each block to scroll into
// view, so delays are counted from the moment a section appears, not from
// page load: every section runs its own short 0.04s cascade.
//
// The hero and About are on screen at load, so they take the same entrance
// in CSS (cssBlurFade) and paint straight from the HTML. With the motion
// BlurFade they stayed at opacity 0 until the JS hydrated.
const BLUR_FADE_DELAY = 0.04;

function SectionHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xl font-semibold tracking-tight">{children}</h2>;
}

// The homepage is the profile: its ProfilePage node points at the Person and
// WebSite nodes the root layout publishes, by @id.
const PROFILE_PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${DATA.url}/#profilepage`,
  url: DATA.url,
  name: `${DATA.name} - Software Engineer & Founder`,
  dateCreated: "2025-08-01T00:00:00+05:30",
  dateModified: "2026-09-28T00:00:00+05:30",
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": PERSON_ID },
  mainEntity: { "@id": PERSON_ID },
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: new URL(SITE_AVATAR, DATA.url).toString(),
  },
  inLanguage: "en-US",
};

export default function Page() {
  const firstName = DATA.name.split(" ")[0];
  const { role, employer, venture } = DATA.introduction;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(PROFILE_PAGE_JSON_LD) }}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-foreground focus:px-3 focus:py-2 focus:text-background"
      >
        Skip to main content
      </a>
      <main id="main-content" className="relative flex min-h-dvh flex-col gap-14">
        <ProjectArtDefs />
        <section id="hero" className="scroll-mt-24">
          <div {...cssBlurFade({ delay: BLUR_FADE_DELAY, className: "grid grid-cols-[auto_1fr] items-center gap-6 md:grid-cols-[1fr_auto] md:gap-x-4 md:gap-y-3" })}>
            <div className="relative ml-1 size-24 rounded-full shadow-lg ring-4 ring-background ring-offset-1 ring-offset-border md:col-start-2 md:row-span-2 md:row-start-1 md:mb-5 md:mr-2 md:size-32">
              <Image
                src={DATA.avatarUrl}
                alt={DATA.name}
                fill
                sizes="(min-width: 768px) 128px, 96px"
                priority
                className="rounded-full object-cover"
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 36 35"
                className={`${ink.rays} absolute -right-3 -top-2 size-6 rotate-6 md:-right-4 md:-top-3 md:size-8`}
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                fill="none"
              >
                <path pathLength="1" d="M3 14 6 2" />
                <path pathLength="1" d="M14 20Q21 10 26 7" />
                <path pathLength="1" d="M20 30l13-4" />
              </svg>
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-muted-foreground md:col-start-1 md:row-start-1">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4" aria-hidden />
                {DATA.location}
              </span>
              <LocalTime />
            </div>
            <div className="col-span-2 md:col-span-1">
              <h1 className="relative w-fit text-[clamp(1.875rem,8.7vw,2.375rem)] font-semibold leading-[1.12] tracking-tighter md:text-5xl">
                {"Hi, I’m "}
                <span className="relative isolate inline-block">
                  <svg className={`${ink.marker} absolute -left-[3%] bottom-[4%] -z-10 h-[44%] w-[106%] -rotate-1 fill-[hsl(var(--marker))]`} aria-hidden="true" viewBox="0 0 346 54" preserveAspectRatio="none">
                    <path d="M0 6 34 3 139 4 162 1 223 3 343 1 340 9 346 10 336 35 339 38 332 50 250 52 178 48 63 53 9 50 4 53 6 39 1 42 6 27 2 24 8 12Z" />
                  </svg>
                  {firstName}
                </span>
                <span className="sr-only">. Software engineer based in Sri Lanka.</span>
                <svg
                  aria-hidden="true"
                  className={`${ink.arrow} pointer-events-none absolute bottom-full left-24 mb-1 w-20 rotate-[195deg] md:bottom-auto md:left-full md:top-0 md:ml-10 md:w-28 md:rotate-6`}
                  viewBox="0 0 100 44"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.85"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path
                    pathLength="1"
                    d="M2 37C21 11 49 6 56 19C65 36 32 38 41 20C49 4 72 5 95 24Q87 21 81 23Q87 21 95 24Q93 16 90 11"
                  />
                </svg>
              </h1>
              <p className="mt-3 max-w-sm text-balance text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl md:leading-normal">
                <Highlighter action="underline" strokeWidth={2} delay={600}>
                  <span className="whitespace-nowrap text-foreground">{role}</span>
                </Highlighter>
                {" at "}<strong className="whitespace-nowrap font-medium text-foreground">{employer}</strong>
                {" and co‑founder of "}<strong className="whitespace-nowrap font-medium text-foreground">{venture}.</strong>
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4 text-sm font-medium sm:gap-6">
                <a href="#projects" className="group inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-3 text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 sm:px-4">
                  View projects
                  <ArrowDown className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5" aria-hidden />
                </a>
                <a href="#contact" className="inline-flex min-h-11 items-center gap-2 rounded-sm underline-offset-4 hover:underline">
                  <Mail className="size-4" aria-hidden />
                  Get in touch
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-24">
          <div {...cssBlurFade({ delay: BLUR_FADE_DELAY * 2 })}>
            <SectionHeading>About</SectionHeading>
            <div className="mt-4 text-pretty leading-relaxed text-muted-foreground [&_strong]:font-semibold [&_strong]:text-foreground">
              <Markdown>{DATA.summary}</Markdown>
            </div>
            <a href="#hackathons" className="mt-1.5 inline-flex min-h-11 items-center gap-2.5 rounded-sm text-sm font-medium underline-offset-4 hover:underline">
              <span className="relative isolate grid size-6 place-items-center">
                <svg className="absolute inset-x-0 bottom-0 -z-10 h-4 w-6 -rotate-6 fill-[hsl(var(--marker))]" viewBox="0 0 24 16" aria-hidden="true">
                  <path d="M0 2 24 0 23 4 24 14 12 15 0 16 2 11 0 10Z" />
                </svg>
                <Trophy className="size-[18px]" aria-hidden />
              </span>
              {DATA.achievement}
              <ArrowDownRight aria-hidden className="size-4 text-muted-foreground" />
            </a>
          </div>
        </section>

        <section id="work" className="scroll-mt-24">
          <WorkSection work={DATA.work} asOf={new Date().toISOString()} />
        </section>

        <section id="education" className="scroll-mt-24">
          <div className="flex min-h-0 flex-col gap-y-6">
            <BlurFade delay={BLUR_FADE_DELAY}>
              <SectionHeading>Education</SectionHeading>
            </BlurFade>
            <div className="flex flex-col gap-8">
              {DATA.education.map((education, index) => {
                // Same grid as a work row: from sm the dates sit in a right-hand
                // column, then an empty 1rem track where a work row has its
                // chevron, so the two date columns end at the same x. On
                // phones the dates drop under the degree so the school name
                // keeps the width.
                const body = (
                  <>
                    <LogoImage
                      src={education.logoUrl}
                      alt=""
                      className="col-start-1 row-span-3 row-start-1 self-center shadow-sm ring-0 sm:row-span-2"
                    />
                    <div className="col-start-2 row-start-1 flex items-center gap-2 font-semibold leading-snug">
                      {education.school}
                      {education.href !== "#" && (
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 -translate-x-2 text-muted-foreground opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                          aria-hidden
                        />
                      )}
                    </div>
                    <div className="col-start-2 row-start-2 font-sans text-sm leading-snug text-muted-foreground">
                      {education.degree}
                    </div>
                    <div className="col-start-2 row-start-3 whitespace-nowrap text-xs tabular-nums text-muted-foreground sm:col-start-3 sm:row-span-2 sm:row-start-1 sm:self-center sm:text-right">
                      {education.start} - {education.end}
                    </div>
                  </>
                );
                const rowClass =
                  "group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1 sm:grid-cols-[auto_minmax(0,1fr)_auto_1rem]";
                return (
                  <BlurFade
                    key={education.school}
                    delay={BLUR_FADE_DELAY * 2 + index * 0.05}
                  >
                    {education.href !== "#" ? (
                      <Link
                        href={education.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={rowClass}
                      >
                        {body}
                      </Link>
                    ) : (
                      <div className={rowClass}>{body}</div>
                    )}
                  </BlurFade>
                );
              })}
            </div>
          </div>
        </section>

        <section id="skills" className="scroll-mt-24">
          <BlurFade delay={BLUR_FADE_DELAY}>
            <SectionHeading>Skills</SectionHeading>
            <dl className="mt-4 grid gap-y-3 text-sm leading-relaxed">
              {DATA.skills.map(({ group, items }) => (
                <div key={group} className="grid gap-x-3 sm:grid-cols-[8.75rem_1fr]">
                  <dt className="font-medium">{group}</dt>
                  <dd className="text-pretty text-muted-foreground">{items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </BlurFade>
        </section>

        <section id="github-contributions" className="scroll-mt-24">
          <BlurFade delay={BLUR_FADE_DELAY}>
            <div className="flex flex-col gap-4">
              <SectionHeading>GitHub contributions</SectionHeading>
              <GithubCalendar profile={DATA.contact.social.GitHub.url} />
            </div>
          </BlurFade>
        </section>

        <section id="projects" className="scroll-mt-24">
          <BlurFade delay={BLUR_FADE_DELAY}>
            <ProjectsSection />
          </BlurFade>
        </section>

        {/*
          Tools: the crawl path into /tools.

          A body link inside the main content flow, not just the Dock. The Dock
          is a real <Link> and does pass equity, but it is fixed-position chrome
          rendered after {children}; a link surrounded by topical prose is the
          path that actually gets followed, and indexation is the bottleneck this
          whole section exists to solve.

          Imports only the registry, never the widget map, so nothing here can
          drag widget code into the homepage bundle.
        */}
        {TOOLS_SECTION_LIVE && (
          <section id="tools" className="scroll-mt-24">
            <BlurFade delay={BLUR_FADE_DELAY}>
              <div className="flex min-h-0 flex-col gap-y-8">
                <SectionIntro pill="Tools" title="Free tools I built">
                  Small utilities I made for my own use and kept online. Most run
                  entirely in your browser: nothing is uploaded and nothing needs
                  an account. <Link
                    href="/tools"
                    className="font-medium text-foreground underline underline-offset-4"
                  >
                    Browse all tools
                  </Link>
                  .
                </SectionIntro>
                <ul className="mx-auto grid w-full max-w-[800px] grid-cols-1 gap-3 sm:grid-cols-3">
                  {toolsByRecency()
                    .slice(0, 3)
                    .map((tool) => (
                      <li key={tool.slug}>
                        <Link
                          href={`/tools/${tool.slug}`}
                          className="flex h-full flex-col gap-1 rounded-xl border border-border p-6 transition-all duration-200 hover:ring-2 hover:ring-muted"
                        >
                          <span className="font-semibold">{tool.title}</span>
                          <span className="text-xs leading-relaxed text-muted-foreground">
                            {tool.description}
                          </span>
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </BlurFade>
          </section>
        )}

        <section id="hackathons" className="scroll-mt-24">
          <BlurFade delay={BLUR_FADE_DELAY}>
            <HackathonsSection />
          </BlurFade>
        </section>

        <section id="contact" className="scroll-mt-24">
          <BlurFade delay={BLUR_FADE_DELAY}>
            <ContactSection />
          </BlurFade>
        </section>
      </main>
    </>
  );
}
