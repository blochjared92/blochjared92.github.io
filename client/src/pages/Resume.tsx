/* ============================================================
   /resume: the resume as a normal page, styled like the PDF.
   Text reflows on phones, and the sheet stops growing on large
   screens. The words live in src/data/resume.ts.
   ============================================================ */
import type { ReactNode } from "react";
import { Download } from "lucide-react";
import { CONTACT } from "@/data/contact";
import { resume } from "@/data/resume";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function Resume() {
  return (
    <div className="page-bottom resume-page">
      <div className="resume-bar">
        <h1 className="fluid-h3 font-bold">Resume</h1>
        <a href={CONTACT.resume} download="Jared-Bloch-Resume.pdf" className="btn btn-primary">
          <Download className="w-4 h-4" /> Download PDF
        </a>
      </div>

      <article className="resume-sheet">
        <header>
          <p className="resume-name">{resume.name}</p>
          <ul className="resume-inline">
            {resume.titles.map((t) => <li key={t}>{t}</li>)}
            <li>Portfolio: <a href="/">blochjared92.github.io</a></li>
          </ul>
          <ul className="resume-inline">
            <li>{resume.location}</li>
            <li>{resume.phone}</li>
            <li><a href={CONTACT.mailto}>{CONTACT.mailto.replace("mailto:", "")}</a></li>
            <li>
              <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/jared-bloch2255</a>
            </li>
          </ul>
        </header>

        <Block title="Summary"><p>{resume.summary}</p></Block>

        <Block title="Professional Experience">
          {resume.experience.map((job) => (
            <div key={job.role} className="resume-entry">
              <div className="resume-row">
                <h3>{job.role}</h3>
                <span>{job.period}</span>
              </div>
              <p className="resume-company">{job.company}</p>
              <ul className="resume-points">
                {job.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </div>
          ))}
        </Block>

        <Block title="Technical Skills">
          {resume.skills.map(({ label, items }) => (
            <p key={label} className="resume-skill"><strong>{label}:</strong> {items}</p>
          ))}
        </Block>

        <Block title="Education & Certifications">
          {resume.education.map((ed) => (
            <div key={ed.title} className="resume-degree">
              <div className="resume-row">
                <h3>{ed.school ? `${ed.title} | ${ed.school}` : ed.title}</h3>
                <span>{ed.period}</span>
              </div>
              {ed.details && (
                <ul className="resume-inline">{ed.details.map((d) => <li key={d}>{d}</li>)}</ul>
              )}
            </div>
          ))}
        </Block>
      </article>
    </div>
  );
}
