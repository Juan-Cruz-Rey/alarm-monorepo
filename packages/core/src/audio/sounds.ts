/**
 * Available alarm sounds
 */
export const ALARM_SOUNDS = {
  classic: 'Classic Alarm',
  bell: 'Bell',
  rooster: 'Rooster',
  siren: 'Siren',
  beep: 'Beep',
  chime: 'Chime',
  digital: 'Digital',
  nuclear: 'Nuclear',
} as const;

export type AlarmSoundId = keyof typeof ALARM_SOUNDS;

export interface Sound {
  id: AlarmSoundId;
  name: string;
  url: string;
}

/**
 * Get sound URL by ID
 */
export function getSoundUrl(soundId: AlarmSoundId, baseUrl: string = '/sounds'): string {
  return `${baseUrl}/${soundId}.mp3`;
}

/**
 * Get all available sounds
 */
export function getAvailableSounds(baseUrl: string = '/sounds'): Sound[] {
  return Object.entries(ALARM_SOUNDS).map(([id, name]) => ({
    id: id as AlarmSoundId,
    name,
    url: getSoundUrl(id as AlarmSoundId, baseUrl),
  }));
}
