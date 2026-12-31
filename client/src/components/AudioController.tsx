/* ============================================================
   AudioController - optional background music. Off by default,
   never autoplays. A single <audio> element is routed through
   the Web Audio API so the particle background can react to
   whatever's currently playing. The controls are in MusicPlayer.

   Tracks live in /client/public/audio/. Track preference persists
   in localStorage.
   ============================================================ */
import { createContext, useContext, useEffect, useRef, useState, useCallback } from "react";
import type { ReactNode } from "react";

export type TrackId = "midnight-blue" | "sunrise" | "atmosphere" | "realize";

export const TRACKS: { id: TrackId; label: string; src: string }[] = [
  { id: "midnight-blue", label: "Midnight Blue", src: "/audio/midnight-blue.mp3" },
  { id: "sunrise", label: "Sunrise", src: "/audio/sunrise.mp3" },
  { id: "atmosphere", label: "Atmosphere", src: "/audio/atmosphere.mp3" },
  { id: "realize", label: "Realize", src: "/audio/realize.mp3" },
];

interface AudioAPI {
  musicOn: boolean;
  track: TrackId;
  volume: number; // 0 to 1
  play: (id?: TrackId) => void;
  pause: () => void;
  setVolume: (volume: number) => void;
  getAnalyser: () => AnalyserNode | null;
}
const AudioContext_ = createContext<AudioAPI>({
  musicOn: false,
  track: "midnight-blue",
  volume: 0.6,
  play: () => {},
  pause: () => {},
  setVolume: () => {},
  getAnalyser: () => null,
});
export const useSound = () => useContext(AudioContext_);

const DEFAULT_TRACK: TrackId = "midnight-blue";

export function AudioProvider({ children }: { children: ReactNode }) {
  const [musicOn, setMusicOn] = useState(false);
  const [track, setTrack] = useState<TrackId>(() => {
    if (typeof window === "undefined") return DEFAULT_TRACK;
    const saved = localStorage.getItem("jb_track");
    return (TRACKS.some((t) => t.id === saved) ? saved : DEFAULT_TRACK) as TrackId;
  });
  const [volume, setVolumeState] = useState(() => {
    const saved = Number(localStorage.getItem("jb_volume") ?? NaN);
    return saved >= 0 && saved <= 1 ? saved : 0.6;
  });
  const volumeRef = useRef(volume);
  const pauseTimer = useRef(0);

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  // One <audio> element, reused across tracks. Created lazily so nothing
  // loads until the user actually opts in.
  const getAudioEl = useCallback(() => {
    if (!audioElRef.current) {
      const el = new Audio();
      el.loop = true;
      el.preload = "none";
      audioElRef.current = el;
    }
    return audioElRef.current;
  }, []);

  // Routes the <audio> element through gain -> analyser -> speakers, so the
  // reactive background glow (see ParticleField) can read the spectrum.
  const getCtx = useCallback(() => {
    const el = getAudioEl();
    if (!ctxRef.current) {
      const AC = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AC();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.8;
      const gain = ctx.createGain();
      gain.gain.value = 0;
      const source = ctx.createMediaElementSource(el);
      source.connect(gain);
      gain.connect(analyser);
      analyser.connect(ctx.destination);
      ctxRef.current = ctx;
      analyserRef.current = analyser;
      gainRef.current = gain;
    }
    if (ctxRef.current.state === "suspended") ctxRef.current.resume();
    return ctxRef.current;
  }, [getAudioEl]);

  const getAnalyser = useCallback(() => analyserRef.current, []);

  const playTrack = useCallback((id: TrackId) => {
    const meta = TRACKS.find((t) => t.id === id);
    if (!meta) return;
    const ctx = getCtx();
    const el = getAudioEl();
    const gain = gainRef.current!;

    window.clearTimeout(pauseTimer.current);
    // Resuming the same track picks up where it left off.
    if (!el.src.endsWith(meta.src)) el.src = meta.src;
    gain.gain.cancelScheduledValues(ctx.currentTime);
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(volumeRef.current, ctx.currentTime + 0.8);
    el.play().catch(() => {});
  }, [getCtx, getAudioEl]);

  const stopMusic = useCallback(() => {
    const ctx = ctxRef.current;
    const gain = gainRef.current;
    const el = audioElRef.current;
    if (!ctx || !gain || !el) return;
    gain.gain.cancelScheduledValues(ctx.currentTime);
    gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
    pauseTimer.current = window.setTimeout(() => el.pause(), 350);
  }, []);

  // Start/stop + switch tracks
  useEffect(() => {
    if (musicOn) {
      playTrack(track);
    } else {
      stopMusic();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [musicOn, track]);

  useEffect(() => { localStorage.setItem("jb_track", track); }, [track]);

  const play = useCallback((id?: TrackId) => {
    getCtx(); // has to start inside the click, or browsers block it
    if (id) setTrack(id);
    setMusicOn(true);
  }, [getCtx]);

  const pause = useCallback(() => setMusicOn(false), []);

  const setVolume = useCallback((next: number) => {
    volumeRef.current = next;
    setVolumeState(next);
    localStorage.setItem("jb_volume", String(next));
    const ctx = ctxRef.current;
    const gain = gainRef.current;
    if (!ctx || !gain || audioElRef.current?.paused) return;
    gain.gain.cancelScheduledValues(ctx.currentTime);
    gain.gain.setTargetAtTime(next, ctx.currentTime, 0.03);
  }, []);

  // Stop playback if the whole provider unmounts.
  useEffect(() => () => { audioElRef.current?.pause(); }, []);

  return (
    <AudioContext_.Provider value={{ musicOn, track, volume, play, pause, setVolume, getAnalyser }}>
      {children}
    </AudioContext_.Provider>
  );
}
