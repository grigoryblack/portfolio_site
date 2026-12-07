import { ArrowUpRight } from 'lucide-react';

import { RevealGroup, RevealItem } from '@/shared/components/reveal';

import { FORM_FIELDS, LOOP_SECONDS } from './constants';
import './medicosScene.css';
import type { CaseMedicosProps } from './types';

/** кейс МЕДИКОС: справа бело-синяя CRM с самозаполняющейся картой пациента, описание слева */
export function CaseMedicos({ tags, title, description, bullets, stack, scene }: CaseMedicosProps) {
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
      </RevealGroup>

      {/* сцена — CRM клиники */}

      <div
        className='order-first md:order-none md-scene' aria-hidden='true'
        style={{ ['--loop' as string]: `${LOOP_SECONDS}s` }}
      >
        <div className='md-bar'>
          <span className='md-dots'>
            <i />

            <i />

            <i />
          </span>

          <span className='md-url'>crm.medicos.local</span>

          <span className='md-sample'>{scene.sample}</span>
        </div>

        <div className='md-body'>
          <div className='md-side'>
            <span className='md-logo'>
              <i />
              МЕДИКОС
            </span>

            <span className='md-nav on'>Пациенты</span>

            <span className='md-nav'>Дневник</span>

            <span className='md-nav'>Анализы</span>

            <span className='md-nav'>Расписание</span>

            <span className='md-nav'>Отчёты</span>
          </div>

          <div className='md-main'>
            <div className='md-head'>
              {scene.title}

              <span className='md-tabs'>
                <span className='md-tab on'>Карта</span>

                <span className='md-tab'>Дневник</span>

                <span className='md-tab'>Анализы</span>
              </span>

              <span className='md-timer'>
                регистрация · <b>25 мин</b>
              </span>
            </div>

            <div className='md-form'>
              {FORM_FIELDS.map((field, i) => (
                <div className={field.wide ? 'md-field wide' : 'md-field'} key={i}>
                  <small>{field.label}</small>

                  <span
                    className={`md-input ${field.kind === 'textarea' ? 'textarea' : ''} ${field.kind === 'select' ? 'select' : ''}`}
                  >
                    <span className='md-val'>{field.value}</span>
                  </span>
                </div>
              ))}
            </div>

            <div className='md-foot'>
              <span className='md-submit'>{scene.submit}</span>

              <span className='md-saved'>
                <i>✓</i>

                {scene.saved}
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
