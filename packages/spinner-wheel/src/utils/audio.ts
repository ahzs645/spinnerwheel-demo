/**
 * Audio management utilities for the Spinner Wheel
 */

// Minimum interval between tick sounds (ms)
const TICK_THROTTLE_MS = 45;

type AudioContextConstructor = new () => AudioContext;
type WindowWithWebAudio = Window &
  typeof globalThis & {
    webkitAudioContext?: AudioContextConstructor;
  };

function getAudioContextConstructor(): AudioContextConstructor | null {
  if (typeof window === 'undefined') return null;

  const win = window as WindowWithWebAudio;
  return win.AudioContext || win.webkitAudioContext || null;
}

/**
 * Create an audio manager instance
 */
export function createAudioManager(tickPath: string, celebrationPath: string) {
  let tickAudio: HTMLAudioElement | null = null;
  let celebrationAudio: HTMLAudioElement | null = null;
  let audioContext: AudioContext | null = null;
  let tickBuffer: AudioBuffer | null = null;
  let tickBufferPromise: Promise<AudioBuffer | null> | null = null;
  let lastPlay = 0;
  let tickVolumeValue = 0.5;
  let celebrationVolumeValue = 0.7;

  const getAudioContext = () => {
    if (typeof window === 'undefined') return;

    if (!audioContext) {
      const AudioContextCtor = getAudioContextConstructor();
      if (!AudioContextCtor) return null;

      audioContext = new AudioContextCtor();
    }

    return audioContext;
  };

  const loadTickBuffer = () => {
    if (tickBuffer) return Promise.resolve(tickBuffer);
    if (tickBufferPromise) return tickBufferPromise;

    const context = getAudioContext();
    if (!context) return null;

    tickBufferPromise = fetch(tickPath)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Unable to load tick audio: ${response.status}`);
        }
        return response.arrayBuffer();
      })
      .then((audioData) => context.decodeAudioData(audioData))
      .then((buffer) => {
        tickBuffer = buffer;
        return buffer;
      })
      .catch(() => {
        tickBufferPromise = null;
        return null;
      });

    return tickBufferPromise;
  };

  const playWebAudioTick = () => {
    const context = getAudioContext();
    if (!context) return false;

    if (context.state === 'suspended') {
      void context.resume().catch(() => {
        // Ignore autoplay/resume errors.
      });
    }

    if (!tickBuffer) {
      void loadTickBuffer();
      // Safari can block for tens of milliseconds in HTMLAudioElement.play().
      // Skipping early ticks is preferable to janking the spin while the buffer
      // is loading.
      return true;
    }

    const source = context.createBufferSource();
    const gain = context.createGain();
    source.buffer = tickBuffer;
    gain.gain.value = tickVolumeValue;
    source.connect(gain);
    gain.connect(context.destination);
    source.start();

    return true;
  };

  const initTickAudioFallback = () => {
    if (typeof window === 'undefined' || getAudioContextConstructor()) return;

    if (!tickAudio) {
      tickAudio = new Audio(tickPath);
      tickAudio.volume = tickVolumeValue;
    }
  };

  const initCelebrationAudio = () => {
    if (typeof window === 'undefined') return;

    if (!celebrationAudio) {
      celebrationAudio = new Audio(celebrationPath);
      celebrationAudio.volume = celebrationVolumeValue;
    }
  };

  return {
    playTick() {
      const now = Date.now();
      if (now - lastPlay < TICK_THROTTLE_MS) return;

      lastPlay = now;

      if (playWebAudioTick()) return;

      initTickAudioFallback();
      if (tickAudio) {
        tickAudio.currentTime = 0;
        tickAudio.play().catch(() => {
          // Ignore autoplay errors
        });
      }
    },

    playCelebration() {
      initCelebrationAudio();

      if (celebrationAudio) {
        celebrationAudio.currentTime = 0;
        celebrationAudio.play().catch(() => {
          // Ignore autoplay errors
        });
      }
    },

    stopAll() {
      if (tickAudio) {
        tickAudio.pause();
        tickAudio.currentTime = 0;
      }
      if (celebrationAudio) {
        celebrationAudio.pause();
        celebrationAudio.currentTime = 0;
      }
    },

    setVolume(tick?: number, celebration?: number) {
      if (tick !== undefined) {
        tickVolumeValue = Math.max(0, Math.min(1, tick));
      }
      if (celebration !== undefined) {
        celebrationVolumeValue = Math.max(0, Math.min(1, celebration));
      }
      if (tick !== undefined && tickAudio) {
        tickAudio.volume = tickVolumeValue;
      }
      if (celebration !== undefined && celebrationAudio) {
        celebrationAudio.volume = celebrationVolumeValue;
      }
    },

    dispose() {
      if (tickAudio) {
        tickAudio.pause();
        tickAudio = null;
      }
      if (celebrationAudio) {
        celebrationAudio.pause();
        celebrationAudio = null;
      }
      if (audioContext) {
        audioContext.close().catch(() => {
          // Ignore close errors during unmount.
        });
        audioContext = null;
      }
      tickBuffer = null;
      tickBufferPromise = null;
    },
  };
}

export type AudioManager = ReturnType<typeof createAudioManager>;
