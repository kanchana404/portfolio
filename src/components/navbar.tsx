import { ModeToggle } from "@/components/mode-toggle";
import { NavPageLinks } from "@/components/nav-page-links";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";

const SOCIAL_ITEMS = Object.values(DATA.contact.social).filter((social) => social.navbar);
const ICON_CLASS =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-full p-0 text-foreground/75 transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring min-[461px]:size-10 [@media(pointer:coarse)]:size-11";

function DockTooltip({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="top" sideOffset={8} className="overflow-visible rounded-xl px-4 py-2 text-sm">
        <p>{label}</p>
        <TooltipArrow className="fill-primary" />
      </TooltipContent>
    </Tooltip>
  );
}

export default function Navbar() {
  return (
    <nav
      aria-label="Site"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center bg-gradient-to-b from-transparent to-background pb-4 pt-9"
    >
      <div className="pointer-events-auto flex h-[54px] items-center rounded-full border bg-card/95 px-1 shadow-lg shadow-primary/10 backdrop-blur-xl min-[353px]:gap-px min-[353px]:px-1.5 min-[461px]:h-14 min-[461px]:gap-1 min-[461px]:px-2">
        <NavPageLinks items={DATA.navbar} />
        <Separator orientation="vertical" className="mx-px h-5 min-[353px]:mx-0.5" />
        {SOCIAL_ITEMS.map((social) => (
          <DockTooltip key={social.name} label={social.name}>
            <a
              href={social.url}
              aria-label={social.name}
              target="_blank"
              rel="noopener noreferrer"
              className={ICON_CLASS}
            >
              <social.icon aria-hidden className="size-5" />
            </a>
          </DockTooltip>
        ))}
        <Separator orientation="vertical" className="mx-px h-5 min-[353px]:mx-0.5" />
        <DockTooltip label="Theme">
          <ModeToggle className={`${ICON_CLASS} dark:text-foreground/75 [&_svg]:size-5`} />
        </DockTooltip>
      </div>
    </nav>
  );
}
