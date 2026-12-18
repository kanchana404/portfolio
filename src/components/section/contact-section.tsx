import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { Highlighter } from "@/components/magicui/highlighter";
import { DATA } from "@/data/resume";
import { ArrowUpRight, Mail } from "lucide-react";

// Underlined at rest, not only on hover: the link blue against the muted
// paragraph grey is 1.04:1 (1.14:1 dark), so colour alone does not mark them
// as links (WCAG 1.4.1). Hover thickens the line.
const LINK_CLASS =
  "inline-flex min-h-11 items-center gap-1.5 rounded-sm text-link underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

export default function ContactSection() {
  return (
    <div className="relative rounded-xl border px-5 pb-6 pt-10 sm:px-10">
      <div className="absolute -top-4 left-1/2 z-10 -translate-x-1/2 rounded-xl border bg-primary px-4 py-1">
        <span className="text-sm font-medium text-background">Contact</span>
      </div>
      {/*
        The grid fades out over the top half of the card. On phones it stops at
        80px, above the paragraph: the paragraph's first line sat inside it and
        a grid dot under the muted text dropped the contrast to 4.07:1.
      */}
      <div className="absolute inset-x-0 top-0 h-20 overflow-hidden rounded-xl sm:h-1/2" aria-hidden>
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative flex flex-col items-center gap-3 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
          {"Get in "}
          <Highlighter action="underline" strokeWidth={3} isView delay={200}>
            touch
          </Highlighter>
        </h2>
        <p className="text-balance text-muted-foreground">
          I’m open to new roles and collaborations.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-5 text-sm font-medium">
          <a href={DATA.contact.social.email.url} className={LINK_CLASS}>
            <Mail aria-hidden className="size-4" />
            Email me
          </a>
          <a
            href={DATA.contact.social.LinkedIn.url}
            target="_blank"
            rel="noopener noreferrer"
            className={LINK_CLASS}
          >
            LinkedIn
            <ArrowUpRight aria-hidden className="size-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
