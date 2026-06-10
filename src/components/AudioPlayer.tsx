import React, { useEffect, useRef, useState } from 'react';
import { Music, Volume2, VolumeX } from 'lucide-react';

const NOTES: Record<string, number> = {
  'F4': 349.23, 'A4': 440.00, 'C5': 523.25, 'E5': 659.25,
  'C4': 261.63, 'E4': 329.63, 'G4': 392.00, 'B4': 493.88,
  'A3': 220.00, 'D4': 293.66, 'F5': 698.46, 'G5': 783.99,
  'B5': 987.77, 'A5': 880.00
};

// Dreamy music box melody sequence (note: name, delay: beats)
const MELODY = [
  'A4', 'C5', 'E5', 'A5', 'E5', 'C5',
  'G4', 'B4', 'D4', 'G5', 'D4', 'B4',
  'F4', 'A4', 'C5', 'F5', 'C5', 'A4',
  'E4', 'G4', 'B4', 'E5', 'B4', 'G4'
];

interface AudioPlayerProps {
  autoPlayTrigger?: boolean;
}

export default function AudioPlayer({ autoPlayTrigger = false }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const noteIndexRef = useRef(0);

  const startSynth = () => {
    if (!audioCtxRef.current) {
      // Create new audio context
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      audioCtxRef.current = new AudioCtxClass();
    }

    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }

    setIsPlaying(true);
    playNextNote();
  };

  const playNextNote = () => {
    if (!audioCtxRef.current || audioCtxRef.current.state === 'suspended') return;
    
    const index = noteIndexRef.current;
    const noteName = MELODY[index];
    const freq = NOTES[noteName] || 440;

    // Create custom oscillator for soft music box chime
    const osc = audioCtxRef.current.createOscillator();
    const gainNode = audioCtxRef.current.createGain();

    osc.type = 'triangle'; // Gives a warm, soft wooden chime tone
    osc.frequency.setValueAtTime(freq, audioCtxRef.current.currentTime);

    // Filter to sweeten frequencies
    const filter = audioCtxRef.current.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, audioCtxRef.current.currentTime);

    // Fade in and decay envelope
    gainNode.gain.setValueAtTime(0, audioCtxRef.current.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.08, audioCtxRef.current.currentTime + 0.05); // low volume background
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtxRef.current.currentTime + 1.8);

    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioCtxRef.current.destination);

    osc.start();
    osc.stop(audioCtxRef.current.currentTime + 1.8);

    // Move to next note
    noteIndexRef.current = (index + 1) % MELODY.length;

    // Schedule next note chime (spaced by 350ms for sweet flow)
    timerRef.current = setTimeout(playNextNote, 350);
  };

  const stopSynth = () => {
    setIsPlaying(false);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.suspend();
    }
  };

  const togglePlayback = () => {
    if (isPlaying) {
      stopSynth();
    } else {
      startSynth();
    }
  };

  // Trigger from parent when user clicks "YES"
  useEffect(() => {
    if (autoPlayTrigger && !isPlaying) {
      const waitAndPlay = setTimeout(() => {
        startSynth();
      }, 300);
      return () => clearTimeout(waitAndPlay);
    }
  }, [autoPlayTrigger]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Cute pop helper sound effect synthesizer
  const playPopSound = () => {
    if (!audioCtxRef.current) return;
    const osc = audioCtxRef.current.createOscillator();
    const gain = audioCtxRef.current.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, audioCtxRef.current.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1000, audioCtxRef.current.currentTime + 0.15);
    gain.gain.setValueAtTime(0.05, audioCtxRef.current.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtxRef.current.currentTime + 0.15);
    osc.connect(gain);
    gain.connect(audioCtxRef.current.destination);
    osc.start();
    osc.stop(audioCtxRef.current.currentTime + 0.15);
  };

  return (
    <div id="audio-control-container" className="fixed top-4 right-4 z-50 flex items-center gap-2">
      <button
        id="audio-synth-toggle"
        onClick={togglePlayback}
        className="flex items-center gap-2 px-3 py-2 rounded-full border border-brand-rose bg-white text-brand-dark hover:bg-brand-rose hover:text-white transition-all shadow-md active:scale-95 text-xs font-semibold tracking-wider font-sans"
      >
        {isPlaying ? (
          <>
            <Volume2 className="h-4 w-4 animate-pulse" />
            <span>Music: On 🌸</span>
          </>
        ) : (
          <>
            <VolumeX className="h-4 w-4" />
            <span>Music: Off 🔇</span>
          </>
        )}
      </button>
    </div>
  );
}

// Function to synthesize cute success bubble sounds when YES or envelope are clicked
export function playCuteSuccessMelody() {
  try {
    const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
    const ctx = new AudioCtxClass();
    const playChime = (freq: number, delay: number, dur: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
      
      gain.gain.setValueAtTime(0, ctx.currentTime + delay);
      gain.gain.linearRampToValueAtTime(0.1, ctx.currentTime + delay + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + dur);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + dur);
    };

    // Synthesize a sweet ascending arpeggio chime (C6 -> E6 -> G6 -> C7)
    playChime(523.25, 0.0, 0.6); // C5
    playChime(659.25, 0.1, 0.6); // E5
    playChime(783.99, 0.2, 0.6); // G5
    playChime(1046.50, 0.3, 0.8); // C6
  } catch (e) {
    console.warn('Audio synthesis block/unsupported', e);
  }
}

// Simple cute pop sound effect
export function playPopSound() {
  try {
    const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
    const ctx = new AudioCtxClass();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(300, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(900, ctx.currentTime + 0.1);
    
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.1);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  } catch (e) {
    // Ignore error if audio not supported
  }
}
