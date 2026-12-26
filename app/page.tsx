'use client';

import { useState } from 'react';
import { ArrowDown, ArrowRight, AudioLines, Camera, Check, Heart, Images, LockKeyhole, Sparkles, WandSparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import MuseumScene from '@/components/MuseumScene';

export default function Home() {
  const [musicOn, setMusicOn] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  return (
    <main>
      <nav className="nav shell">
        <a className="brand" href="#top"><span className="brand-mark"><Heart size={16} fill="currentColor" /></span> LOVORA</a>
        <div className="nav-links"><a href="#experience">Experience</a><a href="#how">How it works</a><a href="#pricing">Pricing</a></div>
        <a className="nav-cta" href="#create">Create yours <ArrowRight size={15}/></a>
      </nav>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={14}/> A LITTLE UNIVERSE MADE FOR TWO</div>
          <h1>Some memories<br/>deserve <em>their own</em><br/><span>universe.</span></h1>
          <p className="hero-sub">Turn your favourite photos, little moments and love notes into a magical 3D museum you can explore together.</p>
          <div className="hero-actions"><a className="button button-primary" href="#create">Create your museum <ArrowRight size={17}/></a><a className="text-link" href="#experience">Explore the experience <ArrowDown size={15}/></a></div>
          <div className="hero-proof"><div className="avatar-stack"><i>♡</i><i>✦</i><i>∞</i></div><span>A thoughtful surprise, made personal.</span></div>
        </div>
        <div className="hero-art">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="planet planet-large"/><div className="planet planet-small"/>
          <div className="hero-glow"/>
          <div className="hero-art-label"><span className="live-dot"/> YOUR STORY, IN 3D</div>
          <div className="hero-art-bottom"><span>01 / THE BEGINNING</span><span>✧</span><span>FOREVER IN ORBIT</span></div>
        </div>
      </section>

      <section className="preview-section" id="experience">
        <div className="section-heading shell"><div><div className="eyebrow"><Sparkles size={14}/> STEP INSIDE</div><h2>A world that feels<br/><em>like your story.</em></h2></div><p>Walk side by side through a galaxy of your favourite moments. Every room holds a memory. Every detail is yours.</p></div>
        <div className="scene-wrap shell">
          <MuseumScene />
          <div className="scene-caption"><span><i className="live-dot"/> INTERACTIVE MUSEUM PREVIEW</span><span>Drag to look around · Use the on-screen controls to move</span></div>
        </div>
        <div className="scene-controls shell"><div className="control-note"><span className="key">W</span><span className="key">A</span><span className="key">S</span><span className="key">D</span><span>Move around</span></div><div className="control-note"><span className="mouse-icon">⌖</span><span>Drag to explore</span></div><button className="sound-toggle" onClick={() => setMusicOn(!musicOn)}><AudioLines size={16}/>{musicOn ? 'Music preview on' : 'Music preview off'}<span className={musicOn ? 'toggle active' : 'toggle'}/></button></div>
        <p className="music-note shell">Music control is a visual preview in this starter. Add a licensed instrumental track before launch.</p>
      </section>

      <section className="rooms shell">
        <div className="eyebrow"><WandSparkles size={14}/> FIVE LITTLE WORLDS</div><h2>Every room has<br/><em>a reason to stay.</em></h2>
        <div className="room-grid">
          <article className="room-card room-wide"><div className="room-art art-entrance"><span className="art-orb"/><span className="art-portal"/></div><div className="room-info"><span>01 — THE ARRIVAL</span><h3>Our galaxy entrance</h3><p>A glowing portal opens into your own little universe.</p></div></article>
          <article className="room-card"><div className="room-art art-memory"><div className="mini-frame">♡</div><div className="mini-frame second">✦</div></div><div className="room-info"><span>02 — THE MEMORIES</span><h3>Moments on display</h3><p>Your photos, framed like the treasures they are.</p></div></article>
          <article className="room-card"><div className="room-art art-heart"><div className="big-heart">♥</div></div><div className="room-info"><span>03 — THE FEELING</span><h3>The love universe</h3><p>A room full of little ways to say “I love you”.</p></div></article>
          <article className="room-card"><div className="room-art art-letter"><div className="envelope">✉</div></div><div className="room-info"><span>04 — THE SECRET</span><h3>A letter for you</h3><p>A message waiting to be opened by one person.</p></div></article>
          <article className="room-card room-wide"><div className="room-art art-forever"><div className="constellation">✧　·　♡　·　✧</div></div><div className="room-info"><span>05 — THE PROMISE</span><h3>Forever in orbit</h3><p>End the journey with the words you want them to remember.</p></div></article>
        </div>
      </section>

      <section className="how-section" id="how"><div className="shell how-inner"><div><div className="eyebrow"><Heart size={14}/> MADE BY YOU</div><h2>From your camera roll<br/>to <em>their favourite place.</em></h2><p className="how-lead">No design skills needed. Just bring the photos and the feeling.</p><a href="#create" className="button button-primary">Make it yours <ArrowRight size={17}/></a></div><div className="steps"><div className="step"><b>01</b><div><h3>Add your story</h3><p>Names, a special date, photos and the message you want to say.</p></div><Camera/></div><div className="step"><b>02</b><div><h3>Make it magical</h3><p>Choose your avatars, arrange memories and preview your museum.</p></div><WandSparkles/></div><div className="step"><b>03</b><div><h3>Send the surprise</h3><p>Publish your private link and share a little universe with them.</p></div><Heart/></div></div></div></section>

      <section className="create-section shell" id="create"><div className="create-card"><div className="create-orbit"/><div className="eyebrow"><Sparkles size={14}/> YOUR UNIVERSE IS WAITING</div><h2>Make a little space<br/>for <em>your kind of forever.</em></h2><p>Start with a few photos. We'll help you turn them into a memory worth revisiting.</p><button className="button button-light" onClick={() => setShowPreview(true)}>Start creating <ArrowRight size={17}/></button><div className="price-line"><LockKeyhole size={13}/> One-time price · ₹50 per published museum</div></div></section>

      {showPreview && <div className="modal-backdrop" role="dialog" aria-modal="true"><motion.div initial={{opacity:0, y:18}} animate={{opacity:1,y:0}} className="starter-modal"><button className="modal-close" onClick={() => setShowPreview(false)}>×</button><div className="eyebrow"><Sparkles size={14}/> CREATOR STUDIO PREVIEW</div><h2>Your story starts here.</h2><p>The next build step is the real creation flow: names, photo uploads, avatar selection and memory captions. This starter currently demonstrates the landing page and interactive 3D museum scene.</p><div className="modal-checks"><span><Check size={15}/> Landing page</span><span><Check size={15}/> 3D museum prototype</span><span><Check size={15}/> Responsive layout</span></div><button className="button button-primary" onClick={() => setShowPreview(false)}>Got it <ArrowRight size={16}/></button></motion.div></div>}

      <footer className="footer shell"><a className="brand" href="#top"><span className="brand-mark"><Heart size={15} fill="currentColor"/></span> LOVORA</a><span>Made of memories, orbiting forever. ✦</span><span>© 2026 LOVORA</span></footer>
    </main>
  );
}
