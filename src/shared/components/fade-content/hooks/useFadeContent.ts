import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';

import { NOISE_EFFECTS } from '../constants';
import type { FadeContentProps, Look, NoiseMask } from '../types';
import { createNoiseMask } from './noiseMask';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const toSeconds = (value: number) => (typeof value === 'number' && value > 10 ? value / 1000 : value);

const clamp01 = (value: number) => Math.min(Math.max(value, 0), 1);

const getLooks = (effect: string, blur: number, initialOpacity: number): Look[] => {
  const soften = (amount: number) => `blur(${amount}px)`;

  if (effect === 'focus') {
    return [
      { from: { autoAlpha: initialOpacity }, to: { autoAlpha: 1 }, share: 0.6 },
      { from: { filter: soften(12 + blur), scale: 0.97 }, to: { filter: soften(0), scale: 1 }, share: 1 },
    ];
  }

  if (effect === 'develop') {
    return [
      { from: { autoAlpha: initialOpacity }, to: { autoAlpha: 1 }, share: 0.5 },
      {
        from: { filter: `grayscale(1) contrast(0.55) brightness(1.3) ${soften(blur)}` },
        to: { filter: `grayscale(0) contrast(1) brightness(1) ${soften(0)}` },
        share: 1,
      },
    ];
  }

  if (blur > 0) {
    return [
      {
        from: { autoAlpha: initialOpacity, filter: soften(blur) },
        to: { autoAlpha: 1, filter: soften(0) },
        share: 1,
      },
    ];
  }

  return [{ from: { autoAlpha: initialOpacity }, to: { autoAlpha: 1 }, share: 1 }];
};

type Input = Required<
  Pick<
    FadeContentProps,
    | 'effect'
    | 'blur'
    | 'duration'
    | 'ease'
    | 'delay'
    | 'threshold'
    | 'initialOpacity'
    | 'stagger'
    | 'staggerFrom'
    | 'trigger'
    | 'once'
    | 'exit'
    | 'scrub'
    | 'disappearAfter'
    | 'disappearDuration'
    | 'disappearEase'
  >
> &
  Pick<FadeContentProps, 'container' | 'onStart' | 'onComplete' | 'onDisappearanceComplete'>;

