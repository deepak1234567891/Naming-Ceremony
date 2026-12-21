import React, { useRef } from 'react';

export default function BabyCradle({ photo, onPhotoChange, t }) {
  const fileRef = useRef(null);

  const handleFile = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onPhotoChange(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="cradle-wrap">
      <div className="cradle">
        <div className="cradle-photo">
          {photo ? (
            <img src={photo} alt="Baby" />
          ) : (
            <div className="placeholder">
              <span className="big">🍼</span>
              <span>{t.addPhoto}</span>
            </div>
          )}
        </div>
        <div className="cradle-base" />
      </div>
      <div className="cradle-upload no-print">
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={handleFile}
        />
        <button className="btn" onClick={() => fileRef.current.click()}>
          {photo ? t.changePhoto : t.uploadPhoto}
        </button>
      </div>
    </div>
  );
}
