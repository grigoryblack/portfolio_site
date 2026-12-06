import type { FadeContentProps } from './types';

export const NOISE_EFFECTS = ['dissolve', 'mist', 'pixel'];

export const LEVELS = Array.from({ length: 33 }, (_, i) => 1 / (1 + Math.exp(-10.8 * (i / 32 - 0.5))));

export const DEFAULT_FADE_CONTENT_PROPS: Partial<FadeContentProps> = {
  effect: 'fade',
  blur: false,
  duration: 1,
  ease: 'power2.out',
  delay: 0,
  threshold: 0.1,
  initialOpacity: 0,
  stagger: 0,
  staggerFrom: 'start',
  trigger: 'scroll',
  once: true,
  exit: false,
  scrub: false,
  disappearAfter: 0,
  disappearDuration: 0.5,
  disappearEase: 'power2.in',
};
