import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { birthday } from '../../config/birthday';

function MealArt() {
  return <svg viewBox="0 0 96 96" aria-hidden="true">
    <path className="steam s1" d="M34 30q-5-8 1-15" fill="none" stroke="#9fb8c9" strokeWidth="3" strokeLinecap="round"/>
    <path className="steam s2" d="M46 28q-5-9 1-16" fill="none" stroke="#9fb8c9" strokeWidth="3" strokeLinecap="round"/>
    <path className="steam s3" d="M58 30q-5-8 1-15" fill="none" stroke="#9fb8c9" strokeWidth="3" strokeLinecap="round"/>
    <path d="M62 14L80 42M69 12L83 38" stroke="#b4832a" strokeWidth="3" strokeLinecap="round"/>
    <ellipse cx="48" cy="88" rx="26" ry="4.5" fill="#13244a" opacity=".14"/>
    <path d="M20 48h56a28 27 0 0 1-56 0z" fill="#ef776c" stroke="#c9564e" strokeWidth="2"/>
    <path d="M23 58q25 8 50 0" fill="none" stroke="#ffd85c" strokeWidth="4" strokeLinecap="round"/>
    <rect x="40" y="75" width="16" height="5" rx="2.5" fill="#c9564e"/>
    <ellipse cx="48" cy="48" rx="28" ry="6.5" fill="#fff6e6" stroke="#e4cfa8" strokeWidth="1.5"/>
    <path d="M30 47q6-6 12 0t12 0 12 0" fill="none" stroke="#f4b434" strokeWidth="3" strokeLinecap="round"/>
    <path d="M36 44q4-3 8 0M52 44q4-3 8 0" fill="none" stroke="#8fbf6a" strokeWidth="2.5" strokeLinecap="round"/>
    <path className="twinkle-mini" d="M14 32l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2z" fill="#ffd85c"/>
  </svg>;
}

const ART = [
  <img className="loot-photo" src="/images/night-light.webp" alt="Đèn ngủ Doraemon" key="lamp-photo" />,
  <img className="loot-photo" src="/images/birthday-cake-photo.webp" alt="Bánh kem dâu có nến" key="cake-photo" />,
  <MealArt key="meal" />,
];

export function GiftLoot({ open }: { open: boolean }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pointerStart = useRef<number | null>(null);
  const slideTimer = useRef<number | null>(null);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState<'next' | 'previous'>('next');
  const selectedGift = selectedIndex === null ? null : birthday.gifts[selectedIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!open) {
      if (dialog.open) dialog.close();
      setSelectedIndex(null);
      setPreviousIndex(null);
      if (slideTimer.current !== null) window.clearTimeout(slideTimer.current);
    } else if (selectedIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (selectedIndex === null && dialog.open) {
      dialog.close();
    }
  }, [open, selectedIndex]);

  const closeDialog = () => {
    if (slideTimer.current !== null) window.clearTimeout(slideTimer.current);
    slideTimer.current = null;
    setPreviousIndex(null);
    dialogRef.current?.close();
    setSelectedIndex(null);
  };

  const moveSelection = (direction: number) => {
    if (selectedIndex === null) return;
    if (slideTimer.current !== null) window.clearTimeout(slideTimer.current);
    setPreviousIndex(selectedIndex);
    setSlideDirection(direction > 0 ? 'next' : 'previous');
    setSelectedIndex((selectedIndex + direction + birthday.gifts.length) % birthday.gifts.length);
    slideTimer.current = window.setTimeout(() => {
      setPreviousIndex(null);
      slideTimer.current = null;
    }, 520);
  };

  const renderModalSlide = (index: number, incoming: boolean) => {
    const gift = birthday.gifts[index];
    return <div
      className={`loot-modal-slide ${incoming ? `is-incoming from-${slideDirection}` : previousIndex !== null ? 'is-underlay' : 'is-current'}`}
      aria-hidden={!incoming && previousIndex !== null}
      key={`${index}-${incoming ? 'incoming' : 'underlay'}`}
    >
      <div className="loot-modal-art">{ART[index]}</div>
      <span className="loot-modal-badge">{'M\u00d3N QU\u00c0 0'}{index + 1}</span>
      <h2 id={incoming || previousIndex === null ? 'loot-dialog-title' : undefined}>{gift.name}</h2>
      <p>{gift.desc}</p>
    </div>;
  };

  return <>
    <div className={`loot ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      {birthday.gifts.map((gift, index) => (
        <article
          className="loot-card"
          style={{ '--i': index } as CSSProperties}
          key={gift.name}
          role="button"
          tabIndex={open ? 0 : -1}
          aria-haspopup="dialog"
          aria-label={`Xem chi tiết ${gift.name}`}
          onClick={() => setSelectedIndex(index)}
          onKeyDown={event => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              setSelectedIndex(index);
            }
          }}
        >
          <span className="loot-badge">QUÀ 0{index + 1}</span>
          <span className="loot-art">{ART[index]}</span>
          <h3>{gift.name}</h3>
          <p>{gift.desc}</p>
          <span className="loot-land" aria-hidden="true"/>
        </article>
      ))}
    </div>

    <dialog
      className="loot-dialog"
      ref={dialogRef}
      aria-labelledby="loot-dialog-title"
      onClose={() => setSelectedIndex(null)}
      onKeyDown={event => {
        if (event.key === 'ArrowRight') moveSelection(1);
        if (event.key === 'ArrowLeft') moveSelection(-1);
      }}
      onClick={event => {
        if (event.target === dialogRef.current) closeDialog();
      }}
    >
      {selectedGift && selectedIndex !== null && <div className="loot-modal-panel">
        <button className="loot-modal-close" type="button" aria-label={'\u0110\u00f3ng chi ti\u1ebft qu\u00e0'} onClick={closeDialog}>&times;</button>
        <div
          className="loot-modal-stage"
          onPointerDown={event => { pointerStart.current = event.clientX; }}
          onPointerUp={event => {
            if (pointerStart.current === null) return;
            const distance = event.clientX - pointerStart.current;
            pointerStart.current = null;
            if (Math.abs(distance) > 45) moveSelection(distance < 0 ? 1 : -1);
          }}
          onPointerCancel={() => { pointerStart.current = null; }}
        >
          <div className="loot-modal-stack">
            {previousIndex !== null && renderModalSlide(previousIndex, false)}
            {renderModalSlide(selectedIndex, previousIndex !== null)}
          </div>
          <button className="loot-modal-nav loot-modal-prev" type="button" aria-label={'M\u00f3n qu\u00e0 tr\u01b0\u1edbc'} onClick={() => moveSelection(-1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>
          </button>
          <button className="loot-modal-nav loot-modal-next" type="button" aria-label={'M\u00f3n qu\u00e0 ti\u1ebfp theo'} onClick={() => moveSelection(1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>
          </button>
          <span className="loot-modal-count">{selectedIndex + 1} / {birthday.gifts.length}</span>
        </div>
      </div>}
    </dialog>
  </>;
}
