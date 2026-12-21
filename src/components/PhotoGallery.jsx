import React from 'react';

const SLOTS = 6;

export default function PhotoGallery({ photos, onChange, t }) {
  return (
    <section className="section" id="gallery">
      <h2 className="section-title fade-in">{t.galleryTitle}</h2>
      <div className="gallery-grid">
        {Array.from({ length: SLOTS }).map((_, i) => (
          <div className="gallery-item fade-in" key={i} style={{ transitionDelay: `${i * 0.08}s` }}>
            <div className="gallery-frame">
              {photos[i] ? (
                <img src={photos[i]} alt={`Photo ${i + 1}`} />
              ) : (
                <div className="gallery-placeholder">🍼</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
