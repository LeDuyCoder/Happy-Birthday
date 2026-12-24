import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './style.css';

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const scrollFill = document.querySelector('.scroll-progress span');
const candleButton = document.querySelector('.wish__button');
const wishSection = document.querySelector('.wish');
const wishResult = document.querySelector('.wish__result');
const gacha = document.querySelector('.gacha');
const gachaBox = document.querySelector('.gacha__box');
const gachaLid = document.querySelector('.gacha__lid');
const gachaRewards = document.querySelector('.gacha__rewards');
const gachaStatus = document.querySelector('.gacha__status');
const gachaClose = document.querySelector('.gacha__close');
const letterStage = document.querySelector('.letter__stage');
const letterTrigger = document.querySelector('.letter__trigger');
const letterSheet = document.querySelector('.letter__sheet');
const letterTitle = document.querySelector('#letter-title');

if (letterStage && letterTrigger && letterSheet && letterTitle) {
  letterStage.classList.add('is-interactive');
  letterSheet.setAttribute('aria-hidden', 'true');
  letterSheet.inert = true;

  letterTrigger.addEventListener('click', () => {
    if (letterStage.classList.contains('is-open')) return;

    letterStage.classList.add('is-open');
    letterSheet.setAttribute('aria-hidden', 'false');
    letterSheet.inert = false;
    letterTrigger.setAttribute('aria-expanded', 'true');
    letterTrigger.setAttribute('aria-label', 'Thư đã mở');
    letterTrigger.disabled = true;

    const focusLetter = () => letterTitle.focus({ preventScroll: true });
    if (reduceMotion) {
      focusLetter();
      return;
    }

    gsap.timeline({ defaults: { ease: 'power2.out' }, onComplete: focusLetter })
      .to('.letter__envelope-flap', { rotationX: -180, duration: 0.55, ease: 'power2.inOut' })
      .fromTo(letterSheet,
        { y: 120, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.82, ease: 'power3.out' },
        '-=0.2'
      );
  });
}

function updateProgress() {
  if (!scrollFill) return;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  scrollFill.style.transform = `scaleY(${Math.min(1, Math.max(0, progress))})`;
}

window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();

document.querySelectorAll('.hero__image img, .memory__image img, .cake__art').forEach((image) => {
  if (!image.complete) image.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
});

if (!reduceMotion) {
  const heroTimeline = gsap.timeline({ defaults: { ease: 'power2.out' } });
  heroTimeline
    .from('.hero__image img', { scale: 1.035, duration: 1.1 })
    .from('.hero h1', { y: 24, autoAlpha: 0, duration: 0.75 }, '-=0.65')
    .from('.hero__flourish, .hero__subtitle', { y: 14, autoAlpha: 0, duration: 0.55, stagger: 0.08 }, '-=0.35');

  gsap.to('.hero__image img', {
    yPercent: 5,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 0.6
    }
  });

  gsap.utils.toArray('.story-section:not(.hero)').forEach((section) => {
    const content = section.classList.contains('letter')
      ? section.querySelectorAll('.letter__trigger, .letter__sprig')
      : section.querySelectorAll('h2, p, .memory__image, .memory__flourish, .wish__ornament, .cake, .wish__button, .closing__heart, .closing__sprig');
    gsap.from(content, {
      y: 20,
      autoAlpha: 0,
      duration: 0.65,
      stagger: 0.08,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 78%',
        once: true
      }
    });
  });
}

