import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { Alarm } from './alarm';

describe('Alarm', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should create an alarm with default configuration', () => {
    const alarm = new Alarm({ hour: 10, minute: 30 });
    const state = alarm.getState();

    expect(state.config.hour).toBe(10);
    expect(state.config.minute).toBe(30);
    expect(state.config.enabled).toBe(true);
    expect(state.config.volume).toBe(80);
    expect(state.config.repeat).toBe(false);
    expect(state.status).toBe('idle');
  });

  it('should calculate time until alarm', () => {
    const alarm = new Alarm({ hour: 15, minute: 30 });
    alarm.start();

    const now = new Date('2025-01-13T10:00:00');
    const timeUntil = alarm.getTimeUntil(now);

    expect(timeUntil).not.toBeNull();
    expect(timeUntil?.hours).toBe(5);
    expect(timeUntil?.minutes).toBe(30);
  });

  it('should schedule alarm for tomorrow if time has passed', () => {
    const alarm = new Alarm({ hour: 7, minute: 0 });
    alarm.start();

    const now = new Date('2025-01-13T23:00:00');
    const timeUntil = alarm.getTimeUntil(now);

    expect(timeUntil).not.toBeNull();
    expect(timeUntil?.hours).toBe(8);
    expect(timeUntil?.minutes).toBe(0);
  });

  it('should trigger callback when alarm time is reached', () => {
    const callback = vi.fn();
    const alarm = new Alarm({ hour: 10, minute: 30 });
    alarm.onTrigger(callback);

    // Set current time to just before alarm
    const now = new Date('2025-01-13T10:29:59');
    vi.setSystemTime(now);

    alarm.start();

    // Advance time to alarm time
    vi.advanceTimersByTime(1000);

    expect(callback).toHaveBeenCalled();
    expect(alarm.getStatus()).toBe('ringing');
  });

  it('should stop the alarm', () => {
    const alarm = new Alarm({ hour: 10, minute: 30 });
    alarm.start();

    expect(alarm.getStatus()).toBe('scheduled');

    alarm.stop();

    expect(alarm.getStatus()).toBe('idle');
    expect(alarm.getState().scheduledFor).toBeNull();
  });

  it('should snooze a ringing alarm', () => {
    const alarm = new Alarm({ hour: 10, minute: 30, snooze: 5 });
    const snoozeCallback = vi.fn();
    alarm.onSnoozeEvent(snoozeCallback);

    // Set alarm to ringing state
    const now = new Date('2025-01-13T10:30:00');
    vi.setSystemTime(now);
    alarm.start();
    vi.advanceTimersByTime(0);

    // Snooze the alarm
    alarm.snooze();

    expect(alarm.getStatus()).toBe('snoozed');
    expect(snoozeCallback).toHaveBeenCalled();
    expect(alarm.getState().snoozeUntil).toBeDefined();
  });

  it('should update alarm configuration', () => {
    const alarm = new Alarm({ hour: 10, minute: 30 });

    alarm.update({ hour: 11, minute: 45, volume: 90 });

    const state = alarm.getState();
    expect(state.config.hour).toBe(11);
    expect(state.config.minute).toBe(45);
    expect(state.config.volume).toBe(90);
  });

  it('should serialize and deserialize alarm', () => {
    const alarm = new Alarm({ hour: 10, minute: 30, name: 'Morning Alarm' });
    alarm.start();

    const json = alarm.toJSON();
    const restored = Alarm.fromJSON(json);

    expect(restored.getState().config.hour).toBe(10);
    expect(restored.getState().config.minute).toBe(30);
    expect(restored.getState().config.name).toBe('Morning Alarm');
  });

  it('should repeat alarm if repeat is enabled', () => {
    const callback = vi.fn();
    const alarm = new Alarm({ hour: 10, minute: 30, repeat: true });
    alarm.onTrigger(callback);

    const now = new Date('2025-01-13T10:29:59');
    vi.setSystemTime(now);

    alarm.start();
    vi.advanceTimersByTime(1000);

    expect(callback).toHaveBeenCalledTimes(1);
    expect(alarm.getStatus()).toBe('scheduled');

    // Alarm should be scheduled for next day
    const timeUntil = alarm.getTimeUntil(new Date('2025-01-13T10:30:01'));
    expect(timeUntil?.hours).toBeGreaterThan(23);
  });

  it('should not start if disabled', () => {
    const alarm = new Alarm({ hour: 10, minute: 30, enabled: false });

    expect(() => alarm.start()).toThrow('Alarm is disabled');
  });

  it('should check if alarm is active', () => {
    const alarm = new Alarm({ hour: 10, minute: 30 });

    expect(alarm.isActive()).toBe(false);

    alarm.start();
    expect(alarm.isActive()).toBe(true);

    alarm.stop();
    expect(alarm.isActive()).toBe(false);
  });
});
