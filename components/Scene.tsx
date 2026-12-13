import type { Face } from "@/lib/faces";
import { TONGUE } from "@/lib/faces";
import type { Prop } from "@/lib/types";

interface Props {
  face: Face;
  props: Prop[];
  /** Changes whenever Bu Darya should do a "boing" bounce */
  boing: number;
  label: string;
  onClick: () => void;
}

/** The moonlit old-Kuwait sea, with Bu Darya and whatever the scene needs. */
export default function Scene({ face, props, boing, label, onClick }: Props) {
  const has = (p: Prop) => props.includes(p);
  const lid = (i: 0 | 1, full: number) => {
    const c = face.l?.[i] ?? 0;
    return full * c + (c > 0 ? 2 : 0);
  };
  const pu = face.pu ?? [0, 0];
  const tilt = face.tilt ? 12 : 0;

  return (
    <svg id="sc" viewBox="0 0 800 440" role="img" aria-label={label} onClick={onClick}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#081a27" /><stop offset="1" stopColor="#1f5468" /></linearGradient>
        <linearGradient id="sea" gradientUnits="userSpaceOnUse" x1="0" y1="290" x2="0" y2="440"><stop offset="0" stopColor="#1b5568" /><stop offset="1" stopColor="#08202d" /></linearGradient>
        <radialGradient id="glow"><stop offset="0" stopColor="#fff3c8" stopOpacity=".45" /><stop offset="1" stopColor="#fff3c8" stopOpacity="0" /></radialGradient>
        <clipPath id="body"><ellipse cx="520" cy="300" rx="122" ry="118" /></clipPath>
        <clipPath id="eL"><circle cx="478" cy="262" r="30" /></clipPath>
        <clipPath id="eR"><circle cx="566" cy="256" r="24" /></clipPath>
      </defs>

      {/* sky, stars and moon */}
      <rect width="800" height="300" fill="url(#sky)" />
      <g fill="#fff6dc">
        <circle className="tw" cx="40" cy="40" r="2" /><circle cx="120" cy="90" r="1.6" /><circle className="tw" cx="210" cy="30" r="2.2" /><circle cx="300" cy="110" r="1.4" /><circle cx="360" cy="50" r="2" /><circle className="tw" cx="430" cy="140" r="1.6" /><circle cx="500" cy="36" r="1.5" /><circle cx="560" cy="120" r="2" /><circle className="tw" cx="770" cy="170" r="1.8" /><circle cx="760" cy="40" r="1.6" /><circle cx="90" cy="170" r="1.4" /><circle className="tw" cx="250" cy="190" r="1.5" /><circle cx="620" cy="30" r="1.4" />
      </g>
      <circle cx="680" cy="82" r="95" fill="url(#glow)" />
      <circle cx="680" cy="82" r="38" fill="#fbeec2" />
      <circle cx="668" cy="72" r="7" fill="#efdca8" /><circle cx="694" cy="96" r="5" fill="#efdca8" />

      {/* town and the Sour wall, far away */}
      <path fill="#2f5a63" d="M0 296V266H50V252H96V264H140V246H190V258H232V238H246V214L251 206L256 214V238H272V258H330V248H372V262H410V296Z" />
      <path fill="#3e6d72" d="M0 296V280H12V274H24V280H36V274H48V280H60V274H72V280H84V274H96V280H170V268H200V296Z" />
      <path fill="#21434c" d="M120 296V284Q135 270 150 284V296Z" />
      <rect y="290" width="800" height="150" fill="url(#sea)" />
      <g fill="#fbeec2" opacity=".45"><rect x="650" y="300" width="60" height="3" rx="1.5" /><rect x="662" y="312" width="38" height="3" rx="1.5" /><rect x="640" y="326" width="70" height="3" rx="1.5" /><rect x="670" y="342" width="26" height="3" rx="1.5" /></g>

      {/* boom (dhow) */}
      <g>
        <ellipse cx="185" cy="330" rx="115" ry="7" fill="#06161f" opacity=".5" />
        <line x1="180" y1="186" x2="180" y2="298" stroke="#5a3a20" strokeWidth="5" />
        <path d="M180 192Q246 238 266 292H148Q166 240 180 192Z" fill="#efe3c8" />
        <path d="M180 192Q168 244 148 292H180Z" fill="#c9b994" />
        <path d="M180 186L204 192L180 198Z" fill="#ff7a5c" />
        <path d="M78 296Q92 324 132 328H252Q276 320 294 290L272 298H96Z" fill="#7a4c2a" />
        <path d="M84 300Q96 314 132 318H250Q270 312 284 296" fill="none" stroke="#b98250" strokeWidth="3" />
        <path d="M78 296H296" stroke="#a8743f" strokeWidth="4" />
      </g>

      {/* beach */}
      <path d="M0 372Q130 352 280 396L300 440H0Z" fill="#c9a46a" />
      <path d="M0 372Q130 352 280 396" fill="none" stroke="#ecca8c" strokeWidth="4" />

      {has("donkey") && (
        <g>
          <ellipse cx="112" cy="414" rx="58" ry="6" fill="#8d6c3e" />
          <rect x="80" y="384" width="9" height="28" rx="4" fill="#77706a" /><rect x="132" y="384" width="9" height="28" rx="4" fill="#77706a" />
          <ellipse cx="110" cy="378" rx="42" ry="22" fill="#a39d95" />
          <ellipse cx="104" cy="388" rx="34" ry="10" fill="#8a847c" />
          <path d="M62 368L48 330Q44 322 52 326L70 354Z" fill="#8a847c" />
          <path d="M74 362L72 322Q72 314 78 320L86 356Z" fill="#a39d95" />
          <ellipse cx="60" cy="374" rx="22" ry="17" fill="#a39d95" />
          <ellipse cx="46" cy="384" rx="12" ry="9" fill="#d8cfc2" />
          <circle cx="42" cy="382" r="2" fill="#3a302a" />
          <path d="M56 368Q62 372 68 368" stroke="#2a1a1a" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M150 372Q166 380 160 396" stroke="#77706a" strokeWidth="5" fill="none" strokeLinecap="round" />
          <text x="70" y="340" fill="#f2d49b" fontSize="18" fontWeight="800">z</text><text x="84" y="324" fill="#f2d49b" fontSize="22" fontWeight="800">Z</text>
        </g>
      )}

      {has("dallah") && (
        <g>
          <ellipse cx="226" cy="420" rx="30" ry="5" fill="#8d6c3e" />
          <path d="M206 418Q200 392 214 380Q208 366 220 358H232Q244 366 238 380Q252 392 246 418Z" fill="#d4a43a" />
          <path d="M206 418Q200 392 214 380Q208 366 220 358H226V418Z" fill="#a97d22" />
          <path d="M240 384Q262 378 268 352Q270 346 274 350Q268 384 244 396Z" fill="#d4a43a" />
          <path d="M218 358Q226 340 234 358Z" fill="#e8c062" /><circle cx="226" cy="340" r="4" fill="#e8c062" />
          <path d="M210 380H242" stroke="#f3d98a" strokeWidth="2" />
        </g>
      )}

      {has("pearls") && (
        <g>
          <path d="M612 338Q666 372 732 334" fill="none" stroke="#e7d9b8" strokeWidth="2" />
          <g fill="#f6f1e6" stroke="#bfb39a" strokeWidth="1.5">
            <circle cx="616" cy="342" r="8" /><circle cx="634" cy="352" r="9" /><circle cx="654" cy="359" r="9.5" /><circle cx="676" cy="361" r="10" /><circle cx="698" cy="357" r="9.5" /><circle cx="716" cy="348" r="9" /><circle cx="731" cy="337" r="8" />
          </g>
          <g fill="#fff"><circle cx="652" cy="355" r="3" /><circle cx="674" cy="357" r="3" /><circle cx="696" cy="353" r="3" /></g>
        </g>
      )}

      {has("palm") && (
        <g>
          <ellipse cx="80" cy="404" rx="54" ry="6" fill="#8d6c3e" />
          <path d="M62 400Q70 300 98 212" fill="none" stroke="#5a3d24" strokeWidth="16" strokeLinecap="round" />
          <path d="M62 400Q70 300 98 212" fill="none" stroke="#8a6440" strokeWidth="16" strokeDasharray="4 10" />
          <g fill="#2c5e47">
            <path d="M98 212Q60 186 18 204Q58 198 98 218Z" /><path d="M98 212Q134 178 182 194Q136 196 100 218Z" />
            <path d="M98 212Q88 166 58 146Q92 166 102 212Z" /><path d="M98 212Q124 166 156 156Q126 178 102 214Z" />
            <path d="M98 214Q72 232 48 268Q78 238 100 220Z" /><path d="M98 214Q130 232 146 270Q120 240 96 220Z" />
          </g>
          <g fill="none" stroke="#4f9a72" strokeWidth="2"><path d="M98 212Q134 180 176 194" /><path d="M98 212Q124 168 152 158" /></g>
        </g>
      )}

      {has("eyes") && (
        <g>
          <circle cx="86" cy="200" r="5" fill="#ffe680" /><circle cx="104" cy="196" r="5" fill="#ffe680" />
          <circle cx="87" cy="201" r="2" fill="#2a1a1a" /><circle cx="105" cy="197" r="2" fill="#2a1a1a" />
        </g>
      )}

      {has("bag") && (
        <g>
          <ellipse cx="152" cy="420" rx="34" ry="5" fill="#8d6c3e" />
          <path d="M124 418Q116 390 132 374H172Q188 390 180 418Z" fill="#c8432f" />
          <path d="M124 418Q116 390 132 374H152V418Z" fill="#a3331f" />
          <path d="M121 400H183M122 408H182" stroke="#1d1414" strokeWidth="4" />
          <path d="M122 404H182" stroke="#f6ead2" strokeWidth="2" strokeDasharray="6 5" />
          <path d="M130 376Q152 368 174 376" fill="none" stroke="#e2b96e" strokeWidth="4" strokeLinecap="round" />
          <circle cx="142" cy="366" r="7" fill="#ffb347" /><circle cx="158" cy="362" r="7" fill="#7ed1c9" /><circle cx="168" cy="370" r="6" fill="#ff7a9c" />
          <path d="M196 414l8-4 4 6-8 4z" fill="#ffb347" /><path d="M192 416l4 3M208 410l4-2" stroke="#ffb347" strokeWidth="3" />
          <ellipse cx="214" cy="424" rx="5" ry="3.5" fill="#d9b483" /><ellipse cx="104" cy="424" rx="5" ry="3.5" fill="#d9b483" />
        </g>
      )}

      {/* Bu Darya. The key restarts the bounce animation. */}
      <g id="bd" key={boing} className={boing ? "boing" : undefined}>
        <ellipse cx="520" cy="300" rx="122" ry="118" fill="#ff8a73" />
        <g clipPath="url(#body)">
          <ellipse cx="470" cy="340" rx="110" ry="100" fill="#e9684f" />
          <circle cx="600" cy="220" r="9" fill="#ffb3a1" /><circle cx="440" cy="210" r="6" fill="#ffb3a1" /><circle cx="612" cy="300" r="7" fill="#ffb3a1" />
        </g>
        <path d="M560 192Q620 210 636 270" fill="none" stroke="#ffc6b6" strokeWidth="6" strokeLinecap="round" />
        <g fill="none" stroke="#3f9c6b" strokeWidth="7" strokeLinecap="round"><path d="M500 186Q488 160 506 146" /><path d="M522 184Q526 150 546 148" /><path d="M542 188Q566 170 572 150" /></g>
        <ellipse cx="402" cy="330" rx="34" ry="16" fill="#e9684f" transform="rotate(-25 402 330)" />
        <ellipse cx="640" cy="326" rx="34" ry="16" fill="#ff8a73" transform="rotate(25 640 326)" />
        <circle cx="452" cy="304" r="17" fill="#ff5f7a" opacity=".55" /><circle cx="596" cy="300" r="15" fill="#ff5f7a" opacity=".55" />

        {face.arc ? (
          <g fill="none" stroke="#2a1a1a" strokeWidth="6" strokeLinecap="round"><path d="M454 268Q478 238 502 268" /><path d="M546 262Q566 236 586 262" /></g>
        ) : (
          <g>
            <circle cx="478" cy="262" r="30" fill="#fffaf0" /><circle cx="566" cy="256" r="24" fill="#fffaf0" />
            <g transform={`translate(${pu[0]} ${pu[1]})`}><circle cx="478" cy="264" r="13" fill="#1d1414" /><circle cx="483" cy="259" r="4.5" fill="#fff" /></g>
            <g transform={`translate(${-pu[0]} ${pu[1]})`}><circle cx="566" cy="258" r="10" fill="#1d1414" /><circle cx="570" cy="254" r="3.5" fill="#fff" /></g>
            <rect clipPath="url(#eL)" x="440" y="232" width="80" height={lid(0, 60)} fill="#ff9d88" />
            <rect clipPath="url(#eR)" x="536" y="232" width="64" height={lid(1, 48)} fill="#ff9d88" />
            <circle cx="478" cy="262" r="30" fill="none" stroke="#2a1a1a" strokeWidth="3.5" /><circle cx="566" cy="256" r="24" fill="none" stroke="#2a1a1a" strokeWidth="3.5" />
          </g>
        )}
        <path d="M452 222Q476 210 502 220" transform={`translate(0 ${face.br[0]}) rotate(${tilt} 476 216)`} fill="none" stroke="#2a1a1a" strokeWidth="6" strokeLinecap="round" />
        <path d="M546 220Q566 208 588 218" transform={`translate(0 ${face.br[1]}) rotate(${-tilt} 566 214)`} fill="none" stroke="#2a1a1a" strokeWidth="6" strokeLinecap="round" />
        <path d={face.mo} fill="#5a1f1f" stroke="#2a1a1a" strokeWidth="4" strokeLinejoin="round" />
        {face.th && <rect x="508" y="314" width="14" height="13" rx="3" fill="#fffaf0" stroke="#2a1a1a" strokeWidth="2" />}
        {face.to > 0 && <path d={TONGUE[face.to]} fill="#ff5f7a" stroke="#2a1a1a" strokeWidth="2.5" />}

        {has("hat") && (
          <g>
            <path d="M408 214Q420 120 520 116Q620 120 634 214Q520 186 408 214Z" fill="#6d8a6a" />
            <g stroke="#2d3f2c" strokeWidth="2.5" fill="none" opacity=".8"><path d="M440 200L500 122" /><path d="M480 194L548 118" /><path d="M530 190L596 130" /><path d="M450 140L606 206" /><path d="M430 176L560 194" /><path d="M500 122L630 196" /></g>
            <path d="M408 214Q520 186 634 214" fill="none" stroke="#3f9c6b" strokeWidth="8" strokeLinecap="round" />
            <path d="M520 148L526 162L540 162L529 171L533 185L520 177L507 185L511 171L500 162L514 162Z" fill="#ffb347" stroke="#2a1a1a" strokeWidth="2" />
          </g>
        )}
        {face.z && (
          <g id="zz" fill="#f2d49b" fontWeight="800"><text x="640" y="200" fontSize="26">z</text><text x="662" y="176" fontSize="34">Z</text><text x="690" y="146" fontSize="42">Z</text></g>
        )}
      </g>

      {/* front water hides his bottom */}
      <rect y="358" x="300" width="500" height="82" fill="url(#sea)" />
      <path d="M300 360Q340 350 380 360T460 360T540 360T620 360T700 360T800 360" fill="none" stroke="#5fa3b0" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
