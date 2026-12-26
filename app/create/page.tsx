'use client';

import { ChangeEvent, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, CalendarDays, Camera, Check, Heart, ImagePlus, Sparkles, Trash2, Upload } from 'lucide-react';

type Photo = { id: string; name: string; url: string };

export default function CreateMuseum() {
  const router = useRouter();
  const [yourName, setYourName] = useState('');
  const [partnerName, setPartnerName] = useState('');
  const [specialDate, setSpecialDate] = useState('');
  const [openingNote, setOpeningNote] = useState('Every little moment with you deserves a place among the stars.');
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [showPreview, setShowPreview] = useState(false);
  const [saved, setSaved] = useState(false);
  const coupleTitle = useMemo(() => yourName.trim() && partnerName.trim() ? `${yourName.trim()} & ${partnerName.trim()}` : 'Your names will appear here', [yourName, partnerName]);


  function handlePhotos(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []).filter((file) => file.type.startsWith('image/')).slice(0, Math.max(0, 8 - photos.length));
    const next = files.map((file) => ({ id: `${file.name}-${file.lastModified}-${Math.random()}`, name: file.name, url: URL.createObjectURL(file) }));
    setPhotos((current) => [...current, ...next]);
    setSaved(false);
    event.target.value = '';
  }
  function removePhoto(id: string) {
    setPhotos((current) => { const item = current.find((photo) => photo.id === id); if (item) URL.revokeObjectURL(item.url); return current.filter((photo) => photo.id !== id); });
    setSaved(false);
  }
  function saveDraft() {
    try { localStorage.setItem('lovora-museum-draft', JSON.stringify({ yourName, partnerName, specialDate, openingNote, photoNames: photos.map((photo) => photo.name) })); } catch { /* storage may be unavailable */ }
    setSaved(true);
  }

  async function enterMuseum() {
    const imageData = await Promise.all(photos.map(async (photo) => {
      const blob = await fetch(photo.url).then((response) => response.blob());
      const bitmap = await createImageBitmap(blob);
      const scale = Math.min(1, 1100 / bitmap.width);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(bitmap.width * scale);
      canvas.height = Math.round(bitmap.height * scale);
      const context = canvas.getContext('2d');
      if (!context) return '';
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();
      return canvas.toDataURL('image/jpeg', 0.68);
    }));
    const museumData = { yourName, partnerName, specialDate, openingNote, photos: imageData.filter(Boolean) };
    try {
      localStorage.setItem('lovora-museum-preview', JSON.stringify(museumData));
      router.push('/museum');
    } catch {
      alert('Your photos are too large for this browser preview. Please remove a few photos or upload smaller images, then try again.');
    }
  }

  return <main className="creator-page">
    <header className="creator-topbar">
      <Link href="/" className="creator-back"><ArrowLeft size={16}/> Back to LOVORA</Link>
      <Link href="/" className="creator-brand"><span className="brand-mark"><Heart size={15} fill="currentColor"/></span> LOVORA <span>CREATOR STUDIO</span></Link>
      <span className="draft-status"><i/> DRAFT</span>
    </header>
    <div className="creator-shell">
      <div className="creator-heading"><div className="eyebrow"><Sparkles size={14}/> YOUR LITTLE UNIVERSE BEGINS HERE</div><h1>Let's make it <em>yours.</em></h1><p>Start with the two people at the heart of this story. Add your names, favourite photos and the words you want them to remember.</p></div>
      <div className="creator-layout">
        <section className="creator-form-card">
          <div className="form-section-title"><span>01</span><div><h2>The two of you</h2><p>These names will welcome your person into the museum.</p></div></div>
          <div className="creator-fields two-fields">
            <label>Your name<input value={yourName} onChange={(e) => {setYourName(e.target.value);setSaved(false);}} placeholder="e.g. Alex" maxLength={35}/></label>
            <label>Their name<input value={partnerName} onChange={(e) => {setPartnerName(e.target.value);setSaved(false);}} placeholder="e.g. Sam" maxLength={35}/></label>
          </div>
          <label className="date-field">Your special date <span className="optional">OPTIONAL</span><div className="input-icon"><CalendarDays size={17}/><input type="date" value={specialDate} onChange={(e) => {setSpecialDate(e.target.value);setSaved(false);}}/></div></label>
          <div className="form-divider"/>
          <div className="form-section-title"><span>02</span><div><h2>Your memories</h2><p>Choose up to 8 photos for your first gallery.</p></div></div>
          <div className="upload-zone"><input id="couple-photos" type="file" accept="image/*" multiple onChange={handlePhotos} disabled={photos.length >= 8}/><label htmlFor="couple-photos"><span className="upload-icon"><ImagePlus size={22}/></span><strong>{photos.length ? 'Add a few more memories' : 'Choose your favourite photos'}</strong><span>JPG, PNG or WEBP · Up to 8 images</span><span className="upload-browse"><Upload size={14}/> Browse photos</span></label></div>
          {photos.length > 0 && <div className="uploaded-grid">{photos.map((photo, index) => <div className="uploaded-photo" key={photo.id}><img src={photo.url} alt={photo.name}/><button type="button" onClick={() => removePhoto(photo.id)} aria-label="Remove photo"><Trash2 size={13}/></button><span>{index + 1}</span></div>)}</div>}
          <div className="form-divider"/>
          <div className="form-section-title"><span>03</span><div><h2>A little note</h2><p>Write the first words they will see when the journey begins.</p></div></div>
          <label className="note-field"><textarea value={openingNote} onChange={(e) => {setOpeningNote(e.target.value);setSaved(false);}} maxLength={240} rows={4}/><span>{openingNote.length}/240</span></label>
          <div className="creator-actions"><button type="button" className="button button-primary" onClick={() => setShowPreview(true)}>Preview our story <ArrowRight size={16}/></button><button type="button" className="save-draft" onClick={saveDraft}>Save draft</button></div>
          {saved && <p className="saved-message"><Check size={15}/> Draft saved in this browser.</p>}
          <p className="privacy-hint"><Heart size={13}/> Photos are only previewed in this browser for now. Private online storage and publishing are coming in the next build.</p>
        </section>
        <aside className="creator-preview-card">
          <div className="preview-topline"><span><i/> LIVE PREVIEW</span><span>01 / 05</span></div>
          <div className="preview-art"><div className="preview-ring ring-a"/><div className="preview-ring ring-b"/><div className="preview-star">✦</div><div className="preview-heart"><Heart size={37} fill="currentColor"/></div><div className="preview-orbit-dot"/></div>
          <div className="preview-copy"><span className="eyebrow">A UNIVERSE MADE FOR TWO</span><h2>{coupleTitle}</h2><p>{openingNote || 'Your opening message will appear here.'}</p>{specialDate && <span className="preview-date"><CalendarDays size={13}/> {new Date(`${specialDate}T00:00:00`).toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'})}</span>}</div>
          {photos.length > 0 && <div className="preview-photo-strip">{photos.slice(0,4).map((photo,index)=><div key={photo.id}><img src={photo.url} alt={`Memory ${index+1}`}/></div>)}</div>}
          <div className="preview-footer"><span><Camera size={13}/> {photos.length} {photos.length === 1 ? 'memory added' : 'memories added'}</span><span>MADE WITH LOVE ✦</span></div>
        </aside>
      </div>
    </div>
    {showPreview && <div className="modal-backdrop" role="dialog" aria-modal="true"><div className="story-modal"><button className="modal-close" onClick={()=>setShowPreview(false)} aria-label="Close">×</button><div className="eyebrow"><Sparkles size={14}/> YOUR FIRST PREVIEW</div><h2>{coupleTitle}</h2><p>{openingNote}</p>{photos.length > 0 && <div className="story-modal-photos">{photos.map((photo)=><img key={photo.id} src={photo.url} alt={photo.name}/>)}</div>}<div className="modal-next-note"><Check size={16}/> Your first details are ready. Step inside your magical galaxy museum.</div><div className="story-modal-actions"><button className="button button-primary" onClick={enterMuseum}>Enter our museum <ArrowRight size={16}/></button><button className="save-draft" onClick={()=>setShowPreview(false)}>Back to editing</button></div></div></div>}
  </main>;
}
