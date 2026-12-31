/* ============================================================
   Shared section heading: title on the left, optional action on
   the right, thin rule underneath.

   When it scrolls into view the title slides in and a short accent
   line draws itself on the rule. On hover the line runs the full
   width and the title picks up the accent gradient.
   (Styles: .section-heading in index.css)
   ============================================================ */
import { useRef, type ReactNode } from "react";
import { useInView } from "framer-motion";

interface SectionHeadingProps {
  title: ReactNode;
  action?: ReactNode; // optional trailing element (e.g. an "All Projects" link)
}

export default function SectionHeading({ title, action }: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  return (
    <div ref={ref} className="section-heading" data-seen={seen || undefined}>
      <h2 className="fluid-h3 font-bold">{title}</h2>
      {action}
    </div>
  );
}
