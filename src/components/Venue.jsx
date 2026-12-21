import React from 'react';
import QRCode from 'react-qr-code';

export default function Venue({ d, t }) {
  const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(d.venueQuery)}&output=embed`;
  const mapsLink = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(d.venueQuery)}`;

  return (
    <section className="section" id="venue">
      <h2 className="section-title fade-in">{t.venueTitle}</h2>
      <div className="map-frame fade-in">
        <iframe
          title="Venue map"
          src={mapsEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      <p className="fade-in" style={{ marginTop: 20, fontSize: '1.05rem', lineHeight: 2, color: '#4a3524' }}>
        {d.venue}
      </p>
      <div className="qr-box fade-in">
        <div className="qr-frame">
          <QRCode value={mapsLink} size={140} bgColor="#fffaf0" fgColor="#7a1f2b" />
        </div>
        <div className="qr-text">
          <strong>{t.scanForDirections}</strong>
          <span>{t.qrHint}</span>
        </div>
      </div>
      <a className="btn primary fade-in" style={{ marginTop: 18, display: 'inline-block', textDecoration: 'none' }} href={mapsLink} target="_blank" rel="noreferrer">
        {t.directions}
      </a>
    </section>
  );
}
