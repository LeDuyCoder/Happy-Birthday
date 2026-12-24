import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { LetterPaper } from './LetterPaper';

type Props = { open: boolean; onOpen: () => void };

export function Envelope({ open, onOpen }: Props) {
  const envelopeRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    if (!open || !envelopeRef.current) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = envelopeRef.current;
    const ctx = gsap.context(() => {
      const seal = root.querySelector<HTMLElement>('.wax-seal');
      const flap = root.querySelector<HTMLElement>('.envelope-flap');
      const front = root.querySelector<HTMLElement>('.envelope-front');
      const paper = root.querySelector<HTMLElement>('.letter-paper-layer');
      const lines = root.querySelectorAll<HTMLElement>('.letter-copy-line, .letter-paper-salutation, .letter-paper-signoff');
      const sparkles = root.querySelectorAll<HTMLElement>('.letter-sparkle');
      if (!seal || !flap || !front || !paper) return;

      if (reducedMotion) {
        gsap.set([paper, lines, sparkles], { autoAlpha: 1, clearProps: 'transform' });
        gsap.set(flap, { rotationX: -180, zIndex: 1 });
        gsap.set(seal, { autoAlpha: 0 });
        return;
      }

      const compact = window.matchMedia('(max-width: 600px)').matches;
      const tl = gsap.timeline({ defaults: { overwrite: 'auto' } });
      tl.to(seal, { y: -9, scale: 1.13, rotation: -8, duration: .22, ease: 'power2.in' }, 0)
        .to(seal, { y: -22, scale: .78, opacity: 0, duration: .2, ease: 'power2.out' }, .18)
        .to(flap, { rotationX: -178, duration: .62, ease: 'power3.inOut', transformOrigin: '50% 0%' }, .22)
        .set(paper, { visibility: 'visible', opacity: 1, zIndex: 7 }, .38)
        .to(paper, { y: compact ? 18 : -24, scale: 1.015, duration: .8, ease: 'power3.out' }, .36)
        .to(front, { y: compact ? 24 : 32, scale: .97, opacity: .84, duration: .45, ease: 'power2.inOut' }, .46)
        .to(lines, { autoAlpha: 1, y: 0, stagger: { each: .075, from: 'start' }, duration: .42, ease: 'power2.out' }, .78)
        .fromTo(sparkles, { autoAlpha: 0, scale: .2, y: 10 }, { autoAlpha: 1, scale: 1, y: -6, stagger: .045, duration: .32, ease: 'back.out(2)' }, .44)
        .to(sparkles, { autoAlpha: 0, scale: .6, y: -20, stagger: .025, duration: .34, ease: 'power1.in' }, 1.08)
        .to(paper, { y: compact ? 14 : -28, duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut' }, 1.25);
    }, root);
    return () => ctx.revert();
  }, [open]);

  return <button ref={envelopeRef} type="button" className={`letter-envelope ${open ? 'is-open' : ''}`} onClick={onOpen} aria-expanded={open} aria-label={open ? 'Đóng thư' : 'Mở thư'}>
    <span className="envelope-drop-shadow" aria-hidden="true" />
    <span className="envelope-back" aria-hidden="true" />
    <LetterPaper />
    <span className="envelope-front" aria-hidden="true"><i className="envelope-fold envelope-fold-left"/><i className="envelope-fold envelope-fold-right"/><i className="envelope-fold envelope-fold-bottom"/></span>
    <span className="envelope-flap" aria-hidden="true" />
    <span className="wax-seal" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M24 37S8 27.5 8 17.8C8 8.8 19.7 7 24 15c4.3-8 16-6.2 16 2.8C40 27.5 24 37 24 37Z"/><path className="wax-highlight" d="M12.5 17.5c.5-3 2.3-4.7 5-5.2"/></svg></span>
    <span className="letter-sparkle sparkle-a" aria-hidden="true">✧</span><span className="letter-sparkle sparkle-b" aria-hidden="true">✦</span><span className="letter-sparkle sparkle-c" aria-hidden="true">✧</span><span className="letter-sparkle sparkle-d" aria-hidden="true">✦</span>
  </button>;
}
