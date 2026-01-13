import type { AlarmSoundId } from './sounds';
import { getSoundUrl } from './sounds';

/**
 * Audio player for alarm sounds
 */
export class AudioPlayer {
  private audio: HTMLAudioElement | null = null;
  private currentSound: AlarmSoundId | null = null;
  private volume: number = 80;

  /**
   * Play a sound
   */
  async play(soundId: AlarmSoundId, options?: { loop?: boolean; volume?: number }): Promise<void> {
    // Stop current sound if playing
    this.stop();

    const volume = options?.volume ?? this.volume;
    const loop = options?.loop ?? false;

    // Create new audio element
    this.audio = new Audio(getSoundUrl(soundId));
    this.audio.volume = volume / 100;
    this.audio.loop = loop;
    this.currentSound = soundId;

    try {
      await this.audio.play();
    } catch (error) {
      console.error('Failed to play sound:', error);
      throw error;
    }
  }

  /**
   * Stop playback
   */
  stop(): void {
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
      this.audio = null;
      this.currentSound = null;
    }
  }

  /**
   * Pause playback
   */
  pause(): void {
    if (this.audio) {
      this.audio.pause();
    }
  }

  /**
   * Resume playback
   */
  resume(): void {
    if (this.audio) {
      this.audio.play().catch(console.error);
    }
  }

  /**
   * Set volume (0-100)
   */
  setVolume(volume: number): void {
    this.volume = Math.max(0, Math.min(100, volume));
    if (this.audio) {
      this.audio.volume = this.volume / 100;
    }
  }

  /**
   * Get current volume
   */
  getVolume(): number {
    return this.volume;
  }

  /**
   * Check if playing
   */
  isPlaying(): boolean {
    return this.audio !== null && !this.audio.paused;
  }

  /**
   * Get currently playing sound
   */
  getCurrentSound(): AlarmSoundId | null {
    return this.currentSound;
  }
}

// Singleton instance
let instance: AudioPlayer | null = null;

/**
 * Get shared audio player instance
 */
export function getAudioPlayer(): AudioPlayer {
  if (!instance) {
    instance = new AudioPlayer();
  }
  return instance;
}
