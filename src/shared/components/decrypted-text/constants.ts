export const FADE_FLOOR = 0.16;
export const FADE_PEAK = 0.62;
export const FADE_LEAD = 6;
export const SETTLE =
  'color 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1)';

export const CYRILLIC_CHARS = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯабвгдеёжзийклмнопрстуфхцчшщъыьэюя';

export const DEFAULT_DECRYPTED_PROPS = {
  speed: 50,
  maxIterations: 10,
  sequential: false,
  revealDirection: 'start',
  useOriginalCharsOnly: false,
  characters: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+',
  className: '',
  parentClassName: '',
  encryptedClassName: '',
  animateOn: 'hover',
  clickMode: 'once',
  effect: 'scramble',
  scrambleColor: '',
  loop: false,
  loopDelay: 2000,
  hoverRadius: 0,
} as const;
