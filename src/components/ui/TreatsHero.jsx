import Fig, { FigImage } from './Fig.jsx';
import './TreatsHero.css';

/**
 * Pink page header with the cookies and brownies on their cream stickers, used by
 * Our Story and Events (the Figma frames share the same treats). Positions are Figma pixels
 * from the bottom of the navbar. Each page passes its own doodles (rolling pin, whisk, sparks)
 * as children and places the title block in its own CSS.
 */
export default function TreatsHero({ title, text, height, waveTop, waveColor, className = '', children }) {
  return (
    <header className={`treats-hero ${className}`}>
      <div className="stage treats-hero__stage" style={{ '--stage-h': height }}>
        <div className="treats-hero__decor" aria-hidden="true">
          <Fig className="treats-hero__sticker" x={-112} y={75} w={340.14} h={332.83} />
          <Fig x={-110.01} y={79.65} w={323.97} h={311.8}>
            <FigImage src="/images/cookies/bueno.webp" />
          </Fig>

          <Fig className="treats-hero__sticker" x={573.28} y={-219} w={340.14} h={332.83} />
          <Fig x={571} y={-197.83} w={370.74} h={298.47} iw={292.79} ih={365.85} rotate={90.97}>
            <FigImage src="/images/cookies/lotus.webp" />
          </Fig>

          <Fig x={235.19} y={370.96} w={363.39} h={249.79}>
            <FigImage src="/images/decor/sticker-brownie.svg" fit="fill" />
          </Fig>
          <Fig x={214} y={361} w={395.15} h={399.07} iw={323.14} ih={328.59} rotate={14.51}>
            <FigImage src="/images/brownies/chocolate.webp" />
          </Fig>

          <Fig className="treats-hero__sticker" x={874} y={371} w={340.14} h={338.15} />
          <Fig x={883.3} y={374.99} w={322} h={326.4}>
            <FigImage src="/images/cookies/birthday.webp" />
          </Fig>

          <Fig x={1199.5} y={-9.19} w={476.43} h={484.85} iw={363.39} ih={324.4} rotate={-126.22}>
            <FigImage src="/images/decor/sticker-blondie.svg" fit="fill" />
          </Fig>
          <Fig x={1243.16} y={11.81} w={410.94} h={407.15} iw={313.89} ih={306.47} rotate={-23.82}>
            <FigImage src="/images/brownies/lotus.webp" />
          </Fig>

          {children}
        </div>

        <div className="treats-hero__copy">
          <h1 className="treats-hero__title">{title}</h1>
          <p className="treats-hero__text">{text}</p>
        </div>

        {/* Figma "Wave": the section below flows up into the pink */}
        <svg
          className="treats-hero__wave"
          style={{ '--wave-top': waveTop, fill: waveColor }}
          viewBox="0 0 1512 102.903"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 22.9032C250 -17.0968 450 82.9032 756 38.9032C1062 -5.09678 1250 -17.0968 1512 30.9032V102.903H0V22.9032Z" />
        </svg>
      </div>
    </header>
  );
}
