import { birthday } from '../../config/birthday';

export function LetterPaper() {
  return <article className="letter-paper-layer" aria-label={`Thư sinh nhật gửi ${birthday.recipient}`}>
    <header className="letter-paper-head">
      <span>Lời nhắn</span>
      <span className="letter-paper-star" aria-hidden="true">✦</span>
    </header>
    <p className="letter-paper-salutation handwritten">Gửi {birthday.recipient},</p>
    <div className="letter-paper-copy">
      {birthday.letter.map((line, index) => <p className="letter-copy-line" key={`${index}-${line}`}>{line}</p>)}
    </div>
    <footer className="letter-paper-signoff">
      <span className="handwritten">Thân,</span>
      <span>Người bí mật gửi chút phép màu đến bạn. 💙</span>
    </footer>
    <span className="letter-paper-corner" aria-hidden="true">✧</span>
  </article>;
}
