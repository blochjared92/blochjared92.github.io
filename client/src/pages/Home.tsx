/* ============================================================
   Homepage: hero, projects, skills, certification, contact.
   Every section uses the same .section padding.
   ============================================================ */
import { Link } from "wouter";
import { ArrowRight, Award, ExternalLink } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import SkillsSection from "@/components/SkillsSection";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import ContactLinks from "@/components/ContactLinks";
import { projects } from "@/data/projects";
import { CONTACT } from "@/data/contact";

export default function Home() {
  return (
    <div className="page-bottom">
      <HeroSection />

      <section id="featured" className="section">
        <div className="container">
          <SectionHeading
            title="Projects"
            action={
              <Link href="/projects" className="text-link inline-flex items-center gap-1.5 fluid-small">
                All Projects <ArrowRight className="w-4 h-4" />
              </Link>
            }
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <SkillsSection />

      <section id="certifications" className="section">
        <div className="container">
          <SectionHeading title="Certification" />
          <a href={CONTACT.credly} target="_blank" rel="noopener noreferrer" className="card flex items-center gap-5 p-6">
            <Award className="w-7 h-7 flex-shrink-0" style={{ color: "var(--accent-1)" }} />
            <span className="flex-1 min-w-0">
              <span className="block fluid-body font-medium text-foreground">Red Hat Certified System Administrator (RHCSA)</span>
              <span className="block fluid-small text-muted-foreground mt-1">Red Hat, October 2025</span>
            </span>
            <span className="text-link hidden sm:inline-flex items-center gap-1.5 fluid-small">
              View Badge <ExternalLink className="w-3.5 h-3.5" />
            </span>
          </a>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container">
          <SectionHeading title="Get In Touch" />
          <p className="fluid-body text-muted-foreground max-w-xl mb-8">
            I'm always open to hearing about opportunities and connecting with other engineers
            working on platform engineering, OpenShift, and CI/CD.
          </p>
          <ContactLinks />
        </div>
      </section>
    </div>
  );
}
