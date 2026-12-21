import React from 'react';

export default function BabyCradle({ photo, onPhotoChange, t }) {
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
    </div>
  );
}
