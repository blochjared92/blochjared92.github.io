/* Email, LinkedIn and GitHub buttons. */
import { Github, Linkedin, Mail } from "lucide-react";
import { CONTACT } from "@/data/contact";

export default function ContactLinks() {
  return (
    <div className="flex flex-wrap gap-3">
      <a href={CONTACT.mailto} className="btn btn-primary"><Mail className="w-4 h-4" /> Email me</a>
      <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-quiet"><Linkedin className="w-4 h-4" /> LinkedIn</a>
      <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="btn btn-quiet"><Github className="w-4 h-4" /> GitHub</a>
    </div>
  );
}
