export const DEFAULT_SELECT_PROPS = {} as const;

export const SELECT_CSS = `
.liquid-select{position:relative;display:inline-flex;--ls-fg:#0B132B;--ls-fg-soft:rgba(11,19,43,.6)}
.liquid-select[data-tone="dark"]{--ls-fg:#F1F7FF;--ls-fg-soft:rgba(241,247,255,.66)}
.liquid-select .liquid-select-panel{position:absolute;top:calc(100% + 10px);right:0;min-width:100%;width:max-content;z-index:60;
  display:flex;flex-direction:column;align-items:stretch;gap:2px;padding:6px;border-radius:20px;
  opacity:0;transform:translateY(-6px) scale(.97);transform-origin:top right;pointer-events:none;
  transition:opacity .18s ease,transform .22s cubic-bezier(.3,1.4,.5,1)}
.liquid-select .liquid-select-panel::before{display:none}
.liquid-select[data-open="true"] .liquid-select-panel{opacity:1;transform:none;pointer-events:auto}
.liquid-select .liquid-select-panel .nimbus-item{width:100%;justify-content:flex-start;padding:0 16px}
.liquid-select-option[data-highlighted="true"]{color:var(--n-fg)}
.liquid-select-option-icon{display:inline-flex;align-items:center}
.liquid-select-chevron{display:inline-flex;transition:transform .25s cubic-bezier(.3,1.4,.5,1)}
.liquid-select[data-open="true"] .liquid-select-chevron{transform:rotate(180deg)}
@media (prefers-reduced-motion:reduce){.liquid-select-panel,.liquid-select-chevron{transition:none}}
`;
