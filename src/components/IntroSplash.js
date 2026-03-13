import React, { useEffect, useState } from 'react';
import logo from '../assets/codineb-logo.svg';

export default function IntroSplash() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const t = setTimeout(() => setVisible(false), 1350);
    return () => clearTimeout(t);
  }, []);

  if (!visible) return null;

  return (
    <div className="intro-splash" aria-hidden="true">
      <div className="intro-splash-inner">
        <div className="intro-logo">
          <img src={logo} alt="" />
        </div>
        <div className="intro-title">
          <span className="intro-title-brand">CODINEB</span>
          <span className="intro-title-sub">Infrastructure & Digital</span>
        </div>
      </div>
    </div>
  );
}
