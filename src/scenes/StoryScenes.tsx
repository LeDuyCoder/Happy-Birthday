import type { CSSProperties } from 'react';
import { birthday } from '../config/birthday';
import { Doraemon } from '../characters/Doraemon';
import { Envelope } from './letter/Envelope';
import { GiftLoot } from './gift/GiftLoot';

type StoryScenesProps = {
  letterOpen: boolean;
  blown: boolean;
  giftOpen: boolean;
  celebrate: boolean;
  onOpenLetter: () => void;
  onBlowCandles: () => void;
  onToggleGift: () => void;
  onReplay: () => void;
};

export function StoryScenes({ letterOpen, blown, giftOpen, celebrate, onOpenLetter, onBlowCandles, onToggleGift, onReplay }: StoryScenesProps) {
  return <>
    <section className="scene hero" id="scene-1" aria-labelledby="hero-title"><div className="sky-orbit"/><div className="cloud-layer">{[0,1,2,3].map(i=><div className={`cloud hero-cloud cloud-${i}`} key={i}/>)}</div><div className="scene-inner hero-inner"><div className="hero-copy"><p className="eyebrow"><span className="spark">✦</span> Sinh nhật của bạn</p><h1 id="hero-title"><span className="hero-title-main">{birthday.heroTitle}</span><em className="hero-title-recipient">{birthday.recipient}!</em></h1><p className="hero-lede">{birthday.heroMessage}</p><a className="scroll-cue" href="#scene-2"><span className="scroll-icon">↓</span><span>Cuộn xuống<br/><small>chuyến đi bắt đầu</small></span></a></div><div className="hero-character"><span className="character-note">Tôi có quà<br/>cho bạn.</span><Doraemon pose="wave"/><span className="orbit-star star">✦</span></div></div><div className="scene-count">01 <i/> 04</div></section>

    <section className="scene letter-scene" id="scene-2" aria-labelledby="letter-title"><div className="cloud-layer muted-clouds"><div className="cloud cloud-1"/><div className="cloud cloud-3"/></div><div className="scene-inner letter-inner"><div className="letter-character"><Doraemon pose="letter"/><span className="pocket-glow"/></div><div className="letter-stage"><p className="eyebrow">Lời nhắn</p><h2 id="letter-title">Tôi có vài dòng<br/><em>cho bạn.</em></h2><div className={`story-envelope ${letterOpen ? 'is-open' : ''}`}><Envelope open={letterOpen} onOpen={onOpenLetter} /></div></div></div><div className="scene-count">02 <i/> 04</div></section>

    <section className="scene cake-scene" id="scene-3" aria-labelledby="cake-title"><div className="night-sky"><span className="moon-glow"/><span className="aurora"/><span className="star s1">✦</span><span className="star s2">✧</span><span className="star s3">✦</span><span className="star s4">✧</span><span className="star s5">✦</span><span className="star s6">✧</span><span className="star s7">✦</span><div className="ember-field" aria-hidden="true">{Array.from({length:14},(_,i)=><i className="ember" key={i} style={{'--x':`${(i*73+11)%96}%`,'--d':`${7+(i%5)*2.4}s`,'--delay':`${-(i*1.7).toFixed(1)}s`,'--s':`${3+(i%4)*2}px`,'--sway':`${(i%2?1:-1)*(10+(i%3)*8)}px`} as CSSProperties}/>)}</div></div><div className="scene-inner cake-inner"><div className="cake-copy"><p className="eyebrow">Đến lúc thổi nến</p><h2 id="cake-title">Thổi nến<br/><em>rồi ước một điều.</em></h2><p>Nghĩ về điều bạn muốn trong năm tới.</p><button className="action-button coral" onClick={onBlowCandles} disabled={blown}>{blown ? 'Đã gửi lời chúc.' : 'Thổi nến'} <span>✦</span></button>{blown && <p className="wish-result" role="status">Chúc bạn sớm đạt điều mình muốn.</p>}</div><div className={`cake-art ${blown ? 'is-blown' : ''}`}><div className="cake-seed"/><div className="cake-morph"><div className="cake-glow"/><div className="cake-halo"/><div className="wish-ring r1"/><div className="wish-ring r2"/><div className="cake-sparkles" aria-hidden="true">{Array.from({length:7},(_,i)=><span className="cake-spark" key={i} style={{'--i':i} as CSSProperties}>✦</span>)}</div><div className="cake-stage"><div className="cake-reflection"/><div className="cake-plate"/><div className="cake-body"><span className="icing"/><span className="cake-shine"/></div><div className="cake-top"><span className="sprinkles">✧ · ✦ · ✧ · ✦ · ✧</span><span className="cherry"/></div><div className="flames">{Array.from({length: birthday.candles}, (_, i)=><span className="candle-wrap" key={i} style={{'--i':i} as CSSProperties}><i className="flame-glow"/><i className="flame"><i className="flame-core"/></i><i className="wick"/><i className="candle"/></span>)}</div></div><div className="wish-beam"/><div className="wish-particles" aria-hidden="true">{Array.from({length:22},(_,i)=><i className="wish-particle" key={i} style={{'--ox':`${((i*53)%80)-40}px`,'--sway':`${((i*37)%120)-60}px`,'--rise':`${-240-((i*29)%180)}px`,'--dur':`${(2.2+((i*13)%14)/10).toFixed(1)}s`,'--delay':`${((i*7)%10)/10}s`,'--s':`${4+((i*5)%6)}px`,'--hue':`${[45,38,200,330,48][i%5]}`} as CSSProperties}/>)}</div><div className="wish-glyphs" aria-hidden="true">{['✦','✧','♥','✦','✧'].map((g,i)=><span className="wish-glyph" key={i} style={{'--i':i,'--gx':`${(i-2)*34}px`,'--gd':`${(2.6+i*.4).toFixed(1)}s`,'--gdelay':`${(i*.25).toFixed(2)}s`} as CSSProperties}>{g}</span>)}</div><div className="smoke-wisps" aria-hidden="true"><i className="wisp w1"/><i className="wisp w2"/><i className="wisp w3"/><i className="wisp w4"/><i className="wisp w5"/></div></div></div><div className="cake-character"><span className="char-seed"/><Doraemon pose="blow"/></div>{celebrate && <Confetti/>}</div><div className="scene-count">03 <i/> 04</div></section>

    <section className={`scene gift-scene ${giftOpen ? 'is-open' : ''}`} id="scene-4" aria-labelledby="gift-title" hidden={!blown}>
      <div className="gift-ambient" aria-hidden="true" />
      <div className="scene-inner gift-inner">
        <div className="gift-hero">
          <div className="gift-copy">
            <p className="eyebrow">Quà sinh nhật</p>
            <h2 id="gift-title">Món quà<br/><em>cho bạn.</em></h2>
          </div>
          <div className="gift-character"><Doraemon pose="gift" /></div>
          <p className="gift-message">{giftOpen ? birthday.giftMessage : 'Tôi chuẩn bị vài món quà cho bạn.'}</p>
        </div>
        <div className="gift-present">
          <button className={`gift-box ${giftOpen ? 'opened' : ''}`} onClick={onToggleGift} aria-label={giftOpen ? 'Đóng hộp quà' : 'Mở hộp quà'} aria-expanded={giftOpen}>
            <span className="gift-burst"/><span className="gift-rays">✦　✧　✦</span><span className="gift-inner-glow"/><span className="gift-lid"/><span className="gift-body"><i/><b/></span><span className="gift-lock"/><span className="gift-item">✦</span><span className="gift-bow">⌁</span><span className="gift-sparks" aria-hidden="true">{Array.from({length:10},(_,i)=><i key={i} style={{'--i':i,'--dx':`${(i-4.5)*22}px`,'--dy':`${-60-(i%4)*24}px`} as CSSProperties}/>)}</span>
          </button>
          <p className="gift-hint">{giftOpen ? 'Nhấn lại để đóng hộp.' : 'Nhấn hộp quà để mở.'}</p>
        </div>
        <div className="gift-reveal">
          {giftOpen && <p className="gift-intro">{birthday.giftsIntro}</p>}
          <GiftLoot open={giftOpen}/>
          {giftOpen && <p className="closing" role="status">{birthday.closing}</p>}
          <button className="replay" onClick={onReplay}><span aria-hidden="true">↶</span> Xem lại câu chuyện</button>
        </div>
      </div>
      <footer className="gift-footer">
        <div className="gift-progress" aria-label="Phân cảnh 4 trên 4">
          <span>04</span><i aria-hidden="true"><b/></i><span>04</span>
        </div>
        <p>Dành cho sinh nhật của {birthday.recipient} <span aria-hidden="true">♥</span></p>
      </footer>
    </section>
  </>;
}

function Confetti() { return <div className="confetti" aria-hidden="true">{Array.from({length: 28}, (_, i)=><i style={{'--i': i, '--dx': `${(i - 13.5) * 16}px`, '--dy': `${-70 - (i % 5) * 26}px`, '--turn': `${i * 47}deg`, width: i % 3 ? '8px' : '6px', height: i % 3 ? '13px' : '6px', borderRadius: i % 3 ? '2px' : '50%'} as CSSProperties} key={i}/>)}</div>; }
