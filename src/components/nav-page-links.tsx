"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Only the short list of labels and destinations crosses the client boundary. */
export function NavPageLinks({
  items,
}: {
  items: readonly { href: string; label: string }[];
}) {
  const pathname = usePathname();
  const [inProjects, setInProjects] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;
    const projects = document.getElementById("projects");
    if (!projects) return;

    // Watch the upper reading area so a glimpse under the dock doesn't
    // select Projects. IntersectionObserver percentages use the root width.
    let observer: IntersectionObserver;
    const observe = () => {
      observer?.disconnect();
      observer = new IntersectionObserver(
        ([entry]) => setInProjects(entry.isIntersecting),
        { rootMargin: `-80px 0px -${Math.floor(window.innerHeight * 0.6)}px 0px` }
      );
      observer.observe(projects);
    };
    observe();
    window.addEventListener("resize", observe);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, [pathname]);

  const active = pathname === "/" && inProjects ? "/#projects" : pathname;
  return items.map(({ href, label }) => (
    <a
      key={href}
      href={href === "/" && pathname === "/" ? "/#hero" : href}
      aria-current={
        active === href || active.startsWith(`${href}/`) ? "location" : undefined
      }
      className="inline-flex h-10 min-w-11 items-center justify-center rounded-full px-[5px] text-[13px] font-medium text-foreground/75 transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-[current=location]:bg-primary aria-[current=location]:text-primary-foreground min-[353px]:px-2 min-[461px]:px-3 min-[461px]:text-sm [@media(pointer:coarse)]:h-11"
    >
      {label}
    </a>
  ));
}
