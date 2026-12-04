import { useEffect, useRef } from 'react';

function buildMarkup(calm) {
  const calmCss = calm
    ? `
    .capsy-calm .cp-shadow,
    .capsy-calm .cp-hop,
    .capsy-calm .cp-sway,
    .capsy-calm .cp-leg-l,
    .capsy-calm .cp-leg-r,
    .capsy-calm .cp-arm-l,
    .capsy-calm .cp-mouth,
    .capsy-calm .cp-cross{animation:none!important;transform:none!important}
    .capsy-calm .cp-arm-r{animation:cp-wave 4.8s ease-in-out infinite}
    `
    : '';

  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="40 20 300 330" width="100%" height="100%" role="img" aria-label="Capsy" class="${calm ? 'capsy-calm' : ''}">
  <title>Capsy</title>
  <style>
    svg *{transform-box:view-box}
    .cp-shadow{transform-origin:190px 328px;animation:cp-shadow 1.6s infinite}
    @keyframes cp-shadow{
      0%{transform:scale(1.08);opacity:1;animation-timing-function:ease-out}
      35%{transform:scale(.55);opacity:.35;animation-timing-function:ease-in}
      65%{transform:scale(1.15);opacity:1;animation-timing-function:ease-out}
      100%{transform:scale(1.08);opacity:1}}
    .cp-flip{transform-origin:190px 186px}
    .cp-flip.go{animation:cp-flip .95s ease-in-out}
    @keyframes cp-flip{0%{transform:translateY(0) rotate(0)}50%{transform:translateY(-20px) rotate(180deg)}100%{transform:translateY(0) rotate(360deg)}}
    .cp-hop{transform-origin:190px 323px;animation:cp-hop 1.6s infinite}
    @keyframes cp-hop{
      0%{transform:translateY(0) scale(1.08,.92);animation-timing-function:ease-out}
      35%{transform:translateY(-24px) scale(.95,1.07);animation-timing-function:ease-in}
      65%{transform:translateY(0) scale(1.1,.9);animation-timing-function:ease-out}
      80%{transform:translateY(0) scale(.98,1.02);animation-timing-function:ease-in-out}
      100%{transform:translateY(0) scale(1.08,.92)}}
    .cp-sway{transform-origin:190px 323px;animation:cp-sway 3.2s ease-in-out infinite}
    @keyframes cp-sway{0%,100%{transform:rotate(-3.5deg)}50%{transform:rotate(3.5deg)}}
    .cp-leg-l{transform-origin:170px 280px;animation:cp-legl 1.6s ease-in-out infinite}
    .cp-leg-r{transform-origin:210px 280px;animation:cp-legr 1.6s ease-in-out infinite}
    @keyframes cp-legl{0%,100%{transform:rotate(0)}35%{transform:rotate(16deg)}65%{transform:rotate(-5deg)}}
    @keyframes cp-legr{0%,100%{transform:rotate(0)}35%{transform:rotate(-16deg)}65%{transform:rotate(5deg)}}
    .cp-arm-l{transform-origin:131px 200px;animation:cp-swing 1.6s ease-in-out infinite}
    @keyframes cp-swing{0%,100%{transform:rotate(-6deg)}35%{transform:rotate(24deg)}65%{transform:rotate(-12deg)}}
    .cp-arm-r{transform-origin:249px 185px;animation:cp-wave 4.8s ease-in-out infinite}
    @keyframes cp-wave{
      0%,50%,100%{transform:rotate(0)}
      4%{transform:rotate(-22deg)}  10%{transform:rotate(16deg)}
      16%{transform:rotate(-22deg)} 22%{transform:rotate(16deg)}
      28%{transform:rotate(-22deg)} 34%{transform:rotate(16deg)}
      40%{transform:rotate(-18deg)}}
    svg:hover .cp-arm-r{animation-duration:2.4s}
    .cp-eye-l{transform-origin:165px 200px;animation:cp-blink 3.2s ease-in-out infinite}
    .cp-eye-r{transform-origin:215px 200px;animation:cp-blink 3.2s ease-in-out infinite}
    @keyframes cp-blink{0%,90%,100%{transform:scaleY(1)}94%{transform:scaleY(.07)}}
    .cp-gaze{animation:cp-gaze 6s ease-in-out infinite}
    @keyframes cp-gaze{0%,28%,58%,100%{transform:translate(0,0)}34%,50%{transform:translate(5px,1px)}72%,90%{transform:translate(-5px,0)}}
    .cp-brows{animation:cp-brows 4.8s ease-in-out infinite}
    @keyframes cp-brows{0%,3%,46%,100%{transform:translateY(0)}9%,40%{transform:translateY(-6px)}}
    .cp-mouth{transform-origin:190px 220px;animation:cp-talk 1.6s ease-in-out infinite}
    @keyframes cp-talk{0%,100%{transform:scale(1,1)}35%{transform:scale(1.1,1.28)}65%{transform:scale(.96,.9)}}
    .cp-cross{transform-origin:190px 104px;animation:cp-pulse 1.6s ease-in-out infinite}
    @keyframes cp-pulse{0%,100%{transform:scale(1)}35%{transform:scale(1.12)}}
    ${calmCss}
    @media (prefers-reduced-motion:reduce){svg *{animation:none!important}}
  </style>
  <defs>
    <clipPath id="cp-shoe-clip"><path d="M-16 -8 L-16.5 -17 Q-16.5 -21 -12 -21 L2 -21 Q5 -21 7 -18 Q10 -14 17 -12.5 Q25 -11 25 -8 Z"/></clipPath>
    <g id="cp-shoe">
      <path d="M0 -20 Q1 -25 6 -24 Q9.5 -23 8.5 -18 Z" fill="#F5F1E8" stroke="#503279" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M-16 -8 L-16.5 -17 Q-16.5 -21 -12 -21 L2 -21 Q5 -21 7 -18 Q10 -14 17 -12.5 Q25 -11 25 -8 Z" fill="#F5F1E8" stroke="#503279" stroke-width="2" stroke-linejoin="round"/>
      <g clip-path="url(#cp-shoe-clip)">
        <path d="M-18 -23 L-8 -23 Q-6 -15 -9 -7 L-18 -7 Z" fill="#89C7EC"/>
        <path d="M14 -15 Q11 -10 13 -6 L30 -6 L30 -15 Z" fill="#89C7EC"/>
        <path d="M-5 -12 Q3 -15 10 -9" stroke="#89C7EC" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.8"/>
      </g>
      <path d="M-16.5 -17 Q-16.5 -21 -12 -21 L2 -21" stroke="#503279" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M5.6 -18 L3.8 -15 M8.8 -15.2 L7 -12.2 M12.5 -12.6 L11 -10.4" stroke="#503279" stroke-width="1.8" stroke-linecap="round" fill="none"/>
      <rect x="-17.5" y="-9" width="43.5" height="8" rx="4" fill="#ffffff" stroke="#503279" stroke-width="2"/>
      <path d="M-10 -5 H20" stroke="#89C7EC" stroke-width="1.6" stroke-linecap="round"/>
    </g>
  </defs>
  <ellipse class="cp-shadow" cx="190" cy="328" rx="62" ry="7" fill="#000" fill-opacity="0.12"/>
  <g class="cp-flip" id="cp-flipper">
  <g class="cp-hop">
  <g class="cp-sway">
    <g class="cp-leg-l">
      <path d="M170 280 L170 308" stroke="#503279" stroke-width="6" stroke-linecap="round" fill="none"/>
      <use href="#cp-shoe" transform="translate(164 323) scale(-1 1)"/>
    </g>
    <g class="cp-leg-r">
      <path d="M210 280 L210 308" stroke="#503279" stroke-width="6" stroke-linecap="round" fill="none"/>
      <use href="#cp-shoe" transform="translate(216 323)"/>
    </g>
    <g class="cp-arm-l">
      <path d="M131 200 Q106 210 100 232" stroke="#503279" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <circle cx="99" cy="236" r="10" fill="#F5F1E8" stroke="#503279" stroke-width="3"/>
    </g>
    <g class="cp-arm-r">
      <path d="M249 185 Q282 178 288 140" stroke="#503279" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <circle cx="289" cy="134" r="11" fill="#F5F1E8" stroke="#503279" stroke-width="3"/>
    </g>
    <rect x="130" y="50" width="120" height="230" rx="60" fill="#F5F1E8"/>
    <path d="M130 155 V110 A60 60 0 0 1 250 110 V155 Z" fill="#89C7EC"/>
    <rect x="130" y="150" width="120" height="8" fill="#503279"/>
    <rect x="146" y="62" width="10" height="60" rx="5" fill="#fff" opacity="0.35"/>
    <rect x="130" y="50" width="120" height="230" rx="60" fill="none" stroke="#503279" stroke-width="3"/>
    <g class="cp-cross"><rect x="182" y="82" width="16" height="44" rx="4" fill="#503279"/><rect x="168" y="96" width="44" height="16" rx="4" fill="#503279"/></g>
    <g class="cp-gaze">
      <g class="cp-eye-l"><circle cx="165" cy="200" r="9" fill="#503279"/><circle cx="168" cy="197" r="3" fill="#fff"/></g>
      <g class="cp-eye-r"><circle cx="215" cy="200" r="9" fill="#503279"/><circle cx="218" cy="197" r="3" fill="#fff"/></g>
    </g>
    <g class="cp-brows"><path d="M155 182 Q165 176 175 182 M205 182 Q215 176 225 182" stroke="#503279" stroke-width="3" stroke-linecap="round" fill="none"/></g>
    <ellipse cx="148" cy="222" rx="10" ry="6" fill="#F4A9A8"/><ellipse cx="232" cy="222" rx="10" ry="6" fill="#F4A9A8"/>
    <g class="cp-mouth"><path d="M173 220 Q190 242 207 220" stroke="#503279" stroke-width="3.5" stroke-linecap="round" fill="none"/></g>
  </g>
  </g>
  </g>
</svg>
`;
}

function CapsyMascot({ className, calm = true }) {
  const wrapRef = useRef(null);

  useEffect(() => {
    if (calm) return undefined;

    const root = wrapRef.current?.querySelector('svg');
    const flipper = root?.querySelector('#cp-flipper');
    if (!root || !flipper) return undefined;

    root.style.cursor = 'pointer';
    const onClick = () => {
      flipper.classList.remove('go');
      void flipper.getBoundingClientRect();
      flipper.classList.add('go');
    };
    const onAnimEnd = (event) => {
      if (event.animationName === 'cp-flip') flipper.classList.remove('go');
    };
    root.addEventListener('click', onClick);
    flipper.addEventListener('animationend', onAnimEnd);
    return () => {
      root.removeEventListener('click', onClick);
      flipper.removeEventListener('animationend', onAnimEnd);
    };
  }, [calm]);

  return (
    <div
      className={className}
      ref={wrapRef}
      dangerouslySetInnerHTML={{ __html: buildMarkup(calm) }}
    />
  );
}

export default CapsyMascot;
