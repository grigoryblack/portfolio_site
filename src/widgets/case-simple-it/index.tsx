import { ArrowUpRight } from 'lucide-react';

import { LiquidButton } from '@/shared/ui/liquid-glass-button';
import { RevealGroup, RevealItem } from '@/shared/components/reveal';

import { LOOP_SECONDS, SITE_URL, TELEMETRY_ROWS } from './constants';
import './simpleScene.css';
import type { CaseSimpleItProps } from './types';

/** кейс Simple IT: зеркально Callibri — описание слева, сцена телеметрии справа */
export function CaseSimpleIt({ tags, title, description, bullets, stack, scene }: CaseSimpleItProps) {
  return (
    <article className='grid gap-8 md:grid-cols-[1fr_1.15fr] md:items-center'>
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

      {/* сцена телеметрии */}

      <div
        className='order-first md:order-none si-scene' aria-hidden='true'
        style={{ ['--loop' as string]: `${LOOP_SECONDS}s` }}
      >
        <div className='si-bar'>
          <span className='si-dots'>
            <i />

            <i />

            <i />
          </span>

          <span className='si-url'>slot.simple-it.pro</span>

          <span className='si-sample'>{scene.sample}</span>
        </div>

        <div className='si-body'>
          <div className='si-head'>
            {scene.title}

            <span className='si-live'>
              <i />
              live
            </span>
          </div>

          <div className='si-stats'>
            <div className='si-stat'>
              <small>tcp</small>

              <b>
                <em>50+</em>
              </b>
            </div>

            <div className='si-stat'>
              <small>uptime</small>

              <b>99.9%</b>
            </div>

            <div className='si-stat'>
              <small>pkt/min</small>

              <b>8 453</b>
            </div>
          </div>

          <div className='si-table'>
            <div className='si-row head'>
              <span>{scene.colDevice}</span>

              <span>{scene.colChannel}</span>

              <span className='si-cell num'>{scene.colPackets}</span>

              <span>{scene.colStatus}</span>
            </div>

            {TELEMETRY_ROWS.map((row, i) => (
              <div className='si-row' key={i}>
                <span className='si-cell'>{row.device}</span>

                <span className='si-cell dim'>{row.channel}</span>

                <span className='si-cell num'>{row.packets}</span>

                <span className={row.ok ? 'si-status ok' : 'si-status bad'}>
                  <i />

                  {row.ok ? scene.online : '—'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
