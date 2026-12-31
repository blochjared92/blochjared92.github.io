/* /projects: what's built, then what's planned. */
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

const built = projects.filter((p) => p.status !== "concept");
const planned = projects.filter((p) => p.status === "concept");

function Grid({ items }: { items: typeof projects }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((project) => <ProjectCard key={project.id} project={project} />)}
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <div className="page-top page-bottom">
      <div className="container">
        <h1 className="fluid-h1 font-bold mb-5">Projects</h1>
        <p className="fluid-body text-muted-foreground max-w-xl">
          Personal projects in platform engineering, automation, and application deployment.
        </p>
      </div>
      <section className="section">
        <div className="container">
          <SectionHeading title="Completed" />
          <Grid items={built} />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading title="Planned" />
          <Grid items={planned} />
        </div>
      </section>
    </div>
  );
}
