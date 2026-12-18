"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";

const INITIAL_COUNT = 4;
const TOOLBAR_BUTTON =
  "inline-flex min-h-11 items-center gap-1 rounded-md px-1.5 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

interface ProjectItem {
  title: string;
  card: ReactNode;
  detail: ReactNode;
}

/** Both views are server-rendered slots. Hidden cards and links stay in the HTML. */
export function ProjectsPager({ items, children }: { items: ProjectItem[]; children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const gridId = useId();
  const grid = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const origin = useRef<{ button: HTMLButtonElement; top: number } | null>(null);
  const reading = selected !== null;

  // The dock and hero link always lead to the grid, even when the URL already
  // ends in #projects and clicking again won't dispatch a hashchange.
  useEffect(() => {
    if (!reading) return;
    const onAnchor = (event: MouseEvent) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      if (
        event.target instanceof Element &&
        event.target.closest('a[href="#projects"],a[href="/#projects"]')
      ) {
        setSelected(null);
      }
    };
    document.addEventListener("click", onAnchor);
    return () => document.removeEventListener("click", onAnchor);
  }, [reading]);

  function toggleGrid() {
    // Measure after React reveals or hides the second group. The toggle itself
    // moves substantially, so keep focus on a visible card instead.
    flushSync(() => setExpanded(!expanded));
    const index = expanded ? 0 : INITIAL_COUNT;
    const button = grid.current?.children[index]?.querySelector("button");
    button?.focus({ preventScroll: true });
    if (expanded) grid.current?.closest("section")?.scrollIntoView();
    else button?.scrollIntoView({ block: "start" });
  }

  function openProject(index: number, button: HTMLButtonElement) {
    origin.current = { button, top: button.getBoundingClientRect().top };
    flushSync(() => setSelected(index));
    back.current?.focus({ preventScroll: true });
    back.current?.scrollIntoView({ block: "start" });
  }

  function returnToGrid() {
    flushSync(() => setSelected(null));
    if (!origin.current) return;
    const { button, top } = origin.current;
    button.focus({ preventScroll: true });
    // Restore the original card's viewport offset even after browsing other
    // projects. Keep its top clear of the dock after a resize.
    const offset = Math.max(0, Math.min(top, window.innerHeight - button.offsetHeight - 96));
    window.scrollBy(0, button.getBoundingClientRect().top - offset);
  }

  return (
    <>
      <div hidden={reading}>
        {children}
        <div id={gridId} ref={grid} className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-3.5">
          {items.map(({ title, card }, index) => (
            <div key={title} hidden={!expanded && index >= INITIAL_COUNT}>
              <BlurFade className="h-full" delay={0.08 + (index % INITIAL_COUNT) * 0.04}>
                <h3 className="h-full">
                  <button
                    type="button"
                    aria-label={`View ${title} details`}
                    onClick={(event) => openProject(index, event.currentTarget)}
                    className="group flex size-full scroll-mt-16 flex-col overflow-hidden rounded-xl border bg-card text-left transition-shadow hover:ring-2 hover:ring-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    {card}
                  </button>
                </h3>
              </BlurFade>
            </div>
          ))}
        </div>
        {items.length > INITIAL_COUNT && (
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={gridId}
            className="mx-auto mt-3.5 flex min-h-11 items-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            onClick={toggleGrid}
          >
            {expanded ? "Show fewer projects" : `Show all ${items.length} projects`}
            <ChevronDown className={expanded ? "size-4 rotate-180" : "size-4"} aria-hidden />
          </button>
        )}
      </div>
      <div
        hidden={!reading}
        onKeyDown={(event) => {
          if (event.key === "Escape") returnToGrid();
        }}
      >
        <div className="mb-4 flex items-center justify-between">
          <button
            type="button"
            ref={back}
            className={`${TOOLBAR_BUTTON} scroll-mt-6`}
            onClick={returnToGrid}
          >
            <ChevronLeft className="size-4" aria-hidden />
            All projects
          </button>
          {items.length > 1 && (
            <button
              type="button"
              className={TOOLBAR_BUTTON}
              onClick={() => setSelected((current) => ((current ?? 0) + 1) % items.length)}
            >
              Next project
              <ChevronRight className="size-4" aria-hidden />
            </button>
          )}
        </div>
        {items.map(({ title, detail }, index) => (
          <div key={title} hidden={index !== selected}>
            {detail}
          </div>
        ))}
      </div>
      <span className="sr-only" role="status">{reading && items[selected].title}</span>
    </>
  );
}
