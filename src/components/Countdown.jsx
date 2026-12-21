import React, { useEffect, useState } from 'react';

function pad(n) {
  return String(Math.max(0, n)).padStart(2, '0');
}

export default function Countdown({ targetISO, t }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const target = new Date(targetISO).getTime();
  const diff = Number.isFinite(target) ? Math.max(0, target - now) : 0;

  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);

  const boxes = [
    [days, t.days],
    [hours, t.hours],
    [mins, t.mins],
    [secs, t.secs],
  ];

  return (
    <div
      className="countdown-row"
      style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}
    >
      {boxes.map(([v, l]) => (
        <div className="count-box" key={l}>
          <div className="num">{pad(v)}</div>
          <div className="lbl">{l}</div>
        </div>
      ))}
    </div>
  );
}
