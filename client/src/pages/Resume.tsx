/* ============================================================
   /resume: draws the resume PDF across the full page width.
   It reads the PDF itself, so replacing
   client/public/resume-jared-bloch.pdf updates this page too.
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
// The "legacy" build supports browsers that are a few years old.
import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";
import workerUrl from "pdfjs-dist/legacy/build/pdf.worker.min.mjs?url";
import { Spinner } from "@/components/ui/spinner";
import { CONTACT } from "@/data/contact";

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

async function drawPage(page: pdfjs.PDFPageProxy, width: number) {
  const viewport = page.getViewport({ scale: width / page.getViewport({ scale: 1 }).width });
  const density = Math.min(Math.max(window.devicePixelRatio || 1, 1.5), 3);

  const sheet = document.createElement("div");
  sheet.className = "resume-sheet";
  sheet.style.height = `${viewport.height}px`;
  sheet.style.setProperty("--total-scale-factor", String(viewport.scale));

  const canvas = document.createElement("canvas");
  canvas.width = Math.floor(viewport.width * density);
  canvas.height = Math.floor(viewport.height * density);
  canvas.setAttribute("aria-hidden", "true");
  sheet.append(canvas);
  await page.render({ canvas, viewport, transform: [density, 0, 0, density, 0, 0] }).promise;

  // Invisible text on top, so it can be selected and read by screen readers.
  const text = document.createElement("div");
  text.className = "resume-text";
  sheet.append(text);
  await new pdfjs.TextLayer({ textContentSource: await page.getTextContent(), container: text, viewport }).render();

  for (const note of await page.getAnnotations()) {
    if (note.subtype !== "Link" || !note.url) continue;
    const [x1, y1] = viewport.convertToViewportPoint(note.rect[0], note.rect[1]);
    const [x2, y2] = viewport.convertToViewportPoint(note.rect[2], note.rect[3]);
    const link = document.createElement("a");
    link.href = note.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", note.url.replace(/^(https?:\/\/|mailto:)/, ""));
    link.style.cssText = `left:${Math.min(x1, x2)}px;top:${Math.min(y1, y2)}px;width:${Math.abs(x2 - x1)}px;height:${Math.abs(y2 - y1)}px`;
    sheet.append(link);
  }
  return sheet;
}

export default function Resume() {
  const holder = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    const el = holder.current!;
    const task = pdfjs.getDocument({ url: CONTACT.resume });
    let latest = 0; // only the newest draw is allowed to finish
    let drawnWidth = 0;
    let timer = 0;

    const draw = async () => {
      const width = el.clientWidth;
      if (!width || width === drawnWidth) return;
      drawnWidth = width;
      const run = ++latest;
      try {
        const pdf = await task.promise;
        const sheets: HTMLElement[] = [];
        for (let n = 1; n <= pdf.numPages; n++) sheets.push(await drawPage(await pdf.getPage(n), width));
        if (run !== latest) return;
        el.replaceChildren(...sheets);
        setState("ready");
      } catch (error) {
        if (run !== latest) return;
        console.error(error);
        setState("failed");
      }
    };

    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(draw, drawnWidth ? 200 : 0);
    });
    observer.observe(el);
    return () => {
      latest = -1;
      window.clearTimeout(timer);
      observer.disconnect();
      void task.destroy();
    };
  }, []);

  return (
    <div className="resume-page">
      <div className="flex items-center justify-between gap-4 mb-6">
        <h1 className="fluid-h3 font-bold">Resume</h1>
        <a href={CONTACT.resume} download="Jared-Bloch-Resume.pdf" className="btn btn-primary">
          <Download className="w-4 h-4" /> Download PDF
        </a>
      </div>
      {state === "loading" && (
        <div className="flex justify-center py-32"><Spinner className="size-6" style={{ color: "var(--accent-1)" }} /></div>
      )}
      {state === "failed" && (
        <p className="fluid-body text-muted-foreground py-16">
          The preview didn't load. You can still{" "}
          <a href={CONTACT.resume} className="text-link underline">open the PDF</a>.
        </p>
      )}
      <div ref={holder} />
    </div>
  );
}
