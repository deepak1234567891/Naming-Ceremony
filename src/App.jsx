import React, { useEffect, useRef, useState, useCallback } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import Navbar from './components/Navbar';
import WelcomeSection from './components/WelcomeSection';
import InvitationCard from './components/InvitationCard';
import EventDetails from './components/EventDetails';
import Venue from './components/Venue';
import FamilyDetails from './components/FamilyDetails';
import Footer from './components/Footer';
import EditPanel from './components/EditPanel';
import PhotoGallery from './components/PhotoGallery';

const STORAGE_KEY = 'namakarana-data-v9';
const PHOTO_KEY = 'namakarana-photo';
const GALLERY_KEY = 'namakarana-gallery';

const DEFAULT_GALLERY = [
  'photos/photo1.jpg',
  'photos/photo2.jpg',
  'photos/photo3.jpg',
  'photos/photo4.jpg',
  'photos/photo5.jpg',
  'photos/photo6.jpg',
];
const DEFAULT_BABY_PHOTO = 'photos/photo1.jpg';

const DEFAULT_DETAILS = {
  prasana: 'ಶ್ರೀ Nisimeshwara Prasana',
  sastra: 'ನಾಮಕರಣ',
  namah: 'ಶ್ರೀ Nisimeshwara ನಮಃ',
  inviteText:
    "Our beloved baby's Namakarana Mahotsava — cordially invite you and your family to attend and bless the baby.",
  detailsText:
    'Our little bundle of joy is ready to receive a beautiful name. Join us as we celebrate this precious milestone and shower our baby with your love and blessings.',
  inviters: 'ಅಂಕಿತ ಮತ್ತು ದೀಪಕ್ ಕುಟುಂಬದವರು.',
  grandparents: '',
  extraFamily: '',
  date: '25-12-2026, ಶುಕ್ರವಾರ',
  day: '',
  time: 'ಮಧ್ಯಾಹ್ನ 12:00 ಗಂಟೆಗೆ',
  lunch: 'ಮಧ್ಯಾಹ್ನ 1:00 ಗಂಟೆಗೆ.',
  venue:
    'Innovative ಹಾಲ್, ಬಿಗ್ ಬಾಸ್ ಹೋಟೆಲ್ ಹಿಂಭಾಗ, SJMIT Circles, ಚಿತ್ರದುರ್ಗ – 577502.',
  venueShort: 'Innovative ಹಾಲ್',
  venueShort2: 'ಚಿತ್ರದುರ್ಗ – 577502',
  venueQuery: 'Innovative Hall, near Big Boss Hotel, SJMIT Circle, Chitradurga 577502',
  targetLocal: '2026-12-25T12:00',
};

