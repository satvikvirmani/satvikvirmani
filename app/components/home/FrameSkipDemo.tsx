"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Drag the slider to drop frames. Kept frames are sent; the rest are rebuilt on the receiver.
 * Mirrors how Skip2Smooth picks keyframes and interpolates the gaps.
 */
export default function FrameSkipDemo() {
  const [keep, setKeep] = useState(4);
  const total = 16;
  // A keyframe every `step` frames.
  const step = Math.max(1, Math.round(total / keep));
  const kept = Array.from({ length: total }, (_, i) => i % step === 0);
  const sent = kept.filter(Boolean).length;
  const saved = Math.round((1 - sent / total) * 100);
  return (
    <div className="demo s2s-demo">
      <figure className="frame frame--rgb">
        <Image src="/assets/projects/skip2smooth/skip2smooth.jpg" alt="Skip2Smooth app showing original and reconstructed video" width={1200} height={800} />
      </figure>
      <div className="panel">
        <div className="panel__head mono">
          <span>SENDER → RECEIVER</span>
          <span>{saved}% fewer frames sent</span>
        </div>
        <div className="strip" role="img" aria-label={`${sent} of ${total} frames sent, the rest interpolated`}>
          {kept.map((k, i) => (
            <span key={i} className={`strip__f ${k ? "is-key" : "is-gen"}`} style={{ ["--i" as string]: i }}>
              <i>{k ? "K" : "AI"}</i>
            </span>
          ))}
        </div>
        <label className="range mono">
          <span>Keyframes kept: {sent}</span>
          <input type="range" min={1} max={16} value={keep} onChange={(e) => setKeep(Number(e.target.value))} />
        </label>
        <ol className="pipeline mono" aria-label="Pipeline">
          <li>Video</li>
          <li>MSE · SSIM · LPIPS</li>
          <li>Keyframes</li>
          <li>Supabase</li>
          <li>FILM</li>
          <li>Smooth video</li>
        </ol>
        <p className="mono small">
          Sister repos:{" "}
          <a href="https://github.com/satvikvirmani/vidcompressorx" target="_blank" rel="noopener noreferrer">VidCompressorX ↗</a>{" "}
          <a href="https://github.com/satvikvirmani/s2s-gpu-metrics" target="_blank" rel="noopener noreferrer">s2s-gpu-metrics ↗</a>
        </p>
      </div>
    </div>
  );
}
