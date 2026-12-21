import React from 'react';
import Countdown from './Countdown';

export default function EventDetails({ d, t, targetISO }) {
  return (
    <section className="section" id="details">
      <h2 className="section-title fade-in">{t.eventTitle}</h2>
      <p className="fade-in" style={{ maxWidth: 640, margin: '0 auto 34px', lineHeight: 1.8, color: '#5a422a' }}>
        {d.detailsText || d.inviteText}
      </p>
      <div className="fade-in">
        <Countdown targetISO={targetISO} t={t} />
      </div>
      <div className="card-details fade-in" style={{ marginTop: 34, maxWidth: 700 }}>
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
    </section>
  );
}
