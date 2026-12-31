/* ============================================================
   Homepage hero: who I am, where I work, and a photo.
   ============================================================ */
import { EASE } from "@/lib/motion";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

const PROFILE_IMG = "/Israel_pic.webp";

const facts = [
  { label: "Work", value: "Application Infrastructure Engineer, Auto-Owners Insurance" },
  { label: "School", value: "Working on an M.S. in Computer Science at NJIT" },
  { label: "Certified", value: "Red Hat Certified System Administrator" },
];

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
            <motion.h1 variants={item} className="fluid-h1 font-bold mb-6">
              Hi, I'm <span className="accent-text">Jared</span>.
            </motion.h1>
            <motion.p variants={item} className="fluid-body-lg text-foreground max-w-xl mb-4">
              I help run the OpenShift platform at Auto-Owners Insurance, and I like making
              deployments boring, in the best way.
            </motion.p>
            <motion.p variants={item} className="fluid-body text-muted-foreground max-w-xl mb-8">
              Outside of work I'm earning my master's in computer science, building out a homelab,
              and happy to play whatever board game you put in front of me.
            </motion.p>
            <motion.div variants={item} className="flex flex-wrap gap-3">
              <Link href="/about" className="btn btn-primary">
                More about me <ArrowRight className="w-4 h-4" />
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
