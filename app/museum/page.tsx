'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Heart, Mail, Music2, Sparkles, X } from 'lucide-react';
import LoveMuseumWorld from '@/components/LoveMuseumWorld';

type MuseumData = { yourName: string; partnerName: string; specialDate: string; openingNote: string; photos: string[] };
const rooms = [
  { name: 'The Beginning', eyebrow: '01 · THE ARRIVAL', description: 'Every beautiful story starts somewhere. This is the place where your universe begins.' },
  { name: 'Our Memories', eyebrow: '02 · MOMENTS ON DISPLAY', description: 'Little moments, favourite days and memories worth keeping close.' },
  { name: 'Love Universe', eyebrow: '03 · THE FEELING', description: 'A whole universe could never contain all the ways you mean to each other.' },
  { name: 'Secret Letter', eyebrow: '04 · JUST FOR YOU', description: 'A little note, saved here for the person who means the world.' },
  { name: 'Forever in Orbit', eyebrow: '05 · THE PROMISE', description: 'No matter where life takes you, may you always find your way back to each other.' },
];

export default function MuseumPage() {
  const [data, setData] = useState<MuseumData | null>(null);
  const [room, setRoom] = useState(0);
  const [showLetter, setShowLetter] = useState(false);

  useEffect(() => {
    try { const raw = localStorage.getItem('lovora-museum-preview'); if (raw) setData(JSON.parse(raw)); } catch { /* ignore invalid local preview */ }
  }, []);

  const title = data?.yourName && data?.partnerName ? `${data.yourName} & ${data.partnerName}` : 'Your little universe';
  const goRoom = (index: number) => { setRoom(index); if (index === 3) setShowLetter(true); };

  if (!data) return <main className="museum-page"><div className="museum-empty"><Sparkles size={24}/><h1>Your universe is waiting.</h1><p>Create a story first, then enter your museum.</p><Link href="/create" className="button button-primary">Back to creator <ArrowRight size={16}/></Link></div></main>;

  return <main className="museum-page">
    <header className="museum-topbar"><Link href="/create" className="museum-back"><ArrowLeft size={15}/> Edit story</Link><div className="museum-wordmark"><Heart size={15} fill="currentColor"/> LOVORA <span>YOUR PRIVATE PREVIEW</span></div><span className="museum-sound museum-sound-disabled"><Music2 size={15}/> Instrumental music coming soon</span></header>
    <div className="museum-stage"><LoveMuseumWorld activeRoom={room}/>
      <div className="museum-overlay-top"><div className="museum-chip"><i/> MAGICAL GALAXY MUSEUM</div><div className="museum-couple-title">{title}</div></div>
      <div className="museum-room-panel"><span>{rooms[room].eyebrow}</span><h1>{rooms[room].name}</h1><p>{rooms[room].description}</p>
        {room === 1 && data.photos.length > 0 && <div className="museum-memory-strip">{data.photos.slice(0, 5).map((src, i) => <button key={i} onClick={() => setShowLetter(false)} aria-label={`Memory ${i + 1}`}><img src={src} alt={`Memory ${i + 1}`}/></button>)}</div>}
        {room === 2 && <div className="love-words"><span>I love you</span><span>Te amo</span><span>Je t’aime</span><span>ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ</span></div>}
        {room === 3 && <button className="museum-letter-button" onClick={() => setShowLetter(true)}><Mail size={15}/> Open your letter</button>}
      </div>
      <div className="museum-room-nav">{rooms.map((r, i) => <button key={r.name} onClick={() => goRoom(i)} className={room === i ? 'active' : ''}><span>0{i + 1}</span>{r.name}</button>)}</div>
      <div className="museum-controls"><span><b>W A S D</b> or arrow keys to walk</span><span>Choose a room below to travel</span></div>
    </div>
    {showLetter && <div className="letter-backdrop" role="dialog" aria-modal="true"><article className="letter-card"><button className="letter-close" onClick={() => setShowLetter(false)} aria-label="Close letter"><X size={18}/></button><div className="eyebrow"><Heart size={13}/> A LITTLE NOTE FOR YOU</div><h2>To my favourite person,</h2><p>{data.openingNote}</p><div className="letter-signoff">Always yours, {data.yourName || 'with love'} <Heart size={14} fill="currentColor"/></div></article></div>}
    <div className="museum-disclaimer">Preview experience · Your photos stay in this browser · Publishing and payments are not enabled yet</div>
  </main>;
}
