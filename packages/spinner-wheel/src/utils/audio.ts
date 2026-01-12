/**
 * Audio management utilities for the Spinner Wheel
 */

// Minimum interval between tick sounds (ms)
const TICK_THROTTLE_MS = 45;

/**
 * Create an audio manager instance
 */
export function createAudioManager(tickPath: string, celebrationPath: string) {
  let tickAudio: HTMLAudioElement | null = null;
  let celebrationAudio: HTMLAudioElement | null = null;
  let lastPlay = 0;

  const init = () => {
    if (typeof window === 'undefined') return;

    if (!tickAudio) {
      tickAudio = new Audio(tickPath);
      tickAudio.volume = 0.5;
    }
    if (!celebrationAudio) {
      celebrationAudio = new Audio(celebrationPath);
      celebrationAudio.volume = 0.7;
    }
  };

  return {
    playTick() {
      const now = Date.now();
      if (now - lastPlay < TICK_THROTTLE_MS) return;

      lastPlay = now;
      init();

      if (tickAudio) {
        tickAudio.currentTime = 0;
        tickAudio.play().catch(() => {
          // Ignore autoplay errors
        });
      }
    },

    playCelebration() {
      init();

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
      init();
      if (tick !== undefined && tickAudio) {
        tickAudio.volume = Math.max(0, Math.min(1, tick));
      }
      if (celebration !== undefined && celebrationAudio) {
        celebrationAudio.volume = Math.max(0, Math.min(1, celebration));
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
    },
  };
}

export type AudioManager = ReturnType<typeof createAudioManager>;
