"use client";

import { LogoImage } from "@/components/logo-image";
import { MetaPill } from "@/components/meta-pill";
import {
  DISCLOSURE_TRIGGER_CLASS,
  DisclosureChevron,
  DisclosurePanel,
  DisclosureSurface,
} from "@/components/section/disclosure";
import type { DATA } from "@/data/resume";
import { cssBlurFade } from "@/lib/css-blur-fade";
import { formatDuration } from "@/lib/duration";
import { cn } from "@/lib/utils";
import { useEffect, useId, useState } from "react";

type WorkItem = (typeof DATA.work)[number];

const INITIAL_ROLES = 3;
const PINNED_COMPANY = "Cortana AI";

export default function WorkSection({
  work,
  asOf,
}: {
  work: readonly WorkItem[];
  /** Use the build date until hydration, then refresh ongoing roles. */
  asOf: string;
}) {
  const [showAll, setShowAll] = useState(false);
  const [openKeys, setOpenKeys] = useState<ReadonlySet<string>>(new Set());
  const [now, setNow] = useState(() => new Date(asOf));
  const baseId = useId();

  useEffect(() => setNow(new Date()), []);

  const pinned = work.find((item) => item.company === PINNED_COMPANY);
  const ordered = pinned ? [pinned, ...work.filter((item) => item !== pinned)] : [...work];

  const toggle = (key: string) =>
    setOpenKeys((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  return (
    <div>
      <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold leading-7 tracking-tight min-[370px]:text-xl">
          Work experience
        </h2>
        {work.length > INITIAL_ROLES && (
          <button
            type="button"
            aria-controls={baseId}
            aria-expanded={showAll}
            onClick={() => setShowAll((all) => !all)}
            className="group flex min-h-11 items-center gap-1 rounded-md px-0.5 text-[13px] font-medium text-foreground/70 underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {showAll ? "Fewer roles" : `All ${work.length} roles`}
            <DisclosureChevron open={showAll} className="size-3.5" />
          </button>
        )}
      </div>
      <div id={baseId} className="divide-y divide-border/70">
        {ordered.map((item, index) => {
          // Company alone is not unique (two Xleron roles), so key on the start too.
          const key = `${item.company}-${item.start}`;
          const isOpen = openKeys.has(key);
          const triggerId = `${baseId}-trigger-${index}`;
          const panelId = `${baseId}-panel-${index}`;
          const duration = formatDuration(item.start, item.end, now);

          return (
            // Keep all roles in the HTML. The first rows can paint before hydration.
            <div
              key={key}
              hidden={!showAll && index >= INITIAL_ROLES}
              {...cssBlurFade({ delay: 0.04 + (index % INITIAL_ROLES) * 0.04 })}
            >
              <DisclosureSurface open={isOpen}>
                <h3 className="m-0">
                  <button
                    type="button"
                    id={triggerId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(key)}
                    className={cn(
                      DISCLOSURE_TRIGGER_CLASS,
                      "grid cursor-pointer items-center gap-x-3 gap-y-1 py-4 font-normal md:gap-x-4",
                      "grid-cols-[auto_minmax(0,1fr)_auto] sm:grid-cols-[auto_minmax(0,1fr)_auto_auto]",
                      !isOpen && "hover:bg-muted/50"
                    )}
                  >
                    <LogoImage
                      src={item.logoUrl}
                      darkSrc={"logoUrlDark" in item ? item.logoUrlDark : undefined}
                      alt=""
                      className="col-start-1 row-span-3 row-start-1 mt-0.5 self-start bg-card shadow-sm ring-0 sm:row-span-2 sm:mt-0 sm:self-center"
                    />
                    <span className="col-start-2 row-start-1 font-semibold leading-snug text-foreground">
                      {item.company}
                    </span>
                    <span className="col-start-2 row-start-2 text-sm leading-snug text-muted-foreground">
                      {item.title}
                    </span>
                    {item.start && (
                      <span className="col-start-2 row-start-3 text-xs tabular-nums text-muted-foreground sm:col-start-3 sm:row-span-2 sm:row-start-1 sm:whitespace-nowrap">
                        {item.start} – {item.end || "Present"}
                      </span>
                    )}
                    <DisclosureChevron
                      open={isOpen}
                      className="col-start-3 row-span-3 row-start-1 sm:col-start-4 sm:row-span-2"
                    />
                  </button>
                </h3>
                <DisclosurePanel id={panelId} labelledBy={triggerId} open={isOpen}>
                  <div className="pb-4 pl-[3.25rem] pr-4 text-sm leading-relaxed text-muted-foreground md:pl-16">
                    <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
                      {duration && <span className="tabular-nums">{duration}</span>}
                      {item.badges.map((badge) => (
                        <MetaPill key={badge} className="text-[11px]">
                          {badge}
                        </MetaPill>
                      ))}
                    </div>
                    <p>{item.description}</p>
                  </div>
                </DisclosurePanel>
              </DisclosureSurface>
            </div>
          );
        })}
      </div>
    </div>
  );
}