candleButton?.addEventListener('click', () => {
  const isBlownOut = wishSection.classList.toggle('is-blown-out');
  candleButton.setAttribute('aria-pressed', String(isBlownOut));
  candleButton.textContent = isBlownOut ? 'Thắp nến lại' : 'Thổi nến';
  wishResult.textContent = isBlownOut
    ? 'Điều ước của em đã được gửi đi.'
    : '';

  if (isBlownOut) openGacha();
  else if (gacha?.open) gacha.close();

  if (isBlownOut && !reduceMotion) {
    gsap.fromTo(wishResult, { y: 8, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45, ease: 'power2.out' });
    Array.from({ length: 9 }, (_, index) => {
      const spark = document.createElement('span');
      spark.className = 'wish-spark';
      spark.setAttribute('aria-hidden', 'true');
      wishSection.append(spark);
      const angle = (index * Math.PI) / 4.5;
      gsap.fromTo(spark, { scale: 0, autoAlpha: 0 }, {
        scale: 1,
        autoAlpha: 1,
        x: Math.cos(angle) * 42,
        y: Math.sin(angle) * 28 - 12,
        duration: 0.55,
        delay: index * 0.018,
        ease: 'power2.out',
        onComplete: () => spark.remove()
      });
    });
  }
});

function openGacha() {
  if (!gacha || !gachaBox || !gachaLid || !gachaRewards || !gachaStatus) return;
  if (!gacha.open) gacha.showModal();
  gachaClose?.focus({ preventScroll: true });

  gsap.killTweensOf([gachaBox, gachaLid, gachaRewards, gachaStatus]);
  gachaBox.style.display = '';
  gsap.set([gachaBox, gachaLid], { clearProps: 'all' });
  gachaRewards.hidden = true;
  gachaStatus.classList.remove('is-done');
  gachaStatus.textContent = 'Đang mở quà…';
  gacha.querySelectorAll('.gacha__spark').forEach((spark) => spark.remove());

  if (reduceMotion) {
    gachaBox.style.display = 'none';
    gachaRewards.hidden = false;
    gachaStatus.classList.add('is-done');
    return;
  }

  const revealRewards = () => {
    gachaBox.style.display = 'none';
    gachaRewards.hidden = false;
    gsap.fromTo(gachaRewards.querySelectorAll('h2, li'), { y: 12, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 0.42, stagger: 0.11, ease: 'power3.out'
    });
    gachaStatus.classList.add('is-done');
  };

  const burst = () => {
    for (let index = 0; index < 18; index += 1) {
      const spark = document.createElement('span');
      spark.className = 'gacha__spark';
      spark.textContent = index % 3 === 0 ? '✦' : '·';
      spark.setAttribute('aria-hidden', 'true');
      gacha.append(spark);
      const angle = (index / 18) * Math.PI * 2;
      gsap.fromTo(spark, { scale: 0, autoAlpha: 0 }, {
        scale: index % 3 === 0 ? 1.35 : 1,
        autoAlpha: 0,
        x: Math.cos(angle) * (70 + (index % 3) * 16),
        y: Math.sin(angle) * (65 + (index % 4) * 12),
        duration: 0.68,
        ease: 'power2.out',
        onComplete: () => spark.remove()
      });
    }
    revealRewards();
  };

  gsap.timeline()
    .fromTo(gachaBox, { y: 24, scale: 0.62, rotation: -8, autoAlpha: 0 }, {
      y: 0, scale: 1, rotation: 0, autoAlpha: 1, duration: 0.52, ease: 'back.out(2.2)'
    })
    .to(gachaBox, { keyframes: [
      { y: -7, rotation: -4, duration: 0.1 },
      { y: 0, rotation: 4, duration: 0.1 },
      { y: -4, rotation: -2, duration: 0.1 },
      { y: 0, rotation: 0, duration: 0.1 }
    ], ease: 'power1.inOut' })
    .to(gachaLid, { y: -88, x: -45, rotation: -42, scale: 0.82, autoAlpha: 0, duration: 0.42, ease: 'power3.in' })
    .to(gachaBox, { scale: 0.38, autoAlpha: 0, duration: 0.16, ease: 'power2.in', onComplete: burst }, '-=0.16');
}

gachaClose?.addEventListener('click', () => gacha?.close());
gacha?.addEventListener('click', (event) => {
  if (event.target === gacha) gacha.close();
});
