import React from 'react';

export default function EditPanel({ open, onClose, d, setD, t }) {
  const set = (key) => (e) => setD({ ...d, [key]: e.target.value });

  const fields = [
    ['namah', t.fNamah],
    ['prasana', t.fPrasana],
    ['sastra', t.fSastra],
    ['inviteText', t.fInvite],
    ['detailsText', t.fDetailsText],
    ['inviters', t.fInviters],
    ['grandparents', t.fGrandparents],
    ['extraFamily', t.fExtraFamily],
    ['date', t.fDate],
    ['day', t.fDay],
    ['time', t.fTime],
    ['lunch', t.fLunch],
    ['venue', t.fVenue],
    ['venueShort', t.fVenueShort],
    ['venueShort2', t.fVenueShort2],
    ['venueQuery', t.fVenueQuery],
  ];

  return (
    <>
      <div className={`edit-overlay ${open ? 'show' : ''}`} onClick={onClose} />
      <aside className={`edit-panel ${open ? 'open' : ''}`}>
        <h3>{t.editTitle}</h3>
        {fields.map(([key, label]) => (
          <div key={key}>
            <label>{label}</label>
            <input value={d[key] || ''} onChange={set(key)} />
          </div>
        ))}
        <label>{t.fTarget}</label>
        <input type="datetime-local" value={d.targetLocal || ''} onChange={set('targetLocal')} />
        <div className="panel-actions">
          <button className="btn primary" onClick={onClose}>{t.saveClose}</button>
          <button className="btn" onClick={() => { localStorage.removeItem('namakarana-data-v9'); location.reload(); }}>{t.reset}</button>
        </div>
      </aside>
    </>
  );
}
