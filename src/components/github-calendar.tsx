"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type ContributionLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";

type Day = {
  date: string;
  contributionCount: number;
  contributionLevel: ContributionLevel;
};

type Week = { contributionDays: Day[] };

type CalendarData = {
  totalContributions: number;
  weeks: Week[];
};

const LEVEL_CLASS: Record<ContributionLevel, string> = {
  NONE: "bg-neutral-100 dark:bg-neutral-800",
  FIRST_QUARTILE: "bg-neutral-300 dark:bg-neutral-600",
  SECOND_QUARTILE: "bg-neutral-500 dark:bg-neutral-400",
  THIRD_QUARTILE: "bg-neutral-700 dark:bg-neutral-200",
  FOURTH_QUARTILE: "bg-neutral-900 dark:bg-neutral-50",
};

const LEGEND_LEVELS: ContributionLevel[] = [
  "NONE",
  "FIRST_QUARTILE",
  "SECOND_QUARTILE",
  "THIRD_QUARTILE",
  "FOURTH_QUARTILE",
];

export default function GithubCalendar({ profile }: { profile: string }) {
  const [data, setData] = useState<CalendarData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Open on the latest weeks. On narrow screens the year is wider than the
  // column, and the interesting end is the right one; scroll there once the
  // grid exists. Visitors can still scroll back to see earlier weeks.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [data]);

  useEffect(() => {
    fetch("/api/github-contributions")
      .then((res) => res.json())
      .then((json) => {
        if (json.error) setError(json.error);
        else setData(json);
      })
      .catch(() => setError("Failed to load contributions"));
  }, []);

  const profileLink = (
    <a
      className="inline-flex w-fit items-center gap-1 rounded-sm text-sm font-medium underline underline-offset-4 hover:decoration-2"
      href={profile}
      target="_blank"
      rel="noopener noreferrer"
    >
      GitHub profile
      <ArrowUpRight aria-hidden className="size-3.5" />
    </a>
  );

  if (error) return profileLink;

  if (!data) {
    return <div className="h-[140px] w-full animate-pulse rounded-md bg-muted" />;
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <p className="text-sm text-muted-foreground">
          <span className="font-medium tabular-nums text-foreground">
            {data.totalContributions.toLocaleString()}
          </span>
          {" contributions in the last year"}
        </p>
        {profileLink}
      </div>

      {/*
        data-lenis-prevent-horizontal: Lenis otherwise claims any wheel event
        with a vertical component, so a mostly sideways trackpad swipe moved
        the page instead of the calendar. Vertical wheel stays smoothed.
        A named, focusable region, so keyboard users can scroll it too.
      */}
      <div
        ref={scrollRef}
        role="region"
        aria-label="GitHub contributions calendar"
        tabIndex={0}
        data-lenis-prevent-horizontal
        className="overflow-x-auto rounded-sm pb-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <div className="flex min-w-[36rem] gap-[3px]">
          {data.weeks.map((week, wi) => {
            // The first week may start mid-week, so pad the top so each row
            // lines up with the correct weekday (Sun at top, like GitHub).
            const pad =
              wi === 0
                ? new Date(week.contributionDays[0].date).getUTCDay()
                : 0;
            return (
              <div key={wi} className="flex flex-1 flex-col gap-[3px]">
                {Array.from({ length: pad }).map((_, i) => (
                  <div key={`pad-${i}`} className="aspect-square rounded-[2px]" />
                ))}
                {week.contributionDays.map((day) => (
                  <div
                    key={day.date}
                    title={`${day.contributionCount} contribution${
                      day.contributionCount === 1 ? "" : "s"
                    } on ${new Date(day.date).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                      // GitHub's dates are calendar days ("2026-09-28", read
                      // as UTC midnight). Formatting them in the visitor's
                      // zone showed the day before west of UTC.
                      timeZone: "UTC",
                    })}`}
                    className={`size-[11px] rounded-[2px] ${
                      LEVEL_CLASS[day.contributionLevel]
                    }`}
                  />
                ))}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-1 self-end text-xs text-muted-foreground">
        <span>Less</span>
        {LEGEND_LEVELS.map((lvl) => (
          <span
            key={lvl}
            className={`size-[11px] rounded-[2px] ${LEVEL_CLASS[lvl]}`}
          />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
