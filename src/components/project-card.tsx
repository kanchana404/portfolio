import { previews, ProjectArt, ProjectPreview } from "@/components/project-art";
import { ProjectImage } from "@/components/project-image";
import type { DATA } from "@/data/resume";
import { ArrowUpRight, ChevronRight } from "lucide-react";

type Project = (typeof DATA.projects)[number];

/** The interactive button lives in ProjectsPager. The artwork stays on the server. */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <>
      <span className="block aspect-video w-full shrink-0 overflow-hidden bg-muted">
        <ProjectArt artwork={project.artwork} />
      </span>
      <span className="grid grid-cols-[1fr_auto] items-center gap-x-2 gap-y-1 px-4 py-3">
        <span className="font-semibold leading-snug tracking-tight">{project.title}</span>
        <span className="text-[13px] font-normal leading-snug text-muted-foreground">
          {`${project.category} · `}<time className="tabular-nums">{project.dates}</time>
        </span>
        <ChevronRight
          aria-hidden
          className="col-start-2 row-span-2 row-start-1 size-4 text-muted-foreground group-hover:text-foreground"
        />
      </span>
    </>
  );
}

export function ProjectDetail({ project }: { project: Project }) {
  const { artwork, title, image, description, technologies, links } = project;
  const concept = previews[artwork];
  const destinations = links.filter((link) => link.href.startsWith("https://"));

  return (
    <article>
      <figure className="mb-4">
        <div className="relative aspect-video overflow-hidden rounded-xl border bg-muted">
          {concept ? <ProjectPreview artwork={artwork} /> : <ProjectImage src={image} alt="" />}
        </div>
        <figcaption className="mt-1.5 text-xs text-muted-foreground">
          {concept ? "Interface concept · Sample content" : "Project illustration"}
        </figcaption>
      </figure>
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-1 text-pretty text-[15px] leading-relaxed text-muted-foreground">
        {description}
      </p>
      <p className="mt-2 text-sm font-medium">{technologies.join(" · ")}</p>
      {destinations.length > 0 && (
        <div className="mt-1.5 flex flex-wrap gap-x-4">
          {destinations.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 rounded-sm text-sm font-medium underline decoration-muted-foreground underline-offset-4 hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {link.type}
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
