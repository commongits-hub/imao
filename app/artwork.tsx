// Reuse the same drawings at screen size and in the square PNG.
const ink = '#191713';
const sun = '#ffda36';
export const sky = '#92d5ff';

function Lettering() {
  return (
    <symbol id="wordmark" viewBox="0 0 900 355">
      <path id="arch" d="M60 105Q450 -42 840 105" fill="none" />
      <text className="expansion" fill={ink} fontFamily="Fredoka, sans-serif" fontSize="26" letterSpacing="3.5" fontWeight="650" textAnchor="middle">
        <textPath href="#arch" startOffset="50%">IN MY ALPHA OPINION</textPath>
      </text>
      <g className="rays" fill="none" stroke={ink} strokeWidth="4.5" strokeLinecap="round">
        <path d="M242 39L220 31M238 49L204 51M242 58L224 67" />
        <path d="M658 39L679 28M662 49L694 49M658 58L679 66" />
      </g>
      <defs>
        <path id="letter-i" d="M25 123 Q12 126 16 149 L25 187 Q28 199 43 196 L73 190 L90 269 L62 275 Q46 278 50 295 L59 330 Q62 344 79 340 Q155 321 223 309 Q235 307 232 288 L224 252 Q222 239 205 242 L177 246 L162 170 L193 163 Q205 160 202 146 L195 107 Q193 90 174 94 Q96 104 25 123Z"/>
        <path id="letter-m" d="M206 107 Q204 88 221 85 L289 74 Q307 71 314 87 L346 149 L372 78 Q377 63 392 63 L454 62 Q472 61 473 81 L484 263 Q486 284 466 284 L407 285 Q391 286 391 271 L389 204 L368 252 Q362 263 353 264 L342 265 Q328 267 322 255 L295 211 L302 279 Q303 292 288 294 L242 302 Q222 305 220 283Z"/>
        <path id="letter-a" fillRule="evenodd" d="M461 259 L544 78 Q550 64 568 65 L649 72 Q665 73 668 90 L707 282 Q712 307 691 304 L628 297 Q613 296 612 280 L610 260 L555 255 L546 275 Q541 288 528 287 L476 284 Q451 283 461 259 Z M575 202 L609 205 L602 138 Z"/>
        <path id="letter-o" fillRule="evenodd" d="M786 99 C862 110 902 159 883 239 C866 316 823 350 751 334 C678 318 647 268 664 199 C682 120 720 88 786 99 Z M779 172 C755 168 750 190 745 213 C737 246 741 259 758 263 C781 268 788 249 795 220 C801 194 802 176 779 172 Z"/>
        <g id="letters" stroke={ink} strokeLinejoin="round" strokeWidth="7.5">
          <use href="#letter-i" />
          <use href="#letter-m" />
          <use href="#letter-a" />
          <use href="#letter-o" />
        </g>
      </defs>
      <use href="#letters" fill={ink} transform="translate(5 9)"/>
      <use href="#letters" fill={sun} />
      <g stroke="#fff6b2" strokeWidth="9" strokeLinecap="round" fill="none">
        <path d="M34 153L31 140 Q30 137 37 135 L88 125 M104 122L110 121"/>
        <path d="M224 140L221 106 Q220 100 227 99 L260 93"/>
        <path d="M385 88L388 81Q389 78 397 78L417 78" />
        <path d="M538 125L556 87 Q558 80 566 80 L586 82"/>
        <path d="M707 143 Q730 108 783 114 M802 118L809 120" />
      </g>
    </symbol>
  );
}

function Pup() {
  return (
    <symbol id="pup" viewBox="0 0 1254 1254">
      <defs>
        {/* Follow the white margin around the fur like a die-cut sticker. */}
        <path id="cutline" d="M82 1270 Q50 1170 77 1021 Q80 896 131 764 Q110 674 136 576 Q19 479 160 343 Q179 322 205 262 Q223 208 294 180 Q467 6 662 15 Q841 15 978 161 Q1048 219 1102 326 C1119 360 1270 458 1135 608 Q1150 701 1128 778 Q1204 969 1178 1270Z"/>
        <clipPath id="pup-crop"><use href="#cutline" /></clipPath>
      </defs>
      <use href="#cutline" fill="white" stroke={ink} strokeWidth="15" />
      <image href="/imao-dog.png" width="1254" height="1254" clipPath="url(#pup-crop)" />
    </symbol>
  );
}

