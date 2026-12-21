import React from 'react';

export default function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="blessing">
        {t.blessing1}<br />
        {t.blessing2}
      </div>
      <div className="thanks">{t.thanks}</div>
      <div className="tiny">{t.madeWith}</div>
    </footer>
  );
}
