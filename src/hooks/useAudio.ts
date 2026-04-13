import { useCallback, useEffect, useRef, useState } from 'react';

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext {
  if (!audioCtx) audioCtx = new AudioContext();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

// ── Sound effects ──

function playTone(freq: number, duration: number, type: OscillatorType = 'sine', vol = 0.15, detune = 0) {
  const ctx = getCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  osc.detune.value = detune;
  gain.gain.setValueAtTime(vol, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration);
}

export function sfxClick() {
  playTone(800, 0.08, 'square', 0.06);
  playTone(1200, 0.06, 'square', 0.04);
}

export function sfxLaunch() {
  const ctx = getCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(120, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.5);
  gain.gain.setValueAtTime(0.12, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.7);
  osc.connect(gain).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.7);
  // engine rumble
  const noise = ctx.createOscillator();
  const ng = ctx.createGain();
  noise.type = 'sawtooth';
  noise.frequency.value = 60;
  ng.gain.setValueAtTime(0.06, ctx.currentTime);
  ng.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
  noise.connect(ng).connect(ctx.destination);
  noise.start();
  noise.stop(ctx.currentTime + 0.8);
}

export function sfxCorrect() {
  playTone(523, 0.12, 'sine', 0.12);
  setTimeout(() => playTone(659, 0.12, 'sine', 0.12), 100);
  setTimeout(() => playTone(784, 0.2, 'sine', 0.14), 200);
}

export function sfxWrong() {
  playTone(300, 0.2, 'square', 0.1);
  setTimeout(() => playTone(220, 0.3, 'square', 0.1), 150);
}

export function sfxBuild() {
  const ctx = getCtx();
  for (let i = 0; i < 4; i++) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = 400 + i * 200;
    gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.08 + 0.15);
    osc.connect(gain).connect(ctx.destination);
    osc.start(ctx.currentTime + i * 0.08);
    osc.stop(ctx.currentTime + i * 0.08 + 0.15);
  }
}

export function sfxResearch() {
  const ctx = getCtx();
  const notes = [440, 554, 659, 880];
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.06, ctx.currentTime + i * 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.1 + 0.3);
    osc.connect(gain).connect(ctx.destination);
    osc.start(ctx.currentTime + i * 0.1);
    osc.stop(ctx.currentTime + i * 0.1 + 0.3);
  });
}

export function sfxEndTurn() {
  playTone(330, 0.15, 'triangle', 0.08);
  setTimeout(() => playTone(440, 0.2, 'triangle', 0.08), 120);
}

export function sfxGameOver() {
  const notes = [440, 415, 392, 349, 330];
  notes.forEach((freq, i) => {
    setTimeout(() => playTone(freq, 0.4, 'sine', 0.1), i * 250);
  });
}

export function sfxStart() {
  const notes = [330, 440, 554, 659, 880];
  notes.forEach((freq, i) => {
    setTimeout(() => playTone(freq, 0.15, 'triangle', 0.1), i * 80);
  });
}

export function sfxSelectPlanet() {
  playTone(600, 0.06, 'sine', 0.05);
  setTimeout(() => playTone(900, 0.08, 'sine', 0.04), 40);
}

// ── Ambient Music ──

export function useAmbientMusic() {
  const nodesRef = useRef<{ oscs: OscillatorNode[]; gains: GainNode[]; master: GainNode } | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const start = useCallback(() => {
    if (nodesRef.current) return;
    const ctx = getCtx();
    const master = ctx.createGain();
    master.gain.value = 0.04;
    master.connect(ctx.destination);

    const oscs: OscillatorNode[] = [];
    const gains: GainNode[] = [];

    // Pad layers — slow evolving drone
    const freqs = [65.41, 98.0, 130.81, 196.0]; // C2, G2, C3, G3
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      osc.detune.value = Math.sin(i) * 5; // slight detuning
      gain.gain.value = 0.3 - i * 0.05;
      osc.connect(gain).connect(master);
      osc.start();
      oscs.push(osc);
      gains.push(gain);
    });

    // High shimmer
    const shimmer = ctx.createOscillator();
    const shimmerGain = ctx.createGain();
    shimmer.type = 'sine';
    shimmer.frequency.value = 523.25; // C5
    shimmerGain.gain.value = 0.05;
    // LFO for shimmer volume
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.15;
    lfoGain.gain.value = 0.04;
    lfo.connect(lfoGain).connect(shimmerGain.gain);
    lfo.start();
    shimmer.connect(shimmerGain).connect(master);
    shimmer.start();
    oscs.push(shimmer, lfo);
    gains.push(shimmerGain, lfoGain);

    nodesRef.current = { oscs, gains, master };
    setPlaying(true);
  }, []);

  const stop = useCallback(() => {
    if (!nodesRef.current) return;
    const { oscs, master } = nodesRef.current;
    const ctx = getCtx();
    master.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1);
    setTimeout(() => {
      oscs.forEach(o => { try { o.stop(); } catch {} });
      nodesRef.current = null;
      setPlaying(false);
    }, 1100);
  }, []);

  const toggleMute = useCallback(() => {
    if (!nodesRef.current) return;
    const newMuted = !muted;
    nodesRef.current.master.gain.value = newMuted ? 0 : 0.04;
    setMuted(newMuted);
  }, [muted]);

  useEffect(() => {
    return () => {
      if (nodesRef.current) {
        nodesRef.current.oscs.forEach(o => { try { o.stop(); } catch {} });
        nodesRef.current = null;
      }
    };
  }, []);

  return { playing, muted, start, stop, toggleMute };
}
