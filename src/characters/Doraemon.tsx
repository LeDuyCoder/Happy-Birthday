type Props = { pose: 'wave' | 'cheer' | 'letter' | 'blow' | 'gift'; className?: string; };

const poses = {
  cheer: '/images/doraemon-cheer.png',
  gift: '/images/doraemon-gift.png',
  letter: '/images/doraemon-letter.png',
  blow: '/images/doraemon-blow.png',
} as const;

export function Doraemon({ pose, className = '' }: Props) {
  if (pose === 'wave') {
    return <span className={`doraemon doraemon--wave ${className}`} role="img" aria-label="Doraemon">
      <img className="doraemon-image" src="/images/doraemon-wave-base.png" alt="" draggable={false} />
      <img className="doraemon-hand" src="/images/doraemon-wave-hand.png" alt="" draggable={false} />
    </span>;
  }

  return <span className={`doraemon doraemon--${pose} ${className}`} role="img" aria-label="Doraemon">
    <img className="doraemon-image" src={poses[pose]} alt="" draggable={false} />
  </span>;
}
