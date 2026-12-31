/* ============================================================
   Music button in the header. Opens a small player with
   play/pause, next/previous, volume, and the track list.
   Off by default. Nothing downloads until you press play.
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { Music, Pause, Play, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { TRACKS, useSound } from "./AudioController";

function Bars() {
  return (
    <span className="flex items-end gap-[2px] h-4" aria-hidden="true">
      {[0, 150, 300].map((delay) => (
        <span key={delay} className="eq-bar" style={{ animationDelay: `${delay}ms` }} />
      ))}
    </span>
  );
}

const roundButton =
  "w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors";

export default function MusicPlayer() {
  const { musicOn, track, volume, play, pause, setVolume } = useSound();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [location] = useLocation();

  useEffect(() => setOpen(false), [location]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const index = TRACKS.findIndex((t) => t.id === track);
  const skip = (by: number) => play(TRACKS[(index + by + TRACKS.length) % TRACKS.length].id);

  return (
    <div ref={root} className="relative">
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={musicOn ? `Music, playing ${TRACKS[index].label}` : "Music"}
        className={roundButton}
        style={musicOn ? { color: "var(--link)" } : undefined}
      >
        {musicOn ? <Bars /> : <Music className="w-[18px] h-[18px]" />}
      </button>

      {open && (
        <div
          role="group"
          aria-label="Music player"
          className="absolute right-0 top-full mt-2 w-72 rounded-2xl border p-4 z-[60]"
          style={{ borderColor: "oklch(1 0 0 / 14%)", background: "var(--card)", boxShadow: "0 20px 50px rgba(0,0,0,0.5)" }}
        >
          <p className="fluid-small text-muted-foreground">{musicOn ? "Now playing" : "Some music while you look around?"}</p>
          <p className="font-medium text-foreground mt-0.5" aria-live="polite">{TRACKS[index].label}</p>

          <div className="flex items-center justify-center gap-3 my-3">
            <button type="button" className={roundButton} onClick={() => skip(-1)} aria-label="Previous track"><SkipBack className="w-4 h-4" /></button>
            <button
              type="button"
              onClick={() => (musicOn ? pause() : play())}
              aria-label={musicOn ? "Pause" : "Play"}
              className="btn-primary w-12 h-12 rounded-full flex items-center justify-center"
            >
              {musicOn ? <Pause className="w-5 h-5" fill="currentColor" /> : <Play className="w-5 h-5 ml-0.5" fill="currentColor" />}
            </button>
            <button type="button" className={roundButton} onClick={() => skip(1)} aria-label="Next track"><SkipForward className="w-4 h-4" /></button>
          </div>

          <label className="flex items-center gap-3 text-muted-foreground">
            <Volume2 className="w-4 h-4 flex-shrink-0" />
            <input
              type="range" min={0} max={1} step={0.05} value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Volume"
              className="flex-1 min-w-0 h-6 cursor-pointer"
              style={{ accentColor: "var(--accent-1)" }}
            />
          </label>

          <ul className="border-t mt-3 pt-2" style={{ borderColor: "var(--border)" }}>
            {TRACKS.map((t) => {
              const current = t.id === track;
              return (
                <li key={t.id}>
                  <button
                    type="button"
                    onClick={() => play(t.id)}
                    aria-current={current || undefined}
                    className="w-full flex items-center justify-between rounded-lg px-2 py-2 text-sm text-left hover:bg-secondary transition-colors"
                    style={{ color: current ? "var(--link)" : "var(--muted-foreground)" }}
                  >
                    {t.label}
                    {current && musicOn && <Bars />}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