const I18N = {
  en: {
    brandSub: 'Naming Ceremony',
    openInvitation: 'Open Invitation',
    scrollHint: 'Scroll down',
    edit: 'Edit',
    png: 'PNG',
    pdf: 'PDF',
    print: 'Print',
    share: 'WhatsApp',
    musicPlay: 'Music',
    musicPause: 'Pause',
    date: 'Date',
    time: 'Time',
    lunch: 'Lunch',
    venue: 'Venue',
    eventTitle: 'Ceremony Details',
    venueTitle: 'Venue',
    directions: 'Get Directions',
    scanForDirections: 'Scan for Directions',
    qrHint: 'Point your phone camera at the QR code to open Google Maps',
    familyTitle: 'With Love From',
    familyMessage:
      'ಶ್ರೀಮತಿ Parvatamma M ಮತ್ತು ಶ್ರೀ Vishwanath H N, Chitradurga · ಶ್ರೀಮತಿ Sidhananjamma ಮತ್ತು ಶ್ರೀ Kumar, Nandhanahosuru, Holalkere Taluku, Chitradurga District',
    blessing1: 'May the newborn be blessed with health, wealth and happiness.',
    blessing2: 'Shubhamastu Sarvajanin.',
    thanks: 'Thank you for being a part of our celebration!',
    madeWith: 'Made with love · Namakarana 2026',
    days: 'Days',
    hours: 'Hours',
    mins: 'Mins',
    secs: 'Secs',
    addPhoto: 'Tap to add baby photo',
    changePhoto: 'Change photo',
    uploadPhoto: 'Upload photo',
    editTitle: 'Edit Invitation Details',
    saveClose: 'Save & Close',
    reset: 'Reset to default',
    fPrasana: 'Header (Prasana)',
    fSastra: 'Title',
    fInvite: 'Invitation message (card)',
    fDetailsText: 'Details message',
    fInviters: 'Inviters',
    fGrandparents: 'Grandparents / family line',
    fExtraFamily: 'Extra family line',
    fDate: 'Date',
    fDay: 'Day name',
    fTime: 'Time',
    fLunch: 'Lunch',
    fVenue: 'Venue (full)',
    fVenueShort: 'Venue (short)',
    fVenueShort2: 'Venue line 2',
    fVenueQuery: 'Maps search query',
    fTarget: 'Countdown target',
    galleryTitle: 'Photo Gallery',
    fNamah: 'Namaha heading',
  },
  kn: {
    brandSub: 'ನಾಮಕರಣ',
    openInvitation: 'Open Invitation',
    scrollHint: 'Scroll down',
    edit: 'ಸಂಪಾದಿಸಿ',
    png: 'PNG',
    pdf: 'PDF',
    print: 'Print',
    share: 'WhatsApp',
    musicPlay: 'ಸಂಗೀತ',
    musicPause: 'Pause',
    date: 'ದಿನಾಂಕ',
    time: 'ಸಮಯ',
    lunch: 'ಭೋಜನ',
    venue: 'ಸ್ಥಳ',
    eventTitle: 'Ceremony Details',
    venueTitle: 'Venue',
    directions: 'Get Directions',
    scanForDirections: 'Scan for Directions',
    qrHint: 'Point your phone camera at the QR code to open Google Maps',
    familyTitle: 'With Love From',
    familyMessage:
      'ಶ್ರೀಮತಿ Parvatamma M ಮತ್ತು ಶ್ರೀ Vishwanath H N, Chitradurga · ಶ್ರೀಮತಿ Sidhananjamma ಮತ್ತು ಶ್ರೀ Kumar, Nandhanahosuru, Holalkere Taluku, Chitradurga District',
    blessing1: 'May the newborn be blessed with health, wealth and happiness.',
    blessing2: 'Shubhamastu Sarvajanin.',
    thanks: 'Thank you for being a part of our celebration!',
    madeWith: 'Made with love · Namakarana 2026',
    days: 'ದಿನಗಳು',
    hours: 'ಗಂಟೆಗಳು',
    mins: 'ನಿಮಿಷಗಳು',
    secs: 'Secs',
    addPhoto: 'Tap to add baby photo',
    changePhoto: 'Change photo',
    uploadPhoto: 'Upload photo',
    editTitle: 'Edit Invitation Details',
    saveClose: 'Save & Close',
    reset: 'Reset to default',
    fPrasana: 'Header (Prasana)',
    fSastra: 'Title',
    fInvite: 'Invitation message (card)',
    fDetailsText: 'Details message',
    fInviters: 'Inviters',
    fGrandparents: 'Grandparents / family line',
    fExtraFamily: 'Extra family line',
    fDate: 'Date',
    fDay: 'Day name',
    fTime: 'Time',
    fLunch: 'Lunch',
    fVenue: 'Venue (full)',
    fVenueShort: 'Venue (short)',
    fVenueShort2: 'Venue line 2',
    fVenueQuery: 'Maps search query',
    fTarget: 'Countdown target',
    galleryTitle: 'Photo Gallery',
    fNamah: 'Namaha heading',
  },
};

function Petals() {
  const petals = ['🌸', '🌼', '🌺', '🌻', '🌷'];
  return (
    <div className="petals-layer">
      {Array.from({ length: 14 }).map((_, i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: `${(i * 71) % 100}%`,
            animationDuration: `${9 + (i % 5) * 2.5}s`,
            animationDelay: `${(i % 7) * 1.3}s`,
            fontSize: `${14 + (i % 3) * 6}px`,
          }}
        >
          {petals[i % petals.length]}
        </span>
      ))}
    </div>
  );
}

