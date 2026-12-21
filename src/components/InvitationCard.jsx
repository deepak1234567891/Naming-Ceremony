import React from 'react';
import BabyCradle from './BabyCradle';

function CornerFloral({ cls = '' }) {
  return (
    <svg className={`corner-floral ${cls}`} viewBox="0 0 130 130" aria-hidden="true">
      <path className="stem" d="M65 130 C60 90 70 60 65 20" stroke="#1f5c3a" strokeWidth="4" fill="none" strokeLinecap="round" />
      <ellipse className="leaflet" cx="45" cy="95" rx="12" ry="6" fill="#2e7d4f" transform="rotate(-35 45 95)" />
      <ellipse className="leaflet" cx="85" cy="80" rx="12" ry="6" fill="#3a9a63" transform="rotate(35 85 80)" />
      <ellipse className="leaflet" cx="48" cy="55" rx="10" ry="5" fill="#1f5c3a" transform="rotate(-40 48 55)" />
      <circle className="bud" cx="65" cy="18" r="7" fill="#7a1f2b" />
      <circle cx="65" cy="18" r="11" fill="none" stroke="#c9973b" strokeWidth="1.5" />
      <circle className="rose pink" cx="58" cy="34" r="14" />
      <circle className="rose yellow" cx="36" cy="66" r="13" />
      <circle className="rose pink2" cx="92" cy="66" r="13" />
      <circle className="rose yellow" cx="80" cy="38" r="11" style={{ top: 0, left: 0 }} />
      <circle cx="95" cy="30" r="8" fill="#f2b632" />
      <circle cx="33" cy="30" r="8" fill="#d4708e" />
    </svg>
  );
}

function Toran() {
  const leaves = [];
  for (let i = 0; i < 16; i++) {
    leaves.push(<span key={i} className="leaf" style={{ marginLeft: i === 0 ? 0 : 6 }} />);
  }
  return <div className="toran">{leaves}</div>;
}

function Bells() {
  return (
    <div className="bells">
      <span className="bell" />
      <span className="bell" />
      <span className="bell" />
    </div>
  );
}

export default function InvitationCard({ d, photo, onPhotoChange, cardRef, t }) {
  return (
    <div className="invite-wrap" id="invitation">
      <div className="invitation-card card-entrance" ref={cardRef}>
        <Toran />
        <Bells />
        <CornerFloral cls="tl" />
        <CornerFloral cls="tr" />
        <CornerFloral cls="bl" />
        <CornerFloral cls="br" />

        <div className="marigold-row">
          {Array.from({ length: 11 }).map((_, i) => (
            <span key={i} className="marigold" style={{ animationDelay: `${i * -1.3}s` }} />
          ))}
        </div>

        <div className="card-body">
          <div className="card-text">
            <div className="prasana">{d.prasana}</div>
            <div className="sastra">{d.sastra}</div>
            <p className="invite-line">{d.inviteText}</p>
            <div className="names">
              <div>{d.inviters}</div>
              <div className="grandparents">{d.grandparents}</div>
            </div>
            <div className="card-details">
              <div className="detail-box">
                <div className="label">{t.date}</div>
                <div className="value">{d.date}<small>{d.day}</small></div>
              </div>
              <div className="detail-box">
                <div className="label">{t.time}</div>
                <div className="value">{d.time}</div>
              </div>
              <div className="detail-box">
                <div className="label">{t.lunch}</div>
                <div className="value">{d.lunch}</div>
              </div>
              <div className="detail-box">
                <div className="label">{t.venue}</div>
                <div className="value">{d.venueShort}<small>{d.venueShort2}</small></div>
              </div>
            </div>
          </div>

          <BabyCradle photo={photo} onPhotoChange={onPhotoChange} t={t} />
        </div>
      </div>
    </div>
  );
}
