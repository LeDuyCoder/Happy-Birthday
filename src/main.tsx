import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '@fontsource-variable/fredoka';
import '@fontsource-variable/nunito-sans';
import '@fontsource/kalam';
import '@fontsource-variable/playfair-display';
import '@fontsource-variable/playfair-display/wght-italic.css';
import './style.css';
import './scenes/letter/letter.css';
import './scenes/gift/gift.css';
import { birthday } from './config/birthday';
import { Snowfall } from './components/Snowfall';
import { StoryScenes } from './scenes/StoryScenes';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const root = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const morphRef = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState(0);
  const [letterOpen, setLetterOpen] = useState(false);
  const [blown, setBlown] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.loop = true;
    audio.volume = .55;
    const events: Array<{ type: string; target: EventTarget; options?: AddEventListenerOptions }> = [
      { type: 'pointerdown', target: document, options: { capture: true, passive: true } },
      { type: 'touchstart', target: document, options: { capture: true, passive: true } },
      { type: 'keydown', target: document, options: { capture: true } },
      { type: 'wheel', target: document, options: { capture: true, passive: true } },
    ];
    let started = false;
    let pending = false;
    const unlock = () => {
      if (started || pending) return;
      pending = true;
      // Call play synchronously in the trusted input event. Mobile Safari can
      // reject playback when it is deferred to a later scroll event.
      void audio.play().then(() => {
        started = true;
      }).catch(() => {
        pending = false;
      });
    };
    const removeUnlockListeners = () => events.forEach(({ type, target, options }) => target.removeEventListener(type, unlock, options));
    const onPlaying = () => {
      started = true;
      removeUnlockListeners();
    };
    void audio.play().catch(() => {});
    events.forEach(({ type, target, options }) => target.addEventListener(type, unlock, options));
    audio.addEventListener('playing', onPlaying);
    const retry = () => { if (audio.paused) void audio.play().catch(() => {}); };
    window.addEventListener('focus', retry);
    document.addEventListener('visibilitychange', retry);
    return () => {
      removeUnlockListeners();
      window.removeEventListener('focus', retry);
      document.removeEventListener('visibilitychange', retry);
      audio.removeEventListener('playing', onPlaying);
      audio.pause();
    };
  }, []);

  useEffect(() => {
    if (!blown) return;
    const giftScene = document.querySelector<HTMLElement>('#scene-4');
    if (!giftScene) return;
    const giftTrigger = ScrollTrigger.create({
      trigger: giftScene,
      start: 'top 52%',
      end: 'bottom 48%',
      onEnter: () => setScene(3),
      onEnterBack: () => setScene(3),
    });
    ScrollTrigger.refresh();
    return () => giftTrigger.kill();
  }, [blown]);

  useEffect(() => {
    const sections = gsap.utils.toArray<HTMLElement>('.scene');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      let intro: gsap.core.Timeline | null = null;
      if (!reducedMotion) {
        const hero = sections[0];
        const clouds = hero?.querySelector('.cloud-layer');
        const eyebrow = hero?.querySelector('.hero-copy .eyebrow');
        const title = hero?.querySelector('.hero-title-main');
        const recipient = hero?.querySelector('.hero-title-recipient');
        const message = hero?.querySelector('.hero-lede');
        const character = hero?.querySelector('.hero-character');
        const cue = hero?.querySelector('.scroll-cue');
        intro = gsap.timeline({ defaults: { ease: 'power3.out' } });

        if (clouds) intro.fromTo(clouds, { autoAlpha: 0, scale: 1.025 }, { autoAlpha: .78, scale: 1, duration: .9 }, 0);
        if (eyebrow) intro.fromTo(eyebrow, { autoAlpha: 0, y: 14, filter: 'blur(5px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: .52 }, .12);
        if (title) intro.fromTo(title, { autoAlpha: 0, y: 30, filter: 'blur(7px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: .72 }, .2);
        if (recipient) intro.fromTo(recipient, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: .62, ease: 'back.out(1.25)' }, .42);
        if (message) intro.fromTo(message, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: .55 }, .68);
        if (character) intro.fromTo(character, { autoAlpha: 0, y: 48, scale: .94, rotation: 1.5 }, { autoAlpha: 1, y: 0, scale: 1, rotation: 0, duration: .9, ease: 'back.out(1.15)' }, .24);
        if (cue) intro.fromTo(cue, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .46 }, 1.02);
      }

      sections.forEach((section, index) => {
        if (section.hidden) return;
        ScrollTrigger.create({ trigger: section, start: 'top 52%', end: 'bottom 48%', onEnter: () => setScene(index), onEnterBack: () => setScene(index) });
        if (reducedMotion) {
          if (index === 1) gsap.set(section.querySelector('.story-envelope'), { autoAlpha: 1, clearProps: 'transform' });
          if (index === 2) gsap.set(section.querySelectorAll('.cake-morph, .cake-character, .cake-sparkles'), { autoAlpha: 1 });
          return;
        }
        const cloud = section.querySelector('.cloud-layer');
        if (cloud) gsap.fromTo(cloud, { x: index % 2 ? 36 : -36 }, { x: 0, ease: 'none', scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: .8 } });
        if (index === 1) {
          const envelope = section.querySelector<HTMLElement>('.story-envelope');
          const pocket = section.querySelector<HTMLElement>('.letter-character');
          if (envelope && pocket) {
            const reveal = gsap.timeline({ paused: true });
            const play = () => {
              if (reveal.progress() === 1) return;
              const from = envelope.getBoundingClientRect();
              const source = pocket.getBoundingClientRect();
              reveal.clear();
              reveal.fromTo(envelope, { x: source.left + source.width * .53 - (from.left + from.width / 2), y: source.top + source.height * .65 - (from.top + from.height / 2), scale: .18, rotation: -10, autoAlpha: 0 }, { x: 0, y: 0, scale: 1, rotation: 0, autoAlpha: 1, duration: .95, ease: 'power3.out', immediateRender: false }, 0);
              reveal.fromTo(pocket, { rotation: -3, scale: .96, y: 7 }, { rotation: 0, scale: 1, y: 0, duration: .95, ease: 'power2.out', immediateRender: false }, 0);
              reveal.play();
            };
            const reset = () => {
              reveal.pause(0);
              gsap.set(envelope, { x: 0, y: 0, scale: 1, rotation: 0, autoAlpha: 0 });
              gsap.set(pocket, { clearProps: 'transform' });
            };
            ScrollTrigger.create({
              trigger: section, start: 'top 14%', end: 'bottom top',
              onEnter: play, onEnterBack: play,
              onRefresh: self => { if (self.progress > 0 && reveal.progress() === 0) play(); },
            });
            ScrollTrigger.create({
              trigger: section, start: 'top 75%',
              onLeaveBack: self => { if (self.direction === -1) reset(); },
            });
          }
        }
        if (index === 2) {
          const morphWrap = section.querySelector<HTMLElement>('.cake-morph');
          const seed = section.querySelector<HTMLElement>('.cake-seed');
          const char = section.querySelector<HTMLElement>('.cake-character');
          const charSeed = section.querySelector<HTMLElement>('.char-seed');
          const sparkles = section.querySelector<HTMLElement>('.cake-sparkles');
          const wraps = section.querySelectorAll<HTMLElement>('.candle-wrap');
          if (morphWrap && seed && char && charSeed && sparkles && wraps.length) {
            gsap.set([morphWrap, char, sparkles, seed, charSeed], { autoAlpha: 0 });
            gsap.set(wraps, { scaleY: 0, autoAlpha: 0, transformOrigin: '50% 100%' });
            const entrance = gsap.timeline({ paused: true });
            entrance.fromTo(seed, { autoAlpha: 0, scale: .2 }, { autoAlpha: 1, scale: 1, duration: .34, ease: 'power2.out', immediateRender: false }, 0)
              .to(seed, { autoAlpha: 0, scale: 1.7, duration: .5, ease: 'power2.in' }, .32)
              .fromTo(morphWrap, { autoAlpha: 0, scale: .22, y: 26, filter: 'blur(10px)', transformOrigin: '50% 80%' }, { autoAlpha: 1, scale: 1, y: 0, filter: 'blur(0px)', duration: .95, ease: 'back.out(1.25)', immediateRender: false }, .3)
              .fromTo(charSeed, { autoAlpha: 0, scale: .3 }, { autoAlpha: 1, scale: 1, duration: .3, ease: 'power2.out', immediateRender: false }, .5)
              .to(charSeed, { autoAlpha: 0, scale: 1.8, duration: .45, ease: 'power2.in' }, .82)
              .fromTo(char, { autoAlpha: 0, scale: .3, rotation: -9, filter: 'blur(8px)', transformOrigin: '50% 92%' }, { autoAlpha: 1, scale: 1, rotation: 0, filter: 'blur(0px)', duration: .9, ease: 'back.out(1.5)', immediateRender: false }, .55)
              .fromTo(wraps, { scaleY: 0, autoAlpha: 0 }, { scaleY: 1, autoAlpha: 1, duration: .5, stagger: .13, ease: 'back.out(2.2)', immediateRender: false }, .85)
              .fromTo(sparkles, { autoAlpha: 0 }, { autoAlpha: 1, duration: .7, ease: 'power1.out', immediateRender: false }, 1.15);
            ScrollTrigger.create({
              trigger: section, start: 'top 62%', end: 'bottom top',
              onEnter: () => entrance.play(),
              onRefresh: self => { if (self.progress > 0 && entrance.progress() === 0) entrance.play(); },
            });
            ScrollTrigger.create({
              trigger: section, start: 'top 75%',
              onLeaveBack: self => { if (self.direction === -1) entrance.reverse(); },
            });
          }
        }
        if (index === 3) {
          const giftHero = section.querySelector<HTMLElement>('.gift-hero');
          const giftPresent = section.querySelector<HTMLElement>('.gift-present');
          const giftReveal = section.querySelector<HTMLElement>('.gift-reveal');
          const giftFooter = section.querySelector<HTMLElement>('.gift-footer');
          const pieces = [giftHero, giftPresent, giftReveal, giftFooter].filter((piece): piece is HTMLElement => Boolean(piece));
          if (pieces.length) {
            gsap.set(pieces, { autoAlpha: 0, y: 24 });
            const entrance = gsap.timeline({ paused: true });
            if (giftHero) entrance.fromTo(giftHero, { autoAlpha: 0, y: 22, filter: 'blur(5px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: .62, ease: 'power3.out', immediateRender: false }, 0);
            if (giftPresent) entrance.fromTo(giftPresent, { autoAlpha: 0, y: 36, scale: .94 }, { autoAlpha: 1, y: 0, scale: 1, duration: .72, ease: 'back.out(1.12)', immediateRender: false }, .14);
            if (giftReveal) entrance.fromTo(giftReveal, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: .56, ease: 'power2.out', immediateRender: false }, .34);
            if (giftFooter) entrance.fromTo(giftFooter, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .46, ease: 'power2.out', immediateRender: false }, .52);
            ScrollTrigger.create({
              trigger: section,
              start: 'top 72%',
              onEnter: () => entrance.play(0),
              onEnterBack: () => entrance.play(0),
              onLeaveBack: () => entrance.pause(0),
              onRefresh: self => { if (self.isActive && entrance.progress() === 0) entrance.play(0); },
            });
          }
        }
      });

      const letterScene = sections[1];
      if (letterScene) {
        let openedByScroll = false;
        ScrollTrigger.create({
          trigger: letterScene,
          start: 'top top',
          end: 'bottom top',
          onUpdate: self => {
            if (!openedByScroll && self.direction === 1 && self.progress > .04) {
              openedByScroll = true;
              setLetterOpen(true);
            }
          },
        });
      }

      if (!reducedMotion) {
        gsap.to('.hero-cloud', { x: 18, duration: 5, repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: .7 });
      }

      const morphLayer = morphRef.current;
      const heroChar = sections[0]?.querySelector<HTMLElement>('.hero-character');
      const letterChar = sections[1]?.querySelector<HTMLElement>('.letter-character');
      const heroDora = sections[0]?.querySelector<HTMLElement>('.hero-character .doraemon');
      const letterDora = sections[1]?.querySelector<HTMLElement>('.letter-character .doraemon');
      const morphBox = morphLayer?.querySelector<HTMLElement>('.morph-box');
      const morphWave = morphLayer?.querySelector<HTMLElement>('.morph-wave');
      const morphLetter = morphLayer?.querySelector<HTMLElement>('.morph-letter');
      const morphAura = morphLayer?.querySelector<HTMLElement>('.morph-aura');
      if (!reducedMotion && morphLayer && heroChar && letterChar && heroDora && letterDora && morphBox && morphWave && morphLetter && morphAura) {
        const docBox = (el: HTMLElement) => {
          let x = 0, y = 0, node: HTMLElement | null = el;
          while (node) { x += node.offsetLeft; y += node.offsetTop; node = node.offsetParent as HTMLElement | null; }
          return { x, y, w: el.offsetWidth, h: el.offsetHeight };
        };
        const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
        const ss = (a: number, b: number, v: number) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
        let A = docBox(heroDora), B = docBox(letterDora);
        const measure = () => { A = docBox(heroDora); B = docBox(letterDora); };
        let target = 0, cur = 0, vel = 0, lastY = window.scrollY, activeLeg = 0;
        if (document.fonts?.ready) void document.fonts.ready.then(() => ScrollTrigger.refresh());
        const trigger = ScrollTrigger.create({
          trigger: sections[1], start: 'top bottom', end: 'top top',
          onUpdate: self => { target = self.progress; },
          onRefresh: self => { target = self.progress; measure(); },
        });
        const wrappers = [heroChar, letterChar];
        const tick = () => {
          const sy = window.scrollY;
          vel = lerp(vel, Math.abs(sy - lastY), .25);
          lastY = sy;
          cur += (target - cur) * .18;
          if (Math.abs(target - cur) < .0004) cur = target;
          if (target >= 1 && cur > .6) cur = 1;
          if (target <= 0 && cur < .4) cur = 0;
          const leg = target > 0 && target < 1 && cur > .06 && cur < .9 ? 1 : 0;
          if (!leg) {
            if (activeLeg) {
              activeLeg = 0;
              morphLayer.style.visibility = 'hidden';
              wrappers.forEach(w => gsap.set(w, { clearProps: 'opacity,visibility' }));
            }
            return;
          }
          if (activeLeg !== leg) {
            activeLeg = leg;
            morphLayer.style.visibility = 'visible';
            wrappers.forEach(w => gsap.set(w, { clearProps: 'opacity,visibility' }));
            if (leg === 1 && intro && intro.progress() < 1) intro.progress(1);
          }
          const p = cur;
          const from = A, to = B;
          const S = { x: from.x, y: from.y - sy, w: from.w, h: from.h };
          const T = { x: to.x, y: to.y - sy, w: to.w, h: to.h };
          const wrapA = heroChar, wrapB = letterChar;
          const poseFrom = morphWave, poseTo = morphLetter;
          gsap.set(wrapA, { autoAlpha: 0 });
          gsap.set(wrapB, { autoAlpha: 0 });
          const t = ss(.12, .88, p);
          const mid = Math.sin(Math.PI * ss(.1, .9, p));
          const dip = 1 - .16 * Math.sin(Math.PI * ss(.15, .85, p));
          const blur = (2 + 4.5 * Math.min(1, vel / 14)) * mid;
          const rot = 5 * mid * (S.x < T.x ? 1 : -1);
          morphBox.style.width = `${lerp(S.w, T.w, t) * dip}px`;
          morphBox.style.height = `${lerp(S.h, T.h, t) * dip}px`;
          morphBox.style.transform = `translate3d(${lerp(S.x, T.x, t)}px,${lerp(S.y, T.y, t)}px,0) rotate(${rot}deg)`;
          morphBox.style.filter = blur > .15 ? `blur(${blur.toFixed(2)}px)` : 'none';
          poseFrom.style.opacity = String(1 - ss(.34, .62, p));
          poseTo.style.opacity = String(ss(.4, .68, p));
          morphAura.style.opacity = String(.85 * mid);
        };
        gsap.ticker.add(tick);
        const onRefresh = () => measure();
        ScrollTrigger.addEventListener('refresh', onRefresh);
        return () => {
          gsap.ticker.remove(tick);
          ScrollTrigger.removeEventListener('refresh', onRefresh);
          trigger.kill();
        };
      }
    }, root);
    return () => ctx.revert();
  }, []);

  const puff = () => { setBlown(true); setCelebrate(true); playCue(523); window.setTimeout(() => setCelebrate(false), 2100); };
  const replay = () => { setLetterOpen(false); setBlown(false); setGiftOpen(false); setScene(0); window.scrollTo({ top: 0, behavior: 'instant' }); playCue(440); };
  const openLetter = () => { if (letterOpen) return; setLetterOpen(true); playCue(784); };
  const toggleGift = () => {
    const next = !giftOpen;
    setGiftOpen(next);
    playCue(next ? 880 : 587);
    if (next) [659, 784, 988].forEach((f, i) => window.setTimeout(() => playCue(f), 450 + i * 220));
  };

  return <main ref={root} className={`${scene === 2 ? 'night-active' : ''}${scene === 3 ? ' final-active' : ''}`}>
    <Snowfall />
    <div className="morph-layer" ref={morphRef} aria-hidden="true">
      <span className="morph-box">
        <span className="morph-aura"/>
        <span className="doraemon doraemon--wave morph-wave"><img className="doraemon-image" src="/images/doraemon-wave-base.png" alt="" draggable={false} /><img className="doraemon-hand" src="/images/doraemon-wave-hand.png" alt="" draggable={false} /></span>
        <span className="doraemon doraemon--letter morph-letter"><img className="doraemon-image" src="/images/doraemon-letter.png" alt="" draggable={false} /><span className="pocket-glow"/></span>
      </span>
    </div>
    <audio ref={audioRef} src="/audio/happy-birthday.mp3" preload="auto" loop />
    <header className="topbar"><a href="#scene-1" className="brand" aria-label="Về đầu trang">Happy Birthday <i>●</i></a><span className="top-note">Dành cho {birthday.recipient}</span></header>
    <nav className="progress" aria-label="Điều hướng phân cảnh">{['Bắt đầu','Lá thư','Điều ước','Món quà'].map((name, i) => <a href={`#scene-${i+1}`} className={`${scene === i ? 'active' : ''}${i === 3 && !blown ? ' locked' : ''}`} key={name} aria-label={`${i + 1}. ${name}`} aria-disabled={i === 3 && !blown} aria-current={scene === i ? 'step' : undefined} onClick={event => { if (i === 3 && !blown) event.preventDefault(); }}><b>0{i+1}</b></a>)}</nav>
    <StoryScenes letterOpen={letterOpen} blown={blown} giftOpen={giftOpen} celebrate={celebrate} onOpenLetter={openLetter} onBlowCandles={puff} onToggleGift={toggleGift} onReplay={replay} />
  </main>;
}

function playCue(frequency: number) {
  const AudioContextConstructor = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextConstructor) return;
  const context = new AudioContextConstructor();
  [1, 1.25, 1.5].forEach((ratio, index) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const start = context.currentTime + index * .065;
    oscillator.type = 'sine';
    oscillator.frequency.value = frequency * ratio;
    gain.gain.setValueAtTime(.0001, start);
    gain.gain.exponentialRampToValueAtTime(.025, start + .025);
    gain.gain.exponentialRampToValueAtTime(.0001, start + .38);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + .4);
  });
  window.setTimeout(() => void context.close(), 700);
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
