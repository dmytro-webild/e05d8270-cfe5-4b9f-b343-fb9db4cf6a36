import { useCallback, useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

export default function CameraFlashEffect() {
  const reduce = useReducedMotion();
  const [flashOpacity, setFlashOpacity] = useState(0);
  const [flashShot, setFlashShot] = useState<number | null>(null);
  const [active, setActive] = useState(true);

  const runFlashSequence = useCallback(() => {
    if (reduce) {
      setFlashOpacity(0.5);
      setTimeout(() => setFlashOpacity(0), 400);
      return;
    }

    // Synthesized Web Audio camera shutter click
    const playShutterSound = () => {
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        if (ctx.state === "suspended") {
          ctx.resume().catch(() => {});
        }

        const bufferSize = ctx.sampleRate * 0.04;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.2));
        }

        const source = ctx.createBufferSource();
        source.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = "highpass";
        filter.frequency.value = 1200;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);

        source.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        source.start();
      } catch {
        // Fallback gracefully if browser restricts audio
      }
    };

    // Camera shoot multi-flash sequence (3 rapid studio flashes)
    // Shot 1
    setTimeout(() => {
      setFlashShot(1);
      setFlashOpacity(0.95);
      playShutterSound();
      setTimeout(() => setFlashOpacity(0), 130);
    }, 180);

    // Shot 2
    setTimeout(() => {
      setFlashShot(2);
      setFlashOpacity(0.85);
      playShutterSound();
      setTimeout(() => setFlashOpacity(0), 110);
    }, 420);

    // Shot 3: Main Strobe Burst
    setTimeout(() => {
      setFlashShot(3);
      setFlashOpacity(1);
      playShutterSound();
      setTimeout(() => {
        setFlashOpacity(0);
        setFlashShot(null);
      }, 480);
    }, 680);

    // Complete sequence
    setTimeout(() => {
      setActive(false);
    }, 1400);
  }, [reduce]);

  useEffect(() => {
    runFlashSequence();

    const handleCustomTrigger = () => {
      setActive(true);
      runFlashSequence();
    };

    window.addEventListener("camera:flash", handleCustomTrigger);
    return () => window.removeEventListener("camera:flash", handleCustomTrigger);
  }, [runFlashSequence]);

  if (!active && flashOpacity === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden"
    >
      {/* Whole-site illuminating flash screen */}
      <div
        className="absolute inset-0 bg-white transition-opacity duration-75 ease-out"
        style={{ opacity: flashOpacity }}
      />

      {/* Camera Shoot Lens Flare & Viewfinder HUD overlay during flash */}
      {flashOpacity > 0.2 && (
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Central Flash Burst Light */}
          <div className="size-[90vw] max-w-[1000px] aspect-square rounded-full bg-radial from-white via-white/80 to-transparent blur-3xl opacity-90 animate-ping" />

          {/* Shutter Grid Overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-25">
            <div className="h-px w-full bg-black" />
            <div className="h-full w-px bg-black" />
            <div className="size-[50vmin] rounded-full border border-black/40" />
          </div>

          {/* Flash Status HUD */}
          {flashShot && (
            <div className="absolute top-8 right-8 font-mono text-[11px] uppercase tracking-widest text-black font-bold bg-white/90 px-3 py-1.5 rounded shadow-lg">
              [⚡ CAMERA SHOOT // FLASH {flashShot}/3]
            </div>
          )}
        </div>
      )}
    </div>
  );
}
