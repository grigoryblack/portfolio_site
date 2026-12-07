import { ArrowUpRight } from 'lucide-react';

import { LiquidButton } from '@/shared/ui/liquid-glass-button';
import { RevealGroup, RevealItem } from '@/shared/components/reveal';

import { LOOP_SECONDS, SITE_URL } from './constants';
import './droneScene.css';
import type { CaseCablewalkerProps } from './types';

const DroneIcon = () => (
  <svg
    width='14'
    height='14'
    viewBox='0 0 24 24'
    fill='none'
    stroke='#4ade80'
    strokeWidth='1.8'
    aria-hidden='true'
  >
    <circle cx='5' cy='5' r='2.4' />

    <circle cx='19' cy='5' r='2.4' />

    <circle cx='5' cy='19' r='2.4' />

    <circle cx='19' cy='19' r='2.4' />

    <rect x='9' y='9' width='6' height='6' rx='1.5' />

    <path d='M6.5 6.5 9 9m6 0 2.5-2.5m0 11L15 15m-6 0-2.5 2.5' />
  </svg>
);

/** кейс CableWalker: слева эмулятор пульта дрона, справа описание */
export function CaseCablewalker({ tags, title, description, bullets, stack, scene }: CaseCablewalkerProps) {
  return (
    <article className='grid gap-8 md:grid-cols-[1.15fr_1fr] md:items-center'>
      {/* сцена — HUD пульта дрона */}

      <div className='dw-scene' aria-hidden='true' style={{ ['--loop' as string]: `${LOOP_SECONDS}s` }}>
        <div className='dw-bar'>
          <span className='dw-dots'>
            <i />

            <i />

            <i />
          </span>

          <span className='dw-url'>cablewalker · gcs v0.9</span>

          <span className='dw-sample'>{scene.sample}</span>
        </div>

        <div className='dw-body'>
          <div className='dw-grid' />

          <div className='dw-horizon' />

          <div className='dw-cross' />

          <div className='dw-cable' />

          <div className='dw-drone'>
            <DroneIcon />
          </div>

          <span className='dw-armed'>{scene.armed}</span>

          <div className='dw-tl'>
            <span>
              <small>alt</small>

              <span className='dw-val'>24.6 m</span>
            </span>

            <span>
              <small>spd</small>

              <span className='dw-val'>3.8 m/s</span>
            </span>
          </div>

          <div className='dw-tr'>
            <span>
              <small>sat</small>

              <span className='dw-val'>14</span>
            </span>

            <span>
              <small>link</small>

              <span className='dw-val'>ws · 42 ms</span>
            </span>
          </div>

          <div className='dw-bl'>
            <span>
              <small>mode</small>

              {scene.mode}
            </span>
          </div>

          <div className='dw-br'>
            <span className='dw-batt'>
              <small>batt</small>

              <b className='dw-val'>76%</b>
            </span>
          </div>

          <div className='dw-joy l'>
            <span className='dw-stick' />

            <em>throttle</em>
          </div>

          <div className='dw-joy r'>
            <span className='dw-stick' />

            <em>pitch · roll</em>
          </div>
        </div>
      </div>

      {/* описание */}

      <RevealGroup className='flex flex-col gap-4'>
        <RevealItem>
          <h3 className='m-0 text-2xl font-semibold tracking-tight md:text-3xl'>{title}</h3>
        </RevealItem>

        <RevealItem>
          <span className='font-mono text-xs text-neutral-500'>
            {tags.map((t) => `# ${t}`).join('  /  ')}
          </span>
        </RevealItem>

        <RevealItem>
          <p className='m-0 text-[15px] leading-relaxed text-neutral-400'>{description}</p>
        </RevealItem>

        <RevealItem>
          <ul className='m-0 flex list-none flex-col gap-3 p-0'>
            {bullets.map((bullet, i) => (
              <li key={i} className='flex gap-3 text-sm leading-relaxed text-neutral-300'>
                <span className='flex-none font-mono text-xs leading-[1.8] text-[#dcf700]'>
                  {String(i + 1).padStart(2, '0')}
                </span>

                {bullet}
              </li>
            ))}
          </ul>
        </RevealItem>

        <RevealItem>
          <span className='font-mono text-xs text-neutral-500'>{stack.join('  /  ')}</span>
        </RevealItem>

        <RevealItem>
          <div className='mt-2'>
            <LiquidButton href={SITE_URL} target='_blank' rel='noreferrer' size={34} fx='pop'>
              <span className='inline-flex items-center gap-2 text-sm'>
                {scene.siteLabel}

                <ArrowUpRight size={14} />
              </span>
            </LiquidButton>
          </div>
        </RevealItem>
      </RevealGroup>
    </article>
  );
}