function Sky() {
  return (
    <>
      <symbol id="cloud" viewBox="0 0 235 88">
        <path fill="#fffef6" d="M5 71 Q7 57 41 58 C30 41 51 22 76 36 C86 -7 166 -14 165 41 C181 24 209 37 200 57 C224 54 239 67 226 72 C201 80 5 86 5 71Z"/>
      </symbol>
      <symbol id="bank-left" viewBox="0 0 550 420">
        <path fill="#fffef6" d="M-2 7C76 -10 144 35 132 117C167 96 234 124 230 184C304 153 403 216 377 300 Q467 279 495 360 Q524 353 553 374 V421H-2Z"/>
        <path fill="#d9f1ff" d="M-2 245 Q75 202 137 283 C184 250 266 272 268 351 Q320 329 346 369 Q427 368 449 421 H-2Z"/>
        <path fill="#fffef6" d="M-2 296 Q72 257 120 333 C197 306 230 342 236 385 Q300 365 331 421 H-2Z" />
      </symbol>
      <symbol id="bank-right" viewBox="0 0 550 420">
        <path fill="#fffef6" d="M552 2C455 4 420 56 437 114C370 80 307 140 327 204C272 171 201 223 209 276 Q156 239 118 306 Q34 306 -3 406 V422H552Z"/>
        <path fill="#d9f1ff" d="M552 216C494 205 427 236 428 306Q398 279 353 307 Q270 287 261 375 Q181 352 137 422H552Z"/>
        <path fill="#fffef6" d="M552 259C507 248 462 305 476 345 Q395 319 379 366 Q303 359 291 422H552Z"/>
      </symbol>
      <symbol id="spark" viewBox="0 0 66 80">
        <path d="M32 4Q36 3 37 11C41 33 44 34 61 39 Q66 42 59 44 Q39 47 36 72 Q34 79 31 72C25 48 25 50 6 43 Q1 41 6 38C28 31 25 32 30 10Z" fill={sun} stroke={ink} strokeLinejoin="round" strokeWidth="4.5"/>
      </symbol>
      <symbol id="flourish" viewBox="0 0 74 74">
        <path fill={ink} d="M64 49Q55 44 36 11C32 2 46 -2 50 7L68 46Q69 53 64 49ZM49 61L9 44C-1 38 5 26 16 31L52 56Q55 63 49 61Z"/>
      </symbol>
      <symbol id="loop" viewBox="0 0 190 100">
        <path d="M7 5C22 58 121 81 102 36 C85 2 35 85 179 78 M153 57Q165 70 182 78 Q166 84 152 93" stroke={ink} strokeWidth="5.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </symbol>
    </>
  );
}

export type Caption = { left: string[]; right: string[] };

function Handwriting({ side, lines }: { side: 'left' | 'right'; lines: string[] }) {
  const longest = Math.max(...lines.map(line => line.length));
  const size = Math.min(66, 640 / longest);
  const first = 94 - (lines.length - 1) * size * 0.48;
  return (
    <symbol id={side} viewBox="0 0 360 190">
      <g fontFamily="'Gochi Hand', cursive" fontSize={size} fill={ink} stroke={ink} strokeWidth="1.15" paintOrder="stroke" textAnchor="middle">
        {lines.map((line, index) => (
          <text key={line} x="180" y={first + index * size * 0.96}>{line}</text>
        ))}
      </g>
      {side === 'right' && (
        <path d="M61 10 Q162 -12 300 6 Q168 2 102 19 Q132 15 212 16" transform={'translate(0 ' + (first + (lines.length - 1) * size * 0.96 + 23) + ')'} stroke={ink} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5.5"/>
      )}
    </symbol>
  );
}

export function Artwork({ caption }: { caption: Caption }) {
  return (
    <svg className="definitions" width="0" height="0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <Lettering />
        <Pup />
        <Sky />
        <Handwriting side="left" lines={caption.left} />
        <Handwriting side="right" lines={caption.right} />
      </defs>
    </svg>
  );
}

export function Drawing({ name, className = name }: { name: string; className?: string }) {
  return (
    <svg className={'drawing ' + className} aria-hidden="true">
      <use href={'#' + name} width="100%" height="100%" />
    </svg>
  );
}
