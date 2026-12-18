import { ProjectCard, ProjectDetail } from "@/components/project-card";
import { ProjectsPager } from "@/components/section/projects-pager";
import { SectionIntro } from "@/components/section/section-pill";
import { DATA } from "@/data/resume";

export default function ProjectsSection() {
  return (
    <ProjectsPager
      items={DATA.projects.map((project) => ({
        title: project.title,
        card: <ProjectCard project={project} />,
        detail: <ProjectDetail project={project} />,
      }))}
    >
      <SectionIntro pill="Projects" title="Selected work" titleMark="work">
        Storefronts, developer tools and AI applications.
      </SectionIntro>
    </ProjectsPager>
  );
}
