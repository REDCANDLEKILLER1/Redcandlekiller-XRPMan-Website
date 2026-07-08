"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MusicTrack } from "@/content/media";

type RepeatMode = "off" | "all" | "one";

function formatTime(s: number): string {
  if (!Number.isFinite(s) || s < 0) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

/**
 * First-party audio player for the Music catalog. One <audio> element
 * drives the whole playlist: play/pause, previous/next, seek, shuffle,
 * and repeat (off / all / one). No third-party libraries.
 */
export function MusicPlayer({ tracks }: { tracks: MusicTrack[] }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<RepeatMode>("off");

  const track = tracks[index];

  const randomOther = useCallback(() => {
    if (tracks.length <= 1) return index;
    let n = index;
    while (n === index) n = Math.floor(Math.random() * tracks.length);
    return n;
  }, [index, tracks.length]);

  const goTo = useCallback((i: number) => {
    setIndex(i);
    setCurrent(0);
    setIsPlaying(true);
  }, []);

  const next = useCallback(() => {
    goTo(shuffle ? randomOther() : (index + 1) % tracks.length);
  }, [goTo, index, randomOther, shuffle, tracks.length]);

  const prev = useCallback(() => {
    const a = audioRef.current;
    // Restart the current track if we're more than 3s in.
    if (a && a.currentTime > 3) {
      a.currentTime = 0;
      return;
    }
    goTo(shuffle ? randomOther() : (index - 1 + tracks.length) % tracks.length);
  }, [goTo, index, randomOther, shuffle, tracks.length]);

  // Play/pause + load the selected track.
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    if (isPlaying) a.play().catch(() => setIsPlaying(false));
    else a.pause();
  }, [isPlaying, index]);

  const onEnded = useCallback(() => {
    const a = audioRef.current;
    if (repeat === "one" && a) {
      a.currentTime = 0;
      void a.play().catch(() => {});
      return;
    }
    const atEnd = !shuffle && index === tracks.length - 1;
    if (atEnd && repeat !== "all") {
      setIsPlaying(false);
      return;
    }
    next();
  }, [index, next, repeat, shuffle, tracks.length]);

  const seek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const a = audioRef.current;
    if (!a) return;
    const t = Number(e.target.value);
    a.currentTime = t;
    setCurrent(t);
  };

  const cycleRepeat = () =>
    setRepeat((r) => (r === "off" ? "all" : r === "all" ? "one" : "off"));

  const btn =
    "flex items-center justify-center rounded-full text-xr-text transition hover:text-xr-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-xr-green disabled:opacity-40";

  return (
    <div className="mt-3 rounded-card border border-xr-line bg-xr-panel/60 p-3">
      <audio
        ref={audioRef}
        src={track.src}
        preload="metadata"
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={onEnded}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Now playing */}
      <p className="truncate text-sm font-semibold text-xr-text">{track.title}</p>
      <p className="truncate text-xs text-xr-dim">
        {track.artist}
        {track.features ? ` · feat. ${track.features}` : ""}
      </p>

      {/* Seek bar */}
      <input
        type="range"
        min={0}
        max={duration || 0}
        step={0.1}
        value={current}
        onChange={seek}
        aria-label="Seek"
        className="mt-3 h-1 w-full cursor-pointer accent-xr-green"
      />
      <div className="mt-1 flex justify-between font-mono text-[10px] text-xr-dim">
        <span>{formatTime(current)}</span>
        <span>{formatTime(duration)}</span>
      </div>

      {/* Controls */}
      <div className="mt-2 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setShuffle((s) => !s)}
          aria-pressed={shuffle}
          aria-label="Shuffle"
          className={`${btn} h-8 w-8 ${shuffle ? "text-xr-green" : "text-xr-dim"}`}
        >
          <IconShuffle />
        </button>

        <div className="flex items-center gap-2">
          <button type="button" onClick={prev} aria-label="Previous track" className={`${btn} h-9 w-9`}>
            <IconPrev />
          </button>
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? "Pause" : "Play"}
            className={`${btn} h-11 w-11 border border-xr-green/50 text-xr-green`}
          >
            {isPlaying ? <IconPause /> : <IconPlay />}
          </button>
          <button type="button" onClick={next} aria-label="Next track" className={`${btn} h-9 w-9`}>
            <IconNext />
          </button>
        </div>

        <button
          type="button"
          onClick={cycleRepeat}
          aria-label={`Repeat: ${repeat}`}
          className={`${btn} relative h-8 w-8 ${repeat === "off" ? "text-xr-dim" : "text-xr-green"}`}
        >
          <IconRepeat />
          {repeat === "one" && (
            <span className="absolute -right-0.5 -top-0.5 rounded-full bg-xr-green px-1 text-[8px] font-bold leading-tight text-black">
              1
            </span>
          )}
        </button>
      </div>

      {/* Playlist */}
      <ul className="mt-3 max-h-56 space-y-0.5 overflow-y-auto border-t border-xr-line pt-2">
        {tracks.map((t, i) => (
          <li key={t.id}>
            <button
              type="button"
              onClick={() => goTo(i)}
              className={`flex w-full items-baseline gap-2 rounded px-2 py-1.5 text-left transition hover:bg-white/5 ${
                i === index ? "text-xr-green" : "text-xr-mist"
              }`}
              aria-current={i === index ? "true" : undefined}
            >
              <span className="w-4 shrink-0 text-center font-mono text-[10px] text-xr-dim">
                {i === index && isPlaying ? "▶" : i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-semibold">{t.title}</span>
                {t.features && (
                  <span className="block truncate text-[10px] text-xr-dim">
                    feat. {t.features}
                  </span>
                )}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── Icons (inline, currentColor) ───────────────────────────── */
function IconPlay() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}
function IconPause() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
    </svg>
  );
}
function IconPrev() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M7 6h2v12H7zM19 6v12l-9-6z" />
    </svg>
  );
}
function IconNext() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M15 6h2v12h-2zM5 6l9 6-9 6z" />
    </svg>
  );
}
function IconShuffle() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
    </svg>
  );
}
function IconRepeat() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M17 2l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3" />
    </svg>
  );
}
