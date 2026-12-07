import { useLocale, useTranslations } from 'next-intl';

import { SOCIAL_LINKS } from '@/shared/lib/socialLinks';
import { LiquidButton } from '@/shared/ui/liquid-glass-button';
import { ReflectiveCard } from '@/shared/components/reflective-card';
import { CYRILLIC_CHARS } from '@/shared/components/decrypted-text';
import { RevealGroup, RevealItem } from '@/shared/components/reveal';
import { SectionHeading } from '@/shared/components/section-heading';
import { CaseCallibri } from '@/widgets/case-callibri';
import { CaseCablewalker } from '@/widgets/case-cablewalker';
import { CaseMedicos } from '@/widgets/case-medicos';
import { CaseSimpleIt } from '@/widgets/case-simple-it';
import { Heatwave } from '@/shared/components/heatwave';
import { StackSection } from '@/widgets/stack-section';
import { WorkRoadmap } from '@/widgets/work-roadmap';
import { ContactSection } from '@/widgets/contact-section';
import { BottomNav } from '@/widgets/BottomNav';
import { Footer } from '@/widgets/Footer';
import { Header } from '@/widgets/Header';

export default function HomePage() {
  const t = useTranslations('sections');
  const tHero = useTranslations('hero');
  const tCase = useTranslations('cases.callibri');
  const tCaseSi = useTranslations('cases.simple-it');
  const tCaseCw = useTranslations('cases.cablewalker');
  const tCaseMd = useTranslations('cases.medicos');
  const locale = useLocale();

  return (
    <div id='top' className='flex min-h-screen flex-col overflow-x-clip'>
      <Header />

      <main className='mx-auto w-full max-w-[1400px] flex-1 px-6 pb-28'>
        {/* Hero — фоновые тепловые волны, контент будет установлен отдельно */}

        <section id='about' aria-label='hero' className='relative -mt-16 flex min-h-svh items-center py-24'>
          <div
            aria-hidden='true'
            className='pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2'
          >
            <Heatwave
              colors={['#0c0c0e', '#45454d', '#9d9da6', '#e4e4e7', '#dcf700']}
              source='bottom'
              spacing={1}
              spread={1.4}
              heat={1}
              speed={1}
              mouseInteraction
              clickWave
              tilt={0}
              stretch={1.4}
              sharpness={1}
              fill={0.3}
              haze={0.25}
              shimmer={0}
              grain={0.25}
              fade={0}
              opacity={1}
              intro
              mouseStrength={1}
            />
          </div>

          <div className='relative flex w-full justify-center'>
            <ReflectiveCard
              width='100%'
              height='auto'
              style={{ maxWidth: 940 }}
              tint='#ffffff'
              metalness={1}
              roughness={0.3}
              blurStrength={6}
              shine={1}
              glare={0.5}
              grayscale={1}
              warp={0.6}
              warpScale={1}
              bevel={3}
              tiltStrength={2}
              radius={24}
              enableTilt
              intro
            >
              <div className='flex flex-col gap-6 md:flex-row md:gap-10'>
                {/* левая колонка — фото и подпись */}

                <div className='flex flex-none flex-col md:w-[280px]'>
                  <span className='inline-flex items-center gap-2 text-[13px] leading-5 [color:var(--rc-muted)]'>
                    <span className='h-1.5 w-1.5 rounded-full [background:#22c55e]' />

                    {tHero('status')}
                  </span>

                  <div className='order-3 mt-4 overflow-hidden rounded-[var(--rc-tile-radius)] md:order-2'>
                    <picture>
                      <source srcSet='/myself.webp' type='image/webp' />

                      <img
                        src='/myself.jpg'
                        alt={tHero('name')}
                        width={560}
                        height={700}
                        fetchPriority='high'
                        decoding='async'
                        className='aspect-[4/5] w-full object-cover'
                      />
                    </picture>
                  </div>

                  <div className='order-2 mt-4 md:order-3'>
                    <span className='block text-[28px] font-medium leading-[1.15] tracking-[-0.02em] [color:var(--rc-ink)] md:text-[14px] md:font-normal md:tracking-normal md:[color:var(--rc-muted)]'>
                      {tHero('role')}
                    </span>

                    <span className='mt-1 block text-[12px] leading-[1.4] [color:var(--rc-muted)]'>
                      {tHero('location')}
                    </span>
                  </div>
                </div>

                {/* правая колонка — обо мне и соцсети */}

                <div className='flex min-w-0 flex-1 flex-col justify-center gap-5'>
                  <span className='font-mono text-[13px] leading-5 text-[#dcf700]'>
                    {tHero('about_status')}
                  </span>

                  <h1 className='m-0 text-[28px] font-medium leading-[1.15] tracking-[-0.02em] [color:var(--rc-ink)] md:text-[34px]'>
                    {tHero('about_heading')}

                    <span className='sr-only'>{tHero('seo_heading_suffix')}</span>
                  </h1>

                  <p className='m-0 max-w-[52ch] text-[15px] leading-[1.55] [color:var(--rc-muted)]'>
                    {tHero('about_text')}
                  </p>

                  <span className='font-mono text-[12px] leading-[1.4] [color:var(--rc-muted)]'>
                    {tHero('education')}
                  </span>

                  <div className='flex items-center justify-center gap-3 md:justify-start'>
                    {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                      <LiquidButton
                        key={label}
                        size={30}
                        href={href}
                        target='_blank'
                        rel='noreferrer'
                        ariaLabel={label}
                        fx='pop'
                        className='liquid-icon'
                      >
                        <Icon size={16} />
                      </LiquidButton>
                    ))}
                  </div>
                </div>
              </div>
            </ReflectiveCard>
          </div>
        </section>

        {/* Кейсы */}

        <section id='work' className='py-16'>
          <div className='w-full'>
            <SectionHeading
              path='~/work'
              subtitle={t('work_sub')}
              characters={locale === 'ru' ? CYRILLIC_CHARS : undefined}
            />

            <WorkRoadmap />

            <div className='mt-12' id='case-callibri'>
              <CaseCallibri
                title={tCase('title')}
                tags={[tCase('tag1'), tCase('tag2'), tCase('tag3')]}
                description={tCase('description')}
                bullets={[
                  tCase('bullet1'),
                  tCase('bullet2'),
                  tCase('bullet3'),
                  tCase('bullet4'),
                  tCase('bullet5'),
                  tCase('bullet6'),
                ]}
                stack={[tCase('stack1'), tCase('stack2'), tCase('stack3'), tCase('stack4'), tCase('stack5')]}
                scene={{
                  dashboard: tCase('scene_dashboard'),
                  sample: tCase('scene_sample'),
                  colSource: tCase('scene_col_source'),
                  colCampaign: tCase('scene_col_campaign'),
                  colQuery: tCase('scene_col_query'),
                  colType: tCase('scene_col_type'),
                  colClass: tCase('scene_col_class'),
                  siteLabel: tCase('site_label'),
                }}
              />
            </div>

            <div className='mt-20' id='case-simple-it'>
              <CaseSimpleIt
                title={tCaseSi('title')}
                tags={[tCaseSi('tag1'), tCaseSi('tag2'), tCaseSi('tag3')]}
                description={tCaseSi('description')}
                bullets={[tCaseSi('bullet1'), tCaseSi('bullet2'), tCaseSi('bullet3')]}
                stack={[
                  tCaseSi('stack1'),
                  tCaseSi('stack2'),
                  tCaseSi('stack3'),
                  tCaseSi('stack4'),
                  tCaseSi('stack5'),
                ]}
                scene={{
                  title: tCaseSi('scene_title'),
                  sample: tCaseSi('scene_sample'),
                  colDevice: tCaseSi('scene_col_device'),
                  colChannel: tCaseSi('scene_col_channel'),
                  colPackets: tCaseSi('scene_col_packets'),
                  colStatus: tCaseSi('scene_col_status'),
                  online: tCaseSi('scene_online'),
                  siteLabel: tCaseSi('site_label'),
                }}
              />
            </div>

            <div className='mt-20' id='case-cablewalker'>
              <CaseCablewalker
                title={tCaseCw('title')}
                tags={[tCaseCw('tag1'), tCaseCw('tag2'), tCaseCw('tag3')]}
                description={tCaseCw('description')}
                bullets={[tCaseCw('bullet1'), tCaseCw('bullet2'), tCaseCw('bullet3')]}
                stack={[
                  tCaseCw('stack1'),
                  tCaseCw('stack2'),
                  tCaseCw('stack3'),
                  tCaseCw('stack4'),
                  tCaseCw('stack5'),
                ]}
                scene={{
                  armed: tCaseCw('scene_armed'),
                  mode: tCaseCw('scene_mode'),
                  sample: tCaseCw('scene_sample'),
                  siteLabel: tCaseCw('site_label'),
                }}
              />
            </div>

            <div className='mt-20' id='case-medicos'>
              <CaseMedicos
                title={tCaseMd('title')}
                tags={[tCaseMd('tag1'), tCaseMd('tag2'), tCaseMd('tag3')]}
                description={tCaseMd('description')}
                bullets={[tCaseMd('bullet1'), tCaseMd('bullet2'), tCaseMd('bullet3'), tCaseMd('bullet4')]}
                stack={[
                  tCaseMd('stack1'),
                  tCaseMd('stack2'),
                  tCaseMd('stack3'),
                  tCaseMd('stack4'),
                  tCaseMd('stack5'),
                ]}
                scene={{
                  title: tCaseMd('scene_title'),
                  sample: tCaseMd('scene_sample'),
                  submit: tCaseMd('scene_submit'),
                  saved: tCaseMd('scene_saved'),
                  siteLabel: '',
                }}
              />
            </div>
          </div>
        </section>

        {/* Стек */}

        <section id='stack' className='pt-6 pb-16'>
          <RevealGroup className='w-full'>
            <RevealItem>
              <SectionHeading
                path='~/stack'
                subtitle={t('stack_sub')}
                characters={locale === 'ru' ? CYRILLIC_CHARS : undefined}
              />
            </RevealItem>

            <RevealItem>
              <StackSection />
            </RevealItem>
          </RevealGroup>
        </section>

        {/* Контакты */}

        <section id='contact' className='pt-2 pb-16'>
          <RevealGroup className='w-full'>
            <RevealItem>
              <SectionHeading
                path='~/contact'
                subtitle={t('contact_sub')}
                characters={locale === 'ru' ? CYRILLIC_CHARS : undefined}
              />
            </RevealItem>

            <RevealItem>
              <ContactSection />
            </RevealItem>
          </RevealGroup>
        </section>
      </main>

      <Footer />

      <BottomNav />
    </div>
  );
}
