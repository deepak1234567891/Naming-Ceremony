import React from 'react';

export default function WelcomeSection({ t, onOpen }) {
  return (
    <section className="welcome" id="top">
      <div className="om fade-in">॥ Shri Gurubhyo Namaha ॥</div>
      <h1 className="fade-in fade-in-delay-1">ಶ್ರೀ ನಾಮಕರಣ</h1>
      <div className="subtitle fade-in fade-in-delay-2">Namakarana Mahotsava</div>
      <div className="en-sub fade-in fade-in-delay-3">BABY NAMING CEREMONY</div>
      <button className="btn primary open-btn fade-in fade-in-delay-3" onClick={onOpen}>
        {t.openInvitation}
      </button>
      <div className="scroll-hint">{t.scrollHint} ↓</div>
    </section>
  );
}
