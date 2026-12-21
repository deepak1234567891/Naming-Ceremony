import React, { useRef } from 'react';

const SLOTS = 6;

export default function PhotoGallery({ photos, onChange, t }) {
  const fileRefs = useRef([]);

  const handleFile = (idx) => (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const next = [...photos];
      next[idx] = reader.result;
      onChange(next);
    };
    reader.readAsDataURL(file);
  };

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
            <button
              className="btn gallery-btn no-print"
              onClick={() => fileRefs.current[i] && fileRefs.current[i].click()}
            >
              {photos[i] ? t.changePhoto : t.uploadPhoto}
            </button>
            <input
              ref={(el) => (fileRefs.current[i] = el)}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handleFile(i)}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
