import React from 'react';

export default function FamilyDetails({ d, t }) {
  return (
    <section className="section" id="family">
      <h2 className="section-title fade-in">{t.familyTitle}</h2>
      <div className="names fade-in" style={{ maxWidth: 640, margin: '0 auto', fontSize: '1.05rem' }}>
        <div>{d.inviters}</div>
        <div className="grandparents">{d.grandparents}</div>
        {d.extraFamily && <div className="grandparents">{d.extraFamily}</div>}
      </div>
      <p className="fade-in" style={{ marginTop: 26, maxWidth: 620, marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.9, color: '#5a422a' }}>
        {t.familyMessage}
      </p>
    </section>
  );
}
