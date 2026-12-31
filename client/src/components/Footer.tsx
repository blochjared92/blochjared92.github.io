/* ============================================================
   Site footer: copyright and social links.
   ============================================================ */
import { Github, Linkedin, Mail } from "lucide-react";
import { CONTACT } from "@/data/contact";

export default function Footer() {
   return (
       <footer
         className="border-t py-8 mt-auto"
          style={{ borderColor: "var(--border)", background: "color-mix(in srgb, var(--background) 80%, transparent)", backdropFilter: "blur(8px)" }}
       >
        <div className="container mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="fluid-small" style={{ color: "var(--muted-foreground)" }}>
              © {new Date().getFullYear()} Jared Bloch
            </div>
            <div className="flex items-center gap-[clamp(1rem,2vw,2rem)]">
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span className="fluid-small">LinkedIn</span>
              </a>
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="w-4 h-4" />
                <span className="fluid-small">GitHub</span>
              </a>
              <a
                href={CONTACT.mailto}
                className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span className="fluid-small">Email</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    );
  }
