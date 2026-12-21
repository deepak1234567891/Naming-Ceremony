#casters-confidence baby's Naming Ceremony — Digital Invitation

A premium traditional Karnataka-style Baby Naming Ceremony (Namakarana) invitation website built with React + Vite + pure CSS3.

## Features

- Welcome screen with opening animation
- Traditional invitation card: antique cream background, double golden border, mango-leaf toran, marigold flowers, hanging bells, floral corner SVGs, royal golden cradle photo frame
- Editable invitation content (Kannada/English toggle) — saved to `localStorage`
- Baby photo upload (stored locally)
- Live countdown to the ceremony date
- Google Maps embed + directions link
- Download invitation as **PNG** or **PDF** (html2canvas + jsPDF)
- **Print** support and **WhatsApp** share
- Background music toggle (generated tone, no audio file needed)
- Floating petals, bell/leaf/marigold animations, fade-ins, smooth scroll
- Responsive: mobile cards stack vertically; respects `prefers-reduced-motion`

## Install & Run

```bash
npm install
npm run dev      # dev server → http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build
```

No backend required. All data stays in the browser (localStorage).

## Editing content

Click **ಸಂಪಾದಿಸಿ / Edit** in the navbar to change names, date, time, venue, and message text. Use **Reset to default** to restore originals.

> Note: Kannada text should be proof-read after editing — verify spellings before sharing the exported PNG/PDF.

## Structure

```
src/
  App.jsx               state, i18n, downloads, share, music
  index.jsx             entry
  components/           Navbar, WelcomeSection, InvitationCard,
                        BabyCradle, EventDetails, Countdown,
                        Venue, FamilyDetails, Footer, EditPanel
  styles/               App.css, Invitation.css,
                        Animations.css, Responsive.css
```