/** весь gsap/scrolltrigger-цикл появления контента */
export const useFadeContent = (
  ref: RefObject<HTMLDivElement | null>,
  {
    container,
    effect,
    blur,
    duration,
    ease,
    delay,
    threshold,
    initialOpacity,
    stagger,
    staggerFrom,
    trigger,
    once,
    exit,
    scrub,
    disappearAfter,
    disappearDuration,
    disappearEase,
    onStart,
    onComplete,
    onDisappearanceComplete,
  }: Input,
) => {
  const callbacksRef = useRef({ onStart, onComplete, onDisappearanceComplete });

  callbacksRef.current = { onStart, onComplete, onDisappearanceComplete };

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;

    if (!el) return undefined;

    const source: Element | string | null = container || null;
    const scroller: Element | null = typeof source === 'string' ? document.querySelector(source) : source;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);

      if (cancelled || !el.isConnected) return;

      gsap.registerPlugin(ScrollTrigger);

      const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
      let masks: NoiseMask[] = [];
      let follow: gsap.core.Tween | null = null;

      const ctx = gsap.context(() => {
        const targets: HTMLElement[] =
          stagger > 0 && el.children.length ? (Array.from(el.children) as HTMLElement[]) : [el];

        gsap.set(el, { visibility: 'visible' });

        if (reduce) {
          callbacksRef.current.onComplete?.();

          return;
        }

        const seconds = Math.max(toSeconds(duration) || 0, 0.01);
        const blurAmount = blur === true ? 10 : Math.max(Number(blur) || 0, 0);
        const startOpacity = clamp01(Number(initialOpacity) || 0);
        const staggerVars: gsap.TweenVars =
          stagger > 0 ? { stagger: { each: toSeconds(stagger), from: staggerFrom } } : {};
        const noisy = NOISE_EFFECTS.includes(effect);
        const looks = noisy ? [] : getLooks(effect, blurAmount, startOpacity);

        if (noisy) masks = targets.map((target) => createNoiseMask(target, effect, startOpacity, blurAmount));

        const proxies = masks.map((mask) => mask.state);
        const draw = () => masks.forEach((mask) => mask.render());

        const reveal = (timeline: gsap.core.Timeline, position: number) => {
          if (noisy) {
            timeline.fromTo(
              proxies,
              { progress: 0 },
              { progress: 1, duration: seconds, ease, ...staggerVars, onUpdate: draw },
              position,
            );

            return;
          }

          looks.forEach((look) =>
            timeline.fromTo(
              targets,
              look.from as gsap.TweenVars,
              { ...(look.to as gsap.TweenVars), duration: seconds * look.share, ease, ...staggerVars },
              position,
            ),
          );
        };

        const conceal = (timeline: gsap.core.Timeline, vars: gsap.TweenVars) => {
          if (noisy) {
            timeline.to(proxies, { progress: 0, ...vars, onUpdate: draw }, 0);

            return;
          }

          looks.forEach((look) => timeline.to(targets, { ...(look.from as gsap.TweenVars), ...vars }, 0));
        };

        const settle = () => {
          if (noisy) {
            masks.forEach((mask) => mask.remove());
            masks = [];

            return;
          }

          gsap.set(targets, { clearProps: 'filter,transform' });
        };

        const scrubbing = scrub && trigger !== 'mount';
        const replaying = !once || exit;
        const disappearing = disappearAfter > 0 && !replaying && !scrubbing;

        const tl = gsap.timeline({
          paused: true,
          onStart: () => callbacksRef.current.onStart?.(),
          onComplete: () => {
            callbacksRef.current.onComplete?.();

            if (scrubbing) return;

            if (disappearing) {
              const out = gsap.timeline({
                delay: toSeconds(disappearAfter),
                onComplete: () => callbacksRef.current.onDisappearanceComplete?.(),
              });

              conceal(out, {
                duration: Math.max(toSeconds(disappearDuration) || 0, 0.01),
                ease: disappearEase,
                ...staggerVars,
              });

              return;
            }

            if (!replaying || !noisy) settle();
          },
        });

        reveal(tl, scrubbing ? 0 : Math.max(toSeconds(delay) || 0, 0));

        if (trigger === 'mount') {
          tl.play();

          return;
        }

        const measure = () => {
          const view = scroller ? scroller.getBoundingClientRect() : { top: 0, height: window.innerHeight };
          const scrolled = scroller ? scroller.scrollTop : window.scrollY;
          const box = el.getBoundingClientRect();

          return {
            height: view.height,
            scrolled,
            limit: scroller
              ? scroller.scrollHeight - scroller.clientHeight
              : document.documentElement.scrollHeight - window.innerHeight,
            top: box.top - view.top + scrolled,
            bottom: box.bottom - view.top + scrolled,
          };
        };

        if (scrubbing) {
          const smoothing = scrub === true ? 0 : Math.max(Number(scrub) || 0, 0);
          const update = () => {
            const { height, scrolled, limit, top, bottom } = measure();
            const zone = height * Math.min(Math.max((1 - 2 * threshold) * 0.4, 0.05), 0.4);
            const revealed = Math.min(top - height * (1 - threshold) + zone, limit);
            let visible = clamp01((scrolled - revealed) / zone + 1);

            if (exit) {
              const outStart = Math.max(bottom - height * threshold - zone, 0);
              const outEnd = Math.max(bottom - height * threshold, outStart + zone / 2);

              visible = Math.min(visible, 1 - clamp01((scrolled - outStart) / (outEnd - outStart)));
            }

            visible = Math.round(visible * 1000) / 1000;

            if (smoothing > 0) {
              follow = gsap.to(tl, {
                progress: visible,
                duration: smoothing,
                ease: 'power3.out',
                overwrite: true,
              });
            } else {
              tl.progress(visible);
            }
          };

          ScrollTrigger.create({
            trigger: el,
            scroller,
            start: 'top bottom',
            end: 'bottom top',
            onUpdate: update,
            onRefresh: update,
          });
          update();

          return;
        }

        ScrollTrigger.create({
          trigger: el,
          scroller,
          start: () => {
            const { height, limit, top } = measure();
            const start = top - height * (1 - threshold);

            return start > limit ? limit - 1 : start;
          },
          end: exit ? `bottom ${threshold * 100}%` : undefined,
          once: !replaying,
          onEnter: () => tl.play(),
          onLeave: exit ? () => tl.reverse() : undefined,
          onEnterBack: exit ? () => tl.play() : undefined,
          onLeaveBack: once ? undefined : () => tl.reverse(),
        });
      }, el);

      cleanup = () => {
        follow?.kill();
        ctx.revert();
        masks.forEach((mask) => mask.remove());
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    container,
    effect,
    blur,
    duration,
    ease,
    delay,
    threshold,
    initialOpacity,
    stagger,
    staggerFrom,
    trigger,
    once,
    exit,
    scrub,
    disappearAfter,
    disappearDuration,
    disappearEase,
  ]);
};
