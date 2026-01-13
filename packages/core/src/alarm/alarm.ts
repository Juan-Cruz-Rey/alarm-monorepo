import type {
  AlarmConfig,
  AlarmState,
  AlarmStatus,
  AlarmCallback,
  TimeUntilAlarm,
} from './types';
import { generateId } from '../utils/id';

/**
 * Alarm class handles scheduling and triggering alarms
 */
export class Alarm {
  private state: AlarmState;
  private checkInterval: ReturnType<typeof setInterval> | null = null;
  private onTriggerCallback: AlarmCallback | null = null;
  private onSnoozeCallback: AlarmCallback | null = null;

  constructor(config: AlarmConfig) {
    this.state = {
      id: config.id || generateId(),
      config: {
        ...config,
        enabled: config.enabled ?? true,
        volume: config.volume ?? 80,
        repeat: config.repeat ?? false,
        snooze: config.snooze ?? 5,
      },
      status: 'idle',
      scheduledFor: null,
      createdAt: new Date(),
    };
  }

  /**
   * Start the alarm (schedule it)
   */
  start(): void {
    if (!this.state.config.enabled) {
      throw new Error('Alarm is disabled');
    }

    this.state.scheduledFor = this.calculateNextAlarmTime();
    this.state.status = 'scheduled';

    // Check every second if alarm should trigger
    this.checkInterval = setInterval(() => {
      this.check();
    }, 1000);
  }

  /**
   * Stop the alarm
   */
  stop(): void {
    if (this.checkInterval) {
      clearInterval(this.checkInterval);
      this.checkInterval = null;
    }
    this.state.status = 'idle';
    this.state.scheduledFor = null;
    this.state.snoozeUntil = undefined;
  }

  /**
   * Snooze the alarm
   */
  snooze(): void {
    if (this.state.status !== 'ringing') {
      return;
    }

    const snoozeMinutes = this.state.config.snooze || 5;
    const snoozeUntil = new Date();
    snoozeUntil.setMinutes(snoozeUntil.getMinutes() + snoozeMinutes);

    this.state.snoozeUntil = snoozeUntil;
    this.state.status = 'snoozed';

    if (this.onSnoozeCallback) {
      this.onSnoozeCallback(this.getState());
    }

    // Resume checking for snooze end
    if (!this.checkInterval) {
      this.checkInterval = setInterval(() => {
        this.check();
      }, 1000);
    }
  }

  /**
   * Calculate next alarm time
   */
  private calculateNextAlarmTime(): Date {
    const now = new Date();
    const alarm = new Date();
    alarm.setHours(this.state.config.hour);
    alarm.setMinutes(this.state.config.minute);
    alarm.setSeconds(0);
    alarm.setMilliseconds(0);

    // If alarm time has passed today, schedule for tomorrow
    if (alarm <= now) {
      alarm.setDate(alarm.getDate() + 1);
    }

    return alarm;
  }

  /**
   * Check if alarm should trigger
   */
  private check(): void {
    const now = new Date();

    // Check if snoozed and snooze time is up
    if (this.state.status === 'snoozed' && this.state.snoozeUntil) {
      if (now >= this.state.snoozeUntil) {
        this.trigger();
      }
      return;
    }

    // Check if scheduled alarm should trigger
    if (
      this.state.status === 'scheduled' &&
      this.state.scheduledFor &&
      now >= this.state.scheduledFor
    ) {
      this.trigger();
    }
  }

  /**
   * Trigger the alarm
   */
  private trigger(): void {
    this.state.status = 'ringing';
    this.state.lastTriggered = new Date();
    this.state.snoozeUntil = undefined;

    if (this.onTriggerCallback) {
      this.onTriggerCallback(this.getState());
    }

    // If repeat is enabled, schedule next occurrence
    if (this.state.config.repeat) {
      const nextAlarm = new Date(this.state.scheduledFor!);
      nextAlarm.setDate(nextAlarm.getDate() + 1);
      this.state.scheduledFor = nextAlarm;
      this.state.status = 'scheduled';
    } else {
      // Stop checking after one-time alarm triggers
      if (this.checkInterval) {
        clearInterval(this.checkInterval);
        this.checkInterval = null;
      }
    }
  }

  /**
   * Get time remaining until alarm
   */
  getTimeUntil(now: Date = new Date()): TimeUntilAlarm | null {
    const target =
      this.state.status === 'snoozed' ? this.state.snoozeUntil : this.state.scheduledFor;

    if (!target) {
      return null;
    }

    const totalSeconds = Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000));
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return {
      hours,
      minutes,
      seconds,
      totalSeconds,
    };
  }

  /**
   * Register callback for when alarm triggers
   */
  onTrigger(callback: AlarmCallback): void {
    this.onTriggerCallback = callback;
  }

  /**
   * Register callback for when alarm is snoozed
   */
  onSnoozeEvent(callback: AlarmCallback): void {
    this.onSnoozeCallback = callback;
  }

  /**
   * Update alarm configuration
   */
  update(config: Partial<AlarmConfig>): void {
    const wasEnabled = this.state.config.enabled;

    this.state.config = {
      ...this.state.config,
      ...config,
    };

    // If time changed and alarm is scheduled, reschedule
    if (
      (config.hour !== undefined || config.minute !== undefined) &&
      this.state.status === 'scheduled'
    ) {
      this.stop();
      this.start();
    }

    // If alarm was disabled, stop it
    if (wasEnabled && !this.state.config.enabled) {
      this.stop();
    }

    // If alarm was enabled, start it
    if (!wasEnabled && this.state.config.enabled) {
      this.start();
    }
  }

  /**
   * Get current state (immutable)
   */
  getState(): Readonly<AlarmState> {
    return { ...this.state };
  }

  /**
   * Get current status
   */
  getStatus(): AlarmStatus {
    return this.state.status;
  }

  /**
   * Check if alarm is active (scheduled or ringing)
   */
  isActive(): boolean {
    return this.state.status === 'scheduled' || this.state.status === 'ringing';
  }

  /**
   * Serialize alarm for storage
   */
  toJSON(): AlarmState {
    return this.getState();
  }

  /**
   * Create alarm from stored state
   */
  static fromJSON(state: AlarmState): Alarm {
    const alarm = new Alarm(state.config);
    alarm.state = {
      ...state,
      createdAt: new Date(state.createdAt),
      scheduledFor: state.scheduledFor ? new Date(state.scheduledFor) : null,
      lastTriggered: state.lastTriggered ? new Date(state.lastTriggered) : undefined,
      snoozeUntil: state.snoozeUntil ? new Date(state.snoozeUntil) : undefined,
    };
    return alarm;
  }
}
