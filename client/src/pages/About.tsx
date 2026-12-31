/* ============================================================
   /about: intro, experience, school, interests, contact.
   The words and photos live in src/data/about.ts.
   ============================================================ */
import { useEffect } from "react";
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
        <h1 className="fluid-h1 font-bold mb-6">About me</h1>
        <div className="fluid-body text-muted-foreground max-w-2xl space-y-4">
          <p className="text-foreground">
            I'm an Application Infrastructure Engineer at Auto-Owners Insurance, where I help run
            the OpenShift platform our applications live on.
          </p>
          <p>
            I like this work because when it goes well, nobody notices. Developers ship their code,
            it shows up where it's supposed to, and everyone gets on with their day.
          </p>
          <p>
            Lately I've been putting together a homelab. It turns out that breaking your own
            infrastructure is a great way to learn how it works.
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
          <SectionHeading title="School" />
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
          <SectionHeading title="Outside of work" />
          <div className="grid gap-6 md:grid-cols-2">
            {interests.map(({ title, text, photos }) => (
              <article key={title} className="card overflow-hidden">
                {photos.length > 0 && (
                  <div className="flex gap-1" style={{ aspectRatio: "16 / 9" }}>
                    {photos.map((src) => (
                      <img key={src} src={src} alt="" loading="lazy" className="flex-1 min-w-0 h-full object-cover" />
                    ))}
                  </div>
                )}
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
          <SectionHeading title="Say hi" />
          <p className="fluid-body text-muted-foreground max-w-xl mb-8">
            Email is the easiest way to reach me. I'm open to hearing about opportunities, and just
            as happy to compare homelab notes.
          </p>
          <ContactLinks />
        </div>
      </section>
    </div>
  );
}