function NamahBand({ text }) {
  return (
    <div className="namah-band">
      <div className="big">{text}</div>
      <div className="small">॥ Shri Nisimeshwara Namaha ॥</div>
    </div>
  );
}

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState('kn');
  const [d, setD] = useState(() => ({ ...DEFAULT_DETAILS, ...loadJSON(STORAGE_KEY, {}) }));
  const [photo, setPhoto] = useState(() => localStorage.getItem(PHOTO_KEY) || DEFAULT_BABY_PHOTO);
  const [gallery, setGallery] = useState(() => {
    const g = loadJSON(GALLERY_KEY, []);
    return Array.isArray(g) && g.length ? g : DEFAULT_GALLERY;
  });
  const [editOpen, setEditOpen] = useState(false);
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const cardRef = useRef(null);
  const audioRef = useRef(null);

  const t = I18N[lang];

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(d));
  }, [d]);
  useEffect(() => {
    localStorage.setItem(PHOTO_KEY, photo);
  }, [photo]);
  useEffect(() => {
    localStorage.setItem(GALLERY_KEY, JSON.stringify(gallery));
  }, [gallery]);

  // fade-in observer
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.12 }
    );
    document.querySelectorAll('.fade-in').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [opened]);

  const parseTarget = (v) => {
    if (!v) return NaN;
    const d = new Date(v.length === 16 ? `${v}:00` : v);
    return d.getTime();
  };
  const targetISO = Number.isFinite(parseTarget(d.targetLocal))
    ? new Date(parseTarget(d.targetLocal)).toISOString()
    : '2026-12-25T06:30:00.000Z';

  const downloadPNG = useCallback(async () => {
    if (!cardRef.current) return;
    const canvas = await html2canvas(cardRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#f9efdc',
      logging: false,
    });
    const a = document.createElement('a');
    a.download = 'namakarana-invitation.png';
    a.href = canvas.toDataURL('image/png');
    a.click();
  }, []);

  const downloadPDF = useCallback(async () => {
    if (!cardRef.current) return;
    const canvas = await html2canvas(cardRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#f9efdc',
      logging: false,
    });
    const img = canvas.toDataURL('image/png');
    const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    const pw = pdf.internal.pageSize.getWidth();
    const ph = pdf.internal.pageSize.getHeight();
    const ratio = Math.min(pw / canvas.width, ph / canvas.height);
    const w = canvas.width * ratio;
    const h = canvas.height * ratio;
    pdf.addImage(img, 'PNG', (pw - w) / 2, (ph - h) / 2, w, h);
    pdf.save('namakarana-invitation.pdf');
  }, []);

  const shareWhatsApp = useCallback(() => {
    const text = encodeURIComponent(
      `${d.prasana}\n${d.sastra}\n\n${d.inviteText}\n\n${d.date} · ${d.time}\n${d.venue}\n\n${d.inviters} ${d.grandparents}\n\n— ${window.location.href}`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  }, [d]);

  const toggleMusic = useCallback(() => {
    if (musicOn) {
      audioRef.current && audioRef.current.stop();
      setMusicOn(false);
      return;
    }
    // Gentle generated melody (no audio file needed)
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    const master = ctx.createGain();
    master.gain.value = 0.06;
    master.connect(ctx.destination);
    const notes = [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 392.0];
    let step = 0;
    const timer = setInterval(() => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = notes[step % notes.length];
      g.gain.setValueAtTime(0.0001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.5, ctx.currentTime + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.5);
      osc.connect(g).connect(master);
      osc.start();
      osc.stop(ctx.currentTime + 0.55);
      step++;
    }, 480);
    audioRef.current = { stop: () => { clearInterval(timer); ctx.close(); } };
    setMusicOn(true);
  }, [musicOn]);

  const openInvitation = () => {
    setOpened(true);
    document.getElementById('namah')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      <Petals />
      <Navbar
        lang={lang}
        setLang={setLang}
        onEdit={() => setEditOpen(true)}
        onDownloadPng={downloadPNG}
        onDownloadPdf={downloadPDF}
        onPrint={() => window.print()}
        onShare={shareWhatsApp}
        musicOn={musicOn}
        toggleMusic={toggleMusic}
        t={t}
      />
      {!opened && <WelcomeSection t={t} onOpen={openInvitation} />}
      {opened && (
        <main>
          <NamahBand text={d.namah} />
          <InvitationCard d={d} photo={photo} onPhotoChange={setPhoto} cardRef={cardRef} t={t} />
          <EventDetails d={d} t={t} targetISO={targetISO} />
          <Venue d={d} t={t} />
          <FamilyDetails d={d} t={t} />
          <PhotoGallery photos={gallery} onChange={setGallery} t={t} />
          <Footer t={t} />
        </main>
      )}
      <EditPanel open={editOpen} onClose={() => setEditOpen(false)} d={d} setD={setD} t={t} />
    </div>
  );
}
