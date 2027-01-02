/* ============================================================
   /about: intro, experience, school, interests, contact.
   The words and photos live in src/data/about.ts.
   ============================================================ */
import { useEffect } from "react";
import { ImagePlus } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ContactLinks from "@/components/ContactLinks";
import HelmetIcon from "@/components/HelmetIcon";
import { experience, education, interests } from "@/data/about";

export default function About() {
  // This page loads on demand, so the browser can't find #anchors by itself.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <div className="page-top page-bottom">
      <header className="container">
        <h1 className="fluid-h1 font-bold mb-6">About Me</h1>
        <div className="fluid-body text-muted-foreground max-w-2xl space-y-4">
          <p className="text-foreground">
            I'm an Application Infrastructure Engineer and OpenShift Administrator at Auto-Owners
            Insurance. My work covers cluster administration, CI/CD automation, platform security,
            and observability.
          </p>
          <p>
            My goal is to make deployments boring, in the best way: automated, repeatable, and easy
            to monitor.
          </p>
          <p>
            Outside of work, I'm pursuing a master's in computer science and building a homelab for
            hands-on work with infrastructure and automation.
          </p>
        </div>
      </header>

      <section id="experience" className="section">
        <div className="container">
          <SectionHeading title="Experience" />
          {experience.map((job) => (
            <article key={job.role} className="list-row md:grid-cols-[14rem_minmax(0,1fr)]">
              <p className="fluid-small text-muted-foreground md:pt-1">{job.period}</p>
              <div className="max-w-2xl">
                <h3 className="fluid-h4 font-semibold text-foreground">{job.role}</h3>
                <p className="fluid-body mt-1 mb-4" style={{ color: "var(--link)" }}>{job.company}</p>
                <ul className="bullets fluid-body text-muted-foreground">
                  {job.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="education" className="section">
        <div className="container">
          <SectionHeading title="Education" />
          {education.map((ed) => (
            <article key={ed.degree} className="list-row md:grid-cols-[14rem_minmax(0,1fr)]">
              <p className="fluid-small text-muted-foreground md:pt-1">{ed.period}</p>
              <div className="max-w-2xl">
                <h3 className="fluid-h4 font-semibold text-foreground">{ed.degree}</h3>
                <p className="fluid-body mt-1 mb-4" style={{ color: "var(--link)" }}>{ed.school}</p>
                <ul className="bullets fluid-body text-muted-foreground">
                  {ed.points.map((point) => <li key={point}>{point}</li>)}
                  {ed.goGreen && (
                    <li>Go Green! <HelmetIcon className="inline-block w-5 h-5 ml-1 align-[-0.2em]" /></li>
                  )}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="interests" className="section">
        <div className="container">
          <SectionHeading title="Outside of Work" />
          <div className="grid gap-6 md:grid-cols-2">
            {interests.map(({ title, text, photos, slots }) => (
              <article key={title} className="card overflow-hidden">
                <div className="flex gap-1" style={{ aspectRatio: "16 / 9" }}>
                  {slots.map((label, i) =>
                    photos[i] ? (
                      <img key={label} src={photos[i]} alt={label} loading="lazy" className="flex-1 min-w-0 h-full object-cover" />
                    ) : (
                      <div key={label} className="photo-placeholder flex-1 min-w-0">
                        <ImagePlus className="w-6 h-6" aria-hidden="true" />
                        <span>{label}</span>
                      </div>
                    )
                  )}
                </div>
                <div className="p-6">
                  <h3 className="fluid-h4 font-semibold text-foreground mb-2">{title}</h3>
                  <p className="fluid-body text-muted-foreground">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container">
          <SectionHeading title="Get In Touch" />
          <p className="fluid-body text-muted-foreground max-w-xl mb-8">
            Email is the best way to reach me. I'm always open to hearing about opportunities and
            connecting with other engineers.
          </p>
          <ContactLinks />
        </div>
      </section>
    </div>
  );
}
