'use client';

import { useTranslations } from 'next-intl';

interface PipeStep {
  label: string;
  caption: string;
  caption2: string;
}

const BOX_W = 150;
const BOX_H = 84;
const COLS_X = [4, 168, 332, 496];
const ROWS_Y = [14, 126];
const rowMid = (r: number) => ROWS_Y[r] + BOX_H / 2;
const RIGHT_CENTER = COLS_X[3] + BOX_W / 2; // 571

const LEGS = [
  { d: `M ${COLS_X[0] + BOX_W} ${rowMid(0)} H ${COLS_X[1]}`, delay: 1.0 },
  { d: `M ${COLS_X[1] + BOX_W} ${rowMid(0)} H ${COLS_X[2]}`, delay: 1.3 },
  { d: `M ${COLS_X[2] + BOX_W} ${rowMid(0)} H ${COLS_X[3]}`, delay: 1.6 },
  { d: `M ${RIGHT_CENTER} ${ROWS_Y[0] + BOX_H} V ${ROWS_Y[1]}`, delay: 1.9 },
  { d: `M ${COLS_X[3]} ${rowMid(1)} H ${COLS_X[2] + BOX_W}`, delay: 2.2 },
  { d: `M ${COLS_X[2]} ${rowMid(1)} H ${COLS_X[1] + BOX_W}`, delay: 2.5 },
  { d: `M ${COLS_X[1]} ${rowMid(1)} H ${COLS_X[0] + BOX_W}`, delay: 2.8 },
];

/** порядок блоков в раскладке-змейке: [ряд][визуальная позиция] → индекс шага */
const LAYOUT: { x: number; y: number; step: number }[] = [
  { x: COLS_X[0], y: ROWS_Y[0], step: 0 },
  { x: COLS_X[1], y: ROWS_Y[0], step: 1 },
  { x: COLS_X[2], y: ROWS_Y[0], step: 2 },
  { x: COLS_X[3], y: ROWS_Y[0], step: 3 },
  { x: COLS_X[3], y: ROWS_Y[1], step: 4 },
  { x: COLS_X[2], y: ROWS_Y[1], step: 5 },
  { x: COLS_X[1], y: ROWS_Y[1], step: 6 },
  { x: COLS_X[0], y: ROWS_Y[1], step: 7 },
];

export const PipelineFigure = () => {
  const t = useTranslations('roadmap');
  const steps = t.raw('pipeline') as PipeStep[];

  return (
    <svg viewBox='0 0 650 226' className='h-auto w-full' role='img' aria-label='pipeline'>
      <defs>
        <marker
          id='pipe-tip'
          viewBox='0 0 10 10'
          refX='8'
          refY='5'
          markerWidth='6.5'
          markerHeight='6.5'
          orient='auto-start-reverse'
        >
          <path d='M 0 1.2 L 9 5 L 0 8.8 Z' fill='#ffffff' fillOpacity='0.75' />
        </marker>
      </defs>

      {LEGS.map((leg, i) => (
        <g key={i}>
          <path
            d={leg.d}
            fill='none'
            stroke='#ffffff'
            strokeOpacity='0.35'
            strokeWidth='1.1'
            strokeLinecap='round'
            pathLength={100}
            markerEnd='url(#pipe-tip)'
            className='pipe-leg'
            style={{ animationDelay: `${leg.delay}s` }}
          />

          <path
            d={leg.d}
            fill='none'
            stroke='#dcf700'
            strokeWidth='1.6'
            strokeLinecap='round'
            className='pipe-comet'
            style={{ animationDelay: `${i * 0.55}s` }}
          />
        </g>
      ))}

      {LAYOUT.map(({ x, y, step }) => {
        const data = steps[step];

        if (!data) return null;

        return (
          <g key={data.label} className='pipe-box' style={{ animationDelay: `${step * 0.3}s` }}>
            <rect
              x={x + 0.5}
              y={y + 0.5}
              width={BOX_W - 1}
              height={BOX_H - 1}
              fill='#0a0a0a'
              stroke='#ffffff'
              strokeOpacity='0.18'
            />

            <text x={x + 13} y={y + 23} fontFamily='monospace' fontSize='11.5' fill='#8b8b93'>
              <tspan fill='#dcf700'>{`0${step + 1}`}</tspan>

              <tspan dx='9' fill='#f4f4f5' fontWeight='600' fontSize='13' fontFamily='inherit'>
                {data.label}
              </tspan>
            </text>

            <text x={x + 13} y={y + 48} fontSize='9.5' fill='#8b8b93' fontFamily='monospace'>
              {data.caption}
            </text>

            <text x={x + 13} y={y + 65} fontSize='9.5' fill='#8b8b93' fontFamily='monospace'>
              {data.caption2}
            </text>
          </g>
        );
      })}

      <style>{`
        .pipe-box { opacity: 0; animation: pipe-in .45s ease forwards; }
        .pipe-leg { stroke-dasharray: 100; stroke-dashoffset: 100; animation: pipe-leg-draw .45s ease forwards; filter: drop-shadow(0 0 3px rgba(255,255,255,0.25)); }
        .pipe-comet { stroke-dasharray: 16 400; animation: pipe-comet-run 3.2s linear infinite; filter: drop-shadow(0 0 4px #dcf700); opacity: 0.9; }
        @keyframes pipe-in { to { opacity: 1; } }
        @keyframes pipe-leg-draw { to { stroke-dashoffset: 0; } }
        @keyframes pipe-comet-run { from { stroke-dashoffset: 416; } to { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) {
          .pipe-box, .pipe-leg { animation-duration: 0s; animation-delay: 0s; }
          .pipe-comet { display: none; }
        }
      `}</style>
    </svg>
  );
};
