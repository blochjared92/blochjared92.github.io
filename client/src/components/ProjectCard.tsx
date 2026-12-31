/* Project card shared by the homepage and /projects. */
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/project/${project.id}`} className="card group flex flex-col h-full overflow-hidden">
      {project.image && (
        <div className="overflow-hidden border-b" style={{ aspectRatio: "16 / 9", borderColor: "var(--border)" }}>
          <img
            src={project.image}
            alt=""
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className="flex-1 flex flex-col p-6">
        <h3 className="fluid-h4 font-bold text-foreground mb-2">{project.title}</h3>
        <p className="fluid-small text-muted-foreground mb-6">{project.subtitle}</p>
        <p className="fluid-small mt-auto flex items-center justify-between gap-3">
          <span className="text-link inline-flex items-center gap-1.5">
            {project.status === "concept" ? "See the plan" : "Read more"}
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </span>
          {project.status === "concept" && <span className="text-muted-foreground">Planned</span>}
        </p>
      </div>
    </Link>
  );
}
