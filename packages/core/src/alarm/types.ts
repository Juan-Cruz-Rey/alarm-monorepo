/**
 * Alarm types and interfaces
 */

export interface AlarmConfig {
  id?: string;
  name?: string;
  hour: number; // 0-23
  minute: number; // 0-59
  enabled?: boolean;
  sound?: string;
  volume?: number; // 0-100
  repeat?: boolean;
  snooze?: number; // minutes
}

export interface AlarmTime {
  hour: number;
  minute: number;
}

export interface TimeUntilAlarm {
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
}

export type AlarmStatus = 'idle' | 'scheduled' | 'ringing' | 'snoozed';

export interface AlarmState {
  id: string;
  config: AlarmConfig;
  status: AlarmStatus;
  scheduledFor: Date | null;
  createdAt: Date;
  lastTriggered?: Date;
  snoozeUntil?: Date;
}

export type AlarmCallback = (alarm: AlarmState) => void;
