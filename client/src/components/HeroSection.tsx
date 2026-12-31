/* ============================================================
   Homepage hero: who I am, where I work, and a photo.
   ============================================================ */
import { useEffect, useState } from "react";
import { EASE } from "@/lib/motion";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

const PROFILE_IMG = "/Israel_pic.webp";

const facts = [
  { label: "Work", value: "Application Infrastructure Engineer, Auto-Owners Insurance" },
  { label: "Education", value: "M.S. in Computer Science, NJIT (in progress)" },
  { label: "Certified", value: "Red Hat Certified System Administrator" },
];

const roles = [
  "DevOps Engineer",
  "OpenShift Administrator",
  "CI/CD Pipeline Builder",
  "Cloud Automation Enthusiast",
];

/* Types each role out, pauses, deletes it, and moves to the next.
   Screen readers get the full list once instead of every keystroke. */
function TypingText() {
  const reduceMotion = useReducedMotion();
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;
    const target = roles[roleIdx];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && displayed.length < target.length) {
      timeout = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 60);
    } else if (!deleting) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
    } else {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIdx, reduceMotion]);

  return (
    <>
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden="true" className="accent-text">
        {reduceMotion ? roles[0] : displayed}
        {!reduceMotion && (
          <span className="animate-pulse" style={{ WebkitTextFillColor: "var(--accent-2)" }}>|</span>
        )}
      </span>
    </>
  );
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

export default function HeroSection() {
  return (
    <section id="hero" className="page-top">
      <motion.div className="container" variants={container} initial="hidden" animate="show">
        <div className="grid items-center gap-10 lg:gap-16 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="order-last lg:order-first">
            <motion.h1 variants={item} className="fluid-h1 font-bold mb-3">
              Hi, I'm <span className="accent-text">Jared</span>.
            </motion.h1>
            <motion.p variants={item} className="typing-line font-semibold mb-6">
              <TypingText />
            </motion.p>
            <motion.p variants={item} className="fluid-body-lg text-foreground max-w-xl mb-4">
              I administer the OpenShift platform at Auto-Owners Insurance, with a focus on cluster
              operations, CI/CD automation, and observability.
            </motion.p>
            <motion.p variants={item} className="fluid-body text-muted-foreground max-w-xl mb-8">
              Outside of work, I'm pursuing a master's in computer science and building a homelab for
              hands-on work with infrastructure and automation.
            </motion.p>
            <motion.div variants={item} className="flex flex-wrap gap-3">
              <Link href="/about" className="btn btn-primary">
                More About Me <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/projects" className="btn btn-quiet">Projects</Link>
            </motion.div>
          </div>

          <motion.img
            variants={item}
            src={PROFILE_IMG}
            alt="Jared Bloch"
            className="rounded-2xl border object-cover aspect-square"
            style={{ width: "clamp(180px, 27vw, 340px)", borderColor: "var(--border)" }}
          />
        </div>

        <motion.dl variants={item} className="grid gap-6 sm:grid-cols-3 border-t mt-14 pt-8" style={{ borderColor: "var(--border)" }}>
          {facts.map(({ label, value }) => (
            <div key={label}>
              <dt className="fluid-small text-muted-foreground mb-1">{label}</dt>
              <dd className="fluid-small text-foreground font-medium">{value}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  );
}
