/* ============================================================
   Shared section heading: title on the left, optional action on
   the right, thin rule underneath. Used on every page so spacing
   and hierarchy stay identical.
   ============================================================ */
import type { ReactNode } from "react";

interface SectionHeadingProps {
  title: ReactNode;
  action?: ReactNode; // optional trailing element (e.g. an "All projects" link)
}

export default function SectionHeading({ title, action }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <h2 className="fluid-h3 font-bold text-foreground">{title}</h2>
      {action}
    </div>
  );
}
