import { useEffect, useRef } from 'react';
import '../styles/PillMascotShow.css';

/* Loading: wave → open (cap + capsules out) → juggle — no spin */
const ACTS_FULL = [
  { c: 'wave', d: 2000 },
  { c: 'open', d: 3400 },
  { c: 'juggle', d: 3600 },
];

const ACTS_COMPACT = [{ c: 'wave', d: 2800 }];

function buildSvg(viewBox) {
  return `
<svg viewBox="${viewBox}" class="pill-show__svg" role="img" aria-label="Frasercare capsule mascot" overflow="visible">
  <ellipse id="sh" cx="236" cy="590" rx="125" ry="12" fill="rgba(80,50,121,.2)"/>

  <g class="act-wave" id="stage">
  <g id="m">
    <g class="foot-l"><rect x="190" y="480" width="14" height="60" rx="7" fill="#503279"/><ellipse cx="177" cy="563" rx="38" ry="18" fill="#503279"/></g>
    <g class="foot-r"><rect x="270" y="480" width="14" height="60" rx="7" fill="#503279"/><ellipse cx="297" cy="563" rx="38" ry="18" fill="#503279"/></g>

    <g class="arm-l">
      <path d="M118 340 C85 345 62 370 55 405" fill="none" stroke="#503279" stroke-width="12" stroke-linecap="round"/>
      <circle cx="55" cy="406" r="21" fill="#f4f0e9" stroke="#503279" stroke-width="6"/>
    </g>
    <g class="arm-r">
      <path d="M358 302 C410 300 428 260 432 218" fill="none" stroke="#503279" stroke-width="12" stroke-linecap="round"/>
      <circle cx="434" cy="203" r="22" fill="#f4f0e9" stroke="#503279" stroke-width="6"/>
    </g>

    <path d="M118 250 H356 V380 C356 450 305 494 237 494 C169 494 118 450 118 380 Z" fill="#f4f0e9" stroke="#503279" stroke-width="7"/>
    <ellipse cx="237" cy="251" rx="116" ry="9" fill="#d9d2c3"/>

    <path d="M166 298 Q187 288 208 299" fill="none" stroke="#503279" stroke-width="4" stroke-linecap="round"/>
    <path d="M265 299 Q286 288 308 298" fill="none" stroke="#503279" stroke-width="4" stroke-linecap="round"/>
    <g class="eye"><circle cx="187" cy="334" r="18" fill="#503279"/><circle cx="192" cy="328" r="6" fill="#fff"/></g>
    <g class="eye"><circle cx="287" cy="334" r="18" fill="#503279"/><circle cx="292" cy="328" r="6" fill="#fff"/></g>
    <ellipse class="blush" cx="153" cy="378" rx="20" ry="12" fill="#f7a8a8"/>
    <ellipse class="blush" cx="321" cy="378" rx="20" ry="12" fill="#f7a8a8"/>
    <path class="smile" d="M203 374 Q237 410 272 374" fill="none" stroke="#503279" stroke-width="5" stroke-linecap="round"/>

    <g transform="translate(237 245)">
      <path class="spark" style="--dx:-110px;--dy:-150px;animation-delay:0s" d="M0-12 4-4 12 0 4 4 0 12-4 4-12 0-4-4Z" fill="#503279"/>
      <path class="spark" style="--dx:90px;--dy:-170px;animation-delay:.2s" d="M0-12 4-4 12 0 4 4 0 12-4 4-12 0-4-4Z" fill="#ffffff"/>
      <path class="spark" style="--dx:-30px;--dy:-200px;animation-delay:.4s" d="M0-12 4-4 12 0 4 4 0 12-4 4-12 0-4-4Z" fill="#89C7EC"/>
      <path class="spark" style="--dx:140px;--dy:-110px;animation-delay:.6s" d="M0-12 4-4 12 0 4 4 0 12-4 4-12 0-4-4Z" fill="#503279"/>
      <path class="spark" style="--dx:-150px;--dy:-80px;animation-delay:.8s" d="M0-12 4-4 12 0 4 4 0 12-4 4-12 0-4-4Z" fill="#ffffff"/>
      <path class="spark" style="--dx:30px;--dy:-140px;animation-delay:1s" d="M0-12 4-4 12 0 4 4 0 12-4 4-12 0-4-4Z" fill="#89C7EC"/>
    </g>

    <!-- small capsules popping out when cap opens -->
    <g class="pop-capsules" transform="translate(237 230)">
      <g class="pop-cap" style="--dx:-70px;--dy:-120px;animation-delay:0.05s">
        <rect x="-14" y="-7" width="28" height="14" rx="7" fill="#f4f0e9" stroke="#503279" stroke-width="1.5"/>
        <path d="M-14 0 A7 7 0 0 1 -7 -7 H0 V7 H-7 A7 7 0 0 1 -14 0Z" fill="#89C7EC"/>
      </g>
      <g class="pop-cap" style="--dx:55px;--dy:-140px;animation-delay:0.2s">
        <rect x="-14" y="-7" width="28" height="14" rx="7" fill="#89C7EC" stroke="#503279" stroke-width="1.5"/>
        <path d="M-14 0 A7 7 0 0 1 -7 -7 H0 V7 H-7 A7 7 0 0 1 -14 0Z" fill="#503279"/>
      </g>
      <g class="pop-cap" style="--dx:10px;--dy:-165px;animation-delay:0.35s">
        <rect x="-14" y="-7" width="28" height="14" rx="7" fill="#f4f0e9" stroke="#503279" stroke-width="1.5"/>
        <path d="M-14 0 A7 7 0 0 1 -7 -7 H0 V7 H-7 A7 7 0 0 1 -14 0Z" fill="#503279"/>
      </g>
      <g class="pop-cap" style="--dx:-35px;--dy:-95px;animation-delay:0.5s">
        <rect x="-14" y="-7" width="28" height="14" rx="7" fill="#89C7EC" stroke="#503279" stroke-width="1.5"/>
        <path d="M-14 0 A7 7 0 0 1 -7 -7 H0 V7 H-7 A7 7 0 0 1 -14 0Z" fill="#f4f0e9"/>
      </g>
    </g>

    <g id="cap">
      <path d="M118 250 V150 C118 80 168 35 237 35 C306 35 356 80 356 150 V250 Z" fill="#89C7EC" stroke="#503279" stroke-width="7"/>
      <rect x="118" y="235" width="238" height="16" fill="#503279"/>
      <rect x="148" y="62" width="20" height="116" rx="10" fill="#fff" opacity=".3"/>
      <path d="M238 99h30a8 8 0 0 1 8 8v28h14a8 8 0 0 1 8 8v14a8 8 0 0 1-8 8h-14v8a8 8 0 0 1-8 8h-30a8 8 0 0 1-8-8v-8h-14a8 8 0 0 1-8-8v-14a8 8 0 0 1 8-8h14v-28a8 8 0 0 1 8-8z" transform="translate(-14 -2)" fill="#503279"/>
    </g>
  </g>

  <g class="juggle" transform="translate(237 40)">
    <g class="jx" style="--d:0s"><g class="jy" style="--d:0s"><g class="jr"><rect x="-18" y="-9" width="36" height="18" rx="9" fill="#f4f0e9" stroke="#503279" stroke-width="1.5"/><path d="M-18 0 A9 9 0 0 1 -9 -9 H0 V9 H-9 A9 9 0 0 1 -18 0Z" fill="#89C7EC"/></g></g></g>
    <g class="jx" style="--d:-.33s"><g class="jy" style="--d:-.33s"><g class="jr"><rect x="-18" y="-9" width="36" height="18" rx="9" fill="#89C7EC" stroke="#503279" stroke-width="1.5"/><path d="M-18 0 A9 9 0 0 1 -9 -9 H0 V9 H-9 A9 9 0 0 1 -18 0Z" fill="#503279"/></g></g></g>
    <g class="jx" style="--d:-.66s"><g class="jy" style="--d:-.66s"><g class="jr"><rect x="-18" y="-9" width="36" height="18" rx="9" fill="#f4f0e9" stroke="#503279" stroke-width="1.5"/><path d="M-18 0 A9 9 0 0 1 -9 -9 H0 V9 H-9 A9 9 0 0 1 -18 0Z" fill="#503279"/></g></g></g>
  </g>
  </g>
</svg>
`;
}

function PillMascotShow({ className = '', compact = false }) {
  const wrapRef = useRef(null);
  const indexRef = useRef(0);
  const timerRef = useRef(0);
  const viewBox = compact ? '55 25 370 560' : '0 -160 480 780';
  const acts = compact ? ACTS_COMPACT : ACTS_FULL;

  useEffect(() => {
    const stage = wrapRef.current?.querySelector('#stage');
    if (!stage) return undefined;

    let alive = true;
    indexRef.current = 0;

    const run = () => {
      if (!alive) return;
      const act = acts[indexRef.current % acts.length];
      indexRef.current += 1;
      stage.setAttribute('class', `act-${act.c}`);
      timerRef.current = window.setTimeout(run, act.d);
    };

    run();

    return () => {
      alive = false;
      window.clearTimeout(timerRef.current);
    };
  }, [acts]);

  return (
    <div
      className={`pill-show${compact ? ' pill-show--compact' : ''}${className ? ` ${className}` : ''}`}
      ref={wrapRef}
      dangerouslySetInnerHTML={{ __html: buildSvg(viewBox) }}
    />
  );
}

export default PillMascotShow;
