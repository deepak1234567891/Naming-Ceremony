import React from 'react';

export default function Navbar({ lang, setLang, onEdit, onDownloadPng, onDownloadPdf, onPrint, onShare, musicOn, toggleMusic, t }) {
  return (
    <nav className="navbar no-print">
      <a className="nav-brand" href="#top">
        Namakarana
        <small>{t.brandSub}</small>
      </a>
      <div className="nav-actions">
        <button className="btn" onClick={() => setLang(lang === 'kn' ? 'en' : 'kn')}>
          {lang === 'kn' ? 'EN' : 'ಕನ್ನಡ'}
        </button>
        <button className="btn" onClick={onEdit}>{t.edit}</button>
        <button className="btn" onClick={onDownloadPng}>{t.png}</button>
        <button className="btn" onClick={onDownloadPdf}>{t.pdf}</button>
        <button className="btn" onClick={onPrint}>{t.print}</button>
        <button className="btn" onClick={onShare}>{t.share}</button>
        <button className={`btn ${musicOn ? 'music-on' : ''}`} onClick={toggleMusic}>
          {musicOn ? '⏸ ' + t.musicPause : '▶ ' + t.musicPlay}
        </button>
      </div>
    </nav>
  );
}
