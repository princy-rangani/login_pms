import { useEffect, useState } from 'react';
import logo from '../assets/frasercare-logo.png';
import PillMascotShow from './PillMascotShow.jsx';
import '../styles/SplashScreen.css';

function SplashScreen({
  onFinish,
  onHidden,
  durationMs = 7800,
  fadeMs = 1100,
}) {
  const [hiding, setHiding] = useState(false);

  useEffect(() => {
    let fadeTimer = 0;
    let doneTimer = 0;

    fadeTimer = window.setTimeout(() => {
      setHiding(true);
      onFinish?.();

      doneTimer = window.setTimeout(() => {
        onHidden?.();
      }, fadeMs);
    }, durationMs + 350);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [durationMs, fadeMs, onFinish, onHidden]);

  return (
    <div
      className={`splash-screen${hiding ? ' splash-screen--hiding' : ''}`}
      style={{
        '--splash-fade-ms': `${fadeMs}ms`,
        '--splash-load-ms': `${durationMs}ms`,
      }}
      role="status"
      aria-live="polite"
      aria-label="Loading Frasercare"
    >
      <div className="splash-screen__inner splash-screen__inner--show">
        <PillMascotShow />

        <div
          className="splash-screen__bar"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Loading"
        >
          <div className="splash-screen__bar-fill" />
        </div>

        <div className="splash-screen__brand">
          <img
            src={logo}
            alt="frasercare.ca"
            className="splash-screen__logo"
          />
          <p className="splash-screen__tagline">
            Pharmacy Management System
          </p>
        </div>
      </div>
    </div>
  );
}

export default SplashScreen;
