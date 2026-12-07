import { ArrowUpRight, BarChart3, LayoutList, MessageSquare, Phone, Settings } from 'lucide-react';

import { LiquidButton } from '@/shared/ui/liquid-glass-button';
import { RevealGroup, RevealItem } from '@/shared/components/reveal';

import './callibriScene.css';

import { JOURNAL_ROWS, LOOP_SECONDS, SITE_URL } from './constants';
import type { CaseCallibriProps } from './types';

const TypeIcon = ({ type }: { type: 'call' | 'email' | 'form' }) => {
  const size = 12;

  if (type === 'call') {
    return (
      <svg
        width={size}
        height={size}
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2.2'
        aria-hidden='true'
      >
        <path d='M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z' />
      </svg>
    );
  }

  if (type === 'email') {
    return (
      <svg
        width={size}
        height={size}
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2.2'
        aria-hidden='true'
      >
        <rect x='2' y='4' width='20' height='16' rx='2' />

        <path d='m22 7-10 6L2 7' />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2.2'
      aria-hidden='true'
    >
      <rect x='2' y='3' width='20' height='14' rx='2' />

      <path d='M8 21h8m-4-4v4' />
    </svg>
  );
};

/** кейс Callibri: слева живая сцена журнала МультиТрекинга, справа описание — в стиле risen.dev */
export function CaseCallibri({ tags, title, description, bullets, stack, scene }: CaseCallibriProps) {
  return (
    <article className='grid gap-8 md:grid-cols-[1.15fr_1fr] md:items-center'>
      {/* сцена */}

      <div className='cb-scene' aria-hidden='true' style={{ ['--loop' as string]: `${LOOP_SECONDS}s` }}>
        <div className='cb-bar'>
          <span className='cb-dots'>
            <i />

            <i />

            <i />
          </span>

          <span className='cb-url'>callibri.ru/multitracking</span>

          <span className='cb-sample'>{scene.sample}</span>
        </div>

        <div className='cb-body'>
          <div className='cb-side'>
            <span className='cb-logo'>
              <svg width='12' height='12' viewBox='0 0 24 24' fill='#141416' aria-hidden='true'>
                <path d='M4 20V10h4v10H4zm6 0V4h4v16h-4zm6 0v-7h4v7h-4z' />
              </svg>
            </span>

            <span className='cb-ico on'>
              <LayoutList size={13} />
            </span>

            <span className='cb-ico'>
              <Phone size={13} />
            </span>

            <span className='cb-ico'>
              <MessageSquare size={13} />
            </span>

            <span className='cb-ico'>
              <BarChart3 size={13} />
            </span>

            <span className='cb-ico'>
              <Settings size={13} />
            </span>
          </div>

          <div className='cb-main'>
            <div className='cb-head'>
              {scene.dashboard}

              <span className='cb-live'>
                <i />
                live
              </span>
            </div>

            <div className='cb-table'>
              <div className='cb-row head'>
                <span>{scene.colSource}</span>

                <span>{scene.colCampaign}</span>

                <span className='cb-cell query'>{scene.colQuery}</span>

                <span>{scene.colType}</span>

                <span>{scene.colClass}</span>
              </div>

              {JOURNAL_ROWS.map((row, i) => (
                <div className='cb-row fresh' key={i}>
                  <span className='cb-cell'>{row.source}</span>

                  <span className='cb-cell dim'>{row.campaign}</span>

                  <span className='cb-cell query dim'>{row.query}</span>

                  <span className='cb-type'>
                    <TypeIcon type={row.type} />
                  </span>

                  <span className={`cb-tag ${row.tagClass}`}>{row.tag}</span>
                </div>
              ))}
            </div>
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
