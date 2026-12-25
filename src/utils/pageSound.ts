// Subtle synthesized paper page-turn rustle via Web Audio API (no external audio assets needed)
let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

export function playPaperTurnSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const duration = 0.34;
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);

    // Filtered soft noise shaped like paper lifting & settling
    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      const white = Math.random() * 2 - 1;
      // Gentle pink-ish smoothing
      lastOut = (lastOut + 0.08 * white) / 1.08;
      // Soft two-phase envelope (lift swish + gentle settle)
      const liftEnv = Math.sin(Math.PI * Math.min(1, t / 0.65)) * 0.85;
      const settleEnv =
        t > 0.55 ? Math.sin(Math.PI * ((t - 0.55) / 0.45)) * 0.45 : 0;
      data[i] = lastOut * (liftEnv + settleEnv) * 1.4;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1600, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(900, ctx.currentTime + duration);
    filter.Q.value = 0.85;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.14, ctx.currentTime + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start();
    noise.stop(ctx.currentTime + duration);
  } catch {
    // Ignore audio errors if autoplay policy blocks
  }
}
