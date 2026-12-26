/* ============================================================
   KidOL Original Inline SVG Illustration Library
   100% original, copyright-safe, zero external images or URLs
   ============================================================ */

export const UI_ICONS = {
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.8V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.8"/></svg>`,
  learn: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16a2 2 0 0 0-2-2H4a2 2 0 0 1-2-2z"/><path d="M22 5a2 2 0 0 0-2-2h-6a2 2 0 0 0-2 2v16a2 2 0 0 1 2-2h6a2 2 0 0 0 2-2z"/></svg>`,
  play: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4" fill="currentColor" opacity="0.18"/><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
  notebook: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4h11a2 2 0 0 1 2 2v14l-5-3-5 3V6a2 2 0 0 0-2-2z"/><path d="M6 4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h1"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="#F6B72B" stroke="#945C00" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5-4.8-4.6 6.6-.9z"/></svg>`,
  volume: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.5a9 9 0 0 1 0 13"/></svg>`,
  slow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  bookmark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4h12v17l-6-4-6 4V4z"/></svg>`,
  bookmarkFill: `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M6 4h12v17l-6-4-6 4V4z"/></svg>`,
  back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>`,
  print: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><rect x="4" y="9" width="16" height="8" rx="2"/><path d="M6 17v4h12v-4"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>`,
  refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/></svg>`
};

const ART_BODY = {
  apple: `
    <path d="M50 28 Q52 14 60 10" stroke="#7A4E2D" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M52 24 Q68 12 74 26 Q62 32 52 24Z" fill="#2BB888" stroke="#0E5C42" stroke-width="2.5"/>
    <path d="M50 32 C34 22 16 36 18 58 C20 79 38 90 50 84 C62 90 80 79 82 58 C84 36 66 22 50 32Z" fill="#FF6B57" stroke="#962D1E" stroke-width="3"/>
    <ellipse cx="34" cy="48" rx="6" ry="10" fill="#FFE0D8" opacity="0.65" transform="rotate(-18 34 48)"/>
  `,
  sun: `
    <g stroke="#F6B72B" stroke-width="6" stroke-linecap="round">
      <line x1="50" y1="8" x2="50" y2="20"/><line x1="50" y1="80" x2="50" y2="92"/>
      <line x1="8" y1="50" x2="20" y2="50"/><line x1="80" y1="50" x2="92" y2="50"/>
      <line x1="20" y1="20" x2="28" y2="28"/><line x1="72" y1="72" x2="80" y2="80"/>
      <line x1="80" y1="20" x2="72" y2="28"/><line x1="28" y1="72" x2="20" y2="80"/>
    </g>
    <circle cx="50" cy="50" r="24" fill="#FFD15C" stroke="#B77800" stroke-width="3"/>
    <circle cx="42" cy="47" r="3" fill="#242124"/><circle cx="58" cy="47" r="3" fill="#242124"/>
    <path d="M41 56 Q50 64 59 56" stroke="#242124" stroke-width="3" stroke-linecap="round" fill="none"/>
    <circle cx="35" cy="53" r="4" fill="#FF8C73" opacity="0.6"/><circle cx="65" cy="53" r="4" fill="#FF8C73" opacity="0.6"/>
  `,
  cat: `
    <path d="M26 42 L22 16 L44 30 Z" fill="#F6B72B" stroke="#7A5200" stroke-width="3" stroke-linejoin="round"/>
    <path d="M74 42 L78 16 L56 30 Z" fill="#F6B72B" stroke="#7A5200" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="50" cy="56" rx="30" ry="26" fill="#FFD270" stroke="#7A5200" stroke-width="3"/>
    <circle cx="39" cy="52" r="3.5" fill="#242124"/><circle cx="61" cy="52" r="3.5" fill="#242124"/>
    <path d="M46 60 L54 60 L50 65 Z" fill="#FF725E"/>
    <path d="M42 68 Q50 74 58 68" stroke="#242124" stroke-width="2.6" stroke-linecap="round" fill="none"/>
    <g stroke="#7A5200" stroke-width="2.2" stroke-linecap="round">
      <line x1="16" y1="56" x2="30" y2="59"/><line x1="16" y1="64" x2="30" y2="63"/>
      <line x1="84" y1="56" x2="70" y2="59"/><line x1="84" y1="64" x2="70" y2="63"/>
    </g>
  `,
  dog: `
    <ellipse cx="22" cy="54" rx="11" ry="21" fill="#A66B43" stroke="#5A351E" stroke-width="3" transform="rotate(14 22 54)"/>
    <ellipse cx="78" cy="54" rx="11" ry="21" fill="#A66B43" stroke="#5A351E" stroke-width="3" transform="rotate(-14 78 54)"/>
    <circle cx="50" cy="50" r="28" fill="#D99B66" stroke="#5A351E" stroke-width="3"/>
    <ellipse cx="50" cy="61" rx="16" ry="12" fill="#FFF0DF"/>
    <circle cx="40" cy="46" r="3.6" fill="#242124"/><circle cx="60" cy="46" r="3.6" fill="#242124"/>
    <ellipse cx="50" cy="57" rx="6" ry="4.5" fill="#242124"/>
    <path d="M44 65 Q50 71 56 65" stroke="#242124" stroke-width="2.6" stroke-linecap="round" fill="none"/>
  `,
  bird: `
    <path d="M74 44 L90 48 L74 55 Z" fill="#F6B72B" stroke="#945C00" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M18 62 C22 30 62 20 76 48 C82 68 58 80 34 74 C22 72 14 68 18 62Z" fill="#4F8DF7" stroke="#1A4594" stroke-width="3"/>
    <path d="M36 52 Q52 44 62 60 Q46 70 36 52Z" fill="#9BC0FF" stroke="#1A4594" stroke-width="2.5"/>
    <circle cx="64" cy="44" r="4" fill="#FFFFFF"/><circle cx="65" cy="44" r="2.2" fill="#242124"/>
    <path d="M42 75 L40 87 M54 76 L56 87" stroke="#945C00" stroke-width="3.2" stroke-linecap="round"/>
  `,
  fish: `
    <path d="M22 50 L8 32 L12 50 L8 68 Z" fill="#FF9259" stroke="#962D1E" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="54" cy="50" rx="34" ry="22" fill="#FF725E" stroke="#962D1E" stroke-width="3"/>
    <path d="M44 30 Q54 16 66 30" fill="#F6B72B" stroke="#962D1E" stroke-width="2.5"/>
    <path d="M46 34 Q52 50 46 66" stroke="#FFEAE5" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="72" cy="46" r="4.5" fill="#FFFFFF"/><circle cx="73" cy="46" r="2.4" fill="#242124"/>
    <path d="M84 54 Q78 58 75 56" stroke="#962D1E" stroke-width="2.5" stroke-linecap="round" fill="none"/>
  `,
  boat: `
    <path d="M50 18 L50 62" stroke="#7A4E2D" stroke-width="4" stroke-linecap="round"/>
    <path d="M50 20 L80 56 L50 56 Z" fill="#FFEAE5" stroke="#C63F2C" stroke-width="3" stroke-linejoin="round"/>
    <path d="M48 28 L26 56 L48 56 Z" fill="#E6F0FF" stroke="#265EC4" stroke-width="3" stroke-linejoin="round"/>
    <path d="M16 60 H84 L74 78 H26 Z" fill="#4F8DF7" stroke="#1A4594" stroke-width="3" stroke-linejoin="round"/>
    <path d="M10 82 Q25 74 40 82 T70 82 T92 82" stroke="#265EC4" stroke-width="4" fill="none" stroke-linecap="round"/>
  `,
  tree: `
    <rect x="42" y="54" width="16" height="32" rx="5" fill="#A66B43" stroke="#5A351E" stroke-width="3"/>
    <circle cx="50" cy="36" r="24" fill="#2BB888" stroke="#0E5C42" stroke-width="3"/>
    <circle cx="32" cy="48" r="16" fill="#2BB888" stroke="#0E5C42" stroke-width="3"/>
    <circle cx="68" cy="48" r="16" fill="#2BB888" stroke="#0E5C42" stroke-width="3"/>
    <circle cx="44" cy="32" r="4" fill="#FF725E"/><circle cx="62" cy="42" r="4" fill="#F6B72B"/><circle cx="34" cy="50" r="3.5" fill="#FF725E"/>
  `,
  flower: `
    <path d="M50 52 V88" stroke="#147A58" stroke-width="5" stroke-linecap="round"/>
    <path d="M50 74 Q32 66 28 78 Q42 82 50 74Z" fill="#2BB888" stroke="#0E5C42" stroke-width="2.5"/>
    <circle cx="50" cy="24" r="13" fill="#FF9EB5" stroke="#A63458" stroke-width="2.5"/>
    <circle cx="68" cy="38" r="13" fill="#FF9EB5" stroke="#A63458" stroke-width="2.5"/>
    <circle cx="61" cy="58" r="13" fill="#FF9EB5" stroke="#A63458" stroke-width="2.5"/>
    <circle cx="39" cy="58" r="13" fill="#FF9EB5" stroke="#A63458" stroke-width="2.5"/>
    <circle cx="32" cy="38" r="13" fill="#FF9EB5" stroke="#A63458" stroke-width="2.5"/>
    <circle cx="50" cy="42" r="12" fill="#FFD15C" stroke="#945C00" stroke-width="2.5"/>
  `,
  book: `
    <path d="M12 24 Q31 16 50 28 V78 Q31 66 12 74 Z" fill="#FF725E" stroke="#962D1E" stroke-width="3" stroke-linejoin="round"/>
    <path d="M88 24 Q69 16 50 28 V78 Q69 66 88 74 Z" fill="#2BB888" stroke="#0E5C42" stroke-width="3" stroke-linejoin="round"/>
    <path d="M18 30 Q34 24 46 33 V70 Q34 62 18 68 Z" fill="#FFFBF5"/>
    <path d="M82 30 Q66 24 54 33 V70 Q66 62 82 68 Z" fill="#FFFBF5"/>
    <g stroke="#CBBBA4" stroke-width="3" stroke-linecap="round">
      <line x1="24" y1="42" x2="40" y2="42"/><line x1="24" y1="52" x2="38" y2="52"/>
      <line x1="60" y1="42" x2="76" y2="42"/><line x1="62" y1="52" x2="76" y2="52"/>
    </g>
  `,
  moon: `
    <path d="M62 16 A34 34 0 1 0 84 68 A26 26 0 1 1 62 16 Z" fill="#D5C8FF" stroke="#422C9A" stroke-width="3" stroke-linejoin="round"/>
    <path d="M72 22 L75 29 L82 31 L76 36 L77 43 L71 39 L65 43 L66 36 L60 31 L67 29 Z" fill="#FFD15C" stroke="#945C00" stroke-width="1.8"/>
    <circle cx="42" cy="52" r="2.8" fill="#422C9A"/>
  `,
  cloud: `
    <path d="M26 70 H76 A16 16 0 0 0 74 38 A22 22 0 0 0 32 34 A18 18 0 0 0 26 70 Z" fill="#E6F0FF" stroke="#265EC4" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="42" cy="54" r="2.8" fill="#242124"/><circle cx="60" cy="54" r="2.8" fill="#242124"/>
    <path d="M46 61 Q51 66 56 61" stroke="#242124" stroke-width="2.4" stroke-linecap="round" fill="none"/>
  `,
  rain: `
    <path d="M24 56 H76 A14 14 0 0 0 74 28 A20 20 0 0 0 34 24 A16 16 0 0 0 24 56 Z" fill="#D7E6FF" stroke="#265EC4" stroke-width="3" stroke-linejoin="round"/>
    <g stroke="#4F8DF7" stroke-width="5" stroke-linecap="round">
      <line x1="34" y1="68" x2="29" y2="80"/>
      <line x1="51" y1="68" x2="46" y2="84"/>
      <line x1="68" y1="68" x2="63" y2="80"/>
    </g>
  `,
  star: `
    <path d="M50 10 L61 36 L89 39 L67 57 L74 85 L50 70 L26 85 L33 57 L11 39 L39 36 Z" fill="#FFD15C" stroke="#945C00" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="42" cy="49" r="3" fill="#242124"/><circle cx="58" cy="49" r="3" fill="#242124"/>
    <path d="M44 58 Q50 63 56 58" stroke="#242124" stroke-width="2.5" stroke-linecap="round" fill="none"/>
  `,
  house: `
    <path d="M12 46 L50 16 L88 46" fill="#FF725E" stroke="#962D1E" stroke-width="3.5" stroke-linejoin="round"/>
    <rect x="20" y="46" width="60" height="38" rx="4" fill="#FFF3E0" stroke="#7A5200" stroke-width="3"/>
    <rect x="42" y="58" width="16" height="26" rx="4" fill="#2BB888" stroke="#0E5C42" stroke-width="2.5"/>
    <rect x="26" y="56" width="11" height="11" rx="2" fill="#9BC0FF" stroke="#1A4594" stroke-width="2"/>
    <rect x="63" y="56" width="11" height="11" rx="2" fill="#9BC0FF" stroke="#1A4594" stroke-width="2"/>
  `,
  rainbow: `
    <path d="M12 72 A38 38 0 0 1 88 72" fill="none" stroke="#FF6B57" stroke-width="9" stroke-linecap="round"/>
    <path d="M21 72 A29 29 0 0 1 79 72" fill="none" stroke="#F6B72B" stroke-width="9" stroke-linecap="round"/>
    <path d="M30 72 A20 20 0 0 1 70 72" fill="none" stroke="#2BB888" stroke-width="9" stroke-linecap="round"/>
    <path d="M39 72 A11 11 0 0 1 61 72" fill="none" stroke="#4F8DF7" stroke-width="8" stroke-linecap="round"/>
    <circle cx="16" cy="74" r="10" fill="#FFFFFF" stroke="#E5D9C8" stroke-width="2.5"/>
    <circle cx="84" cy="74" r="10" fill="#FFFFFF" stroke="#E5D9C8" stroke-width="2.5"/>
  `,
  ball: `
    <circle cx="50" cy="50" r="34" fill="#4F8DF7" stroke="#1A4594" stroke-width="3"/>
    <path d="M18 42 Q50 58 82 42" fill="none" stroke="#FFD15C" stroke-width="6"/>
    <path d="M50 16 Q34 50 50 84" fill="none" stroke="#FFEAE5" stroke-width="6"/>
    <circle cx="38" cy="34" r="6" fill="#FFFFFF" opacity="0.45"/>
  `,
  leaf: `
    <path d="M20 80 C20 34 50 16 84 18 C80 56 62 82 20 80Z" fill="#2BB888" stroke="#0E5C42" stroke-width="3" stroke-linejoin="round"/>
    <path d="M22 78 Q50 50 74 26" stroke="#0E5C42" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M40 60 L54 62 M50 48 L48 34 M58 40 L68 42" stroke="#0E5C42" stroke-width="2.2" stroke-linecap="round"/>
  `,
  banana: `
    <path d="M24 26 C26 62 54 80 82 72 C74 84 40 88 20 62 C12 48 16 32 24 26Z" fill="#FFD15C" stroke="#945C00" stroke-width="3" stroke-linejoin="round"/>
    <path d="M22 24 L27 16" stroke="#7A4E2D" stroke-width="4" stroke-linecap="round"/>
    <path d="M30 40 C36 60 54 70 72 68" stroke="#FFF4D6" stroke-width="4" stroke-linecap="round" fill="none"/>
  `,
  car: `
    <path d="M24 52 L34 32 H66 L76 52 Z" fill="#9BC0FF" stroke="#962D1E" stroke-width="3" stroke-linejoin="round"/>
    <rect x="12" y="48" width="76" height="24" rx="10" fill="#FF725E" stroke="#962D1E" stroke-width="3"/>
    <circle cx="30" cy="74" r="10" fill="#242124"/><circle cx="30" cy="74" r="4.5" fill="#E5D9C8"/>
    <circle cx="70" cy="74" r="10" fill="#242124"/><circle cx="70" cy="74" r="4.5" fill="#E5D9C8"/>
    <circle cx="80" cy="59" r="4" fill="#FFD15C"/>
  `,
  heart: `
    <path d="M50 84 C20 64 12 44 18 30 C24 16 42 16 50 30 C58 16 76 16 82 30 C88 44 80 64 50 84Z" fill="#FF6B57" stroke="#962D1E" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="34" cy="34" rx="5" ry="9" fill="#FFE0D8" opacity="0.65" transform="rotate(-24 34 34)"/>
  `,
  clock: `
    <circle cx="50" cy="50" r="34" fill="#FFFBF5" stroke="#265EC4" stroke-width="5"/>
    <line x1="50" y1="50" x2="50" y2="28" stroke="#242124" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="50" y1="50" x2="66" y2="54" stroke="#C63F2C" stroke-width="4" stroke-linecap="round"/>
    <circle cx="50" cy="50" r="4" fill="#242124"/>
    <g fill="#265EC4"><circle cx="50" cy="21" r="2.2"/><circle cx="50" cy="79" r="2.2"/><circle cx="21" cy="50" r="2.2"/><circle cx="79" cy="50" r="2.2"/></g>
  `,
  music: `
    <path d="M40 70 V26 L76 18 V62" fill="none" stroke="#5B41C7" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
    <ellipse cx="31" cy="72" rx="11" ry="8" fill="#846CEB" stroke="#422C9A" stroke-width="2.5"/>
    <ellipse cx="67" cy="64" rx="11" ry="8" fill="#846CEB" stroke="#422C9A" stroke-width="2.5"/>
    <circle cx="22" cy="28" r="4" fill="#F6B72B"/><circle cx="84" cy="38" r="3.5" fill="#FF725E"/>
  `,
  planet: `
    <ellipse cx="50" cy="52" rx="44" ry="12" fill="none" stroke="#F6B72B" stroke-width="6" transform="rotate(-18 50 52)"/>
    <circle cx="50" cy="50" r="24" fill="#846CEB" stroke="#422C9A" stroke-width="3"/>
    <path d="M12 64 Q50 58 88 38" fill="none" stroke="#FFD15C" stroke-width="5" stroke-linecap="round"/>
    <circle cx="40" cy="40" r="5" fill="#D5C8FF" opacity="0.55"/>
  `,
  smile: `
    <circle cx="50" cy="50" r="34" fill="#FFD15C" stroke="#945C00" stroke-width="3"/>
    <circle cx="38" cy="43" r="4" fill="#242124"/><circle cx="62" cy="43" r="4" fill="#242124"/>
    <path d="M32 56 Q50 74 68 56" stroke="#242124" stroke-width="4" stroke-linecap="round" fill="none"/>
    <circle cx="28" cy="54" r="5" fill="#FF8C73" opacity="0.55"/><circle cx="72" cy="54" r="5" fill="#FF8C73" opacity="0.55"/>
  `,
  cup: `
    <path d="M70 40 H78 A10 10 0 0 1 78 62 H70" fill="none" stroke="#C63F2C" stroke-width="5" stroke-linecap="round"/>
    <path d="M24 34 H72 V64 A18 18 0 0 1 54 82 H42 A18 18 0 0 1 24 64 Z" fill="#FF725E" stroke="#962D1E" stroke-width="3"/>
    <path d="M38 22 Q42 14 38 10 M52 22 Q56 14 52 10" stroke="#CBBBA4" stroke-width="3" stroke-linecap="round" fill="none"/>
  `,
  pencil: `
    <g transform="rotate(-40 50 50)">
      <rect x="38" y="18" width="24" height="52" rx="4" fill="#FFD15C" stroke="#945C00" stroke-width="3"/>
      <rect x="38" y="12" width="24" height="12" rx="4" fill="#FF9EB5" stroke="#A63458" stroke-width="2.5"/>
      <path d="M38 70 L50 88 L62 70 Z" fill="#FFF0DF" stroke="#945C00" stroke-width="3" stroke-linejoin="round"/>
      <path d="M46 82 L50 88 L54 82 Z" fill="#242124"/>
    </g>
  `,
  shell: `
    <path d="M50 82 L14 50 Q24 18 50 18 Q76 18 86 50 Z" fill="#FFC4B5" stroke="#962D1E" stroke-width="3" stroke-linejoin="round"/>
    <path d="M50 82 V18 M50 82 L32 24 M50 82 L68 24 M50 82 L22 38 M50 82 L78 38" stroke="#962D1E" stroke-width="2" opacity="0.5"/>
  `,
  compass: `
    <circle cx="50" cy="52" r="32" fill="#FFFBF5" stroke="#945C00" stroke-width="4.5"/>
    <circle cx="50" cy="14" r="6" fill="none" stroke="#945C00" stroke-width="3.5"/>
    <path d="M50 26 L58 52 L50 48 L42 52 Z" fill="#C63F2C"/>
    <path d="M50 78 L58 52 L50 56 L42 52 Z" fill="#265EC4"/>
    <circle cx="50" cy="52" r="4" fill="#242124"/>
  `,
  kite: `
    <path d="M50 12 L80 42 L50 74 L20 42 Z" fill="#FF725E" stroke="#962D1E" stroke-width="3" stroke-linejoin="round"/>
    <path d="M50 12 L80 42 L50 42 Z" fill="#FFD15C"/>
    <path d="M20 42 L50 42 L50 74 Z" fill="#4F8DF7"/>
    <line x1="50" y1="12" x2="50" y2="74" stroke="#962D1E" stroke-width="2.2"/>
    <line x1="20" y1="42" x2="80" y2="42" stroke="#962D1E" stroke-width="2.2"/>
    <path d="M50 74 Q42 84 56 90" fill="none" stroke="#534C52" stroke-width="2.8" stroke-linecap="round"/>
  `,
  bread: `
    <path d="M16 54 A16 16 0 0 1 30 30 Q50 18 70 30 A16 16 0 0 1 84 54 V78 A6 6 0 0 1 78 84 H22 A6 6 0 0 1 16 78 Z" fill="#E3A556" stroke="#7A4E2D" stroke-width="3"/>
    <path d="M28 50 Q38 42 46 50 M54 50 Q64 42 72 50" stroke="#FFF0DF" stroke-width="4" stroke-linecap="round" fill="none"/>
  `,
  seed: `
    <path d="M50 86 V44" stroke="#147A58" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M50 56 Q26 48 26 30 Q44 30 50 50Z" fill="#2BB888" stroke="#0E5C42" stroke-width="2.5"/>
    <path d="M50 48 Q74 40 74 22 Q56 22 50 42Z" fill="#2BB888" stroke="#0E5C42" stroke-width="2.5"/>
    <ellipse cx="50" cy="84" rx="28" ry="8" fill="#A66B43"/>
  `,
  turtle: `
    <circle cx="80" cy="48" r="10" fill="#2BB888" stroke="#0E5C42" stroke-width="2.5"/>
    <circle cx="83" cy="46" r="2" fill="#242124"/>
    <ellipse cx="28" cy="68" rx="9" ry="6" fill="#2BB888" stroke="#0E5C42" stroke-width="2.5"/>
    <ellipse cx="64" cy="68" rx="9" ry="6" fill="#2BB888" stroke="#0E5C42" stroke-width="2.5"/>
    <path d="M16 62 A30 30 0 0 1 76 62 Z" fill="#147A58" stroke="#0E5C42" stroke-width="3"/>
    <path d="M30 46 Q46 38 62 46 M46 34 V60" stroke="#9AD9BE" stroke-width="2.5" fill="none"/>
  `,
  train: `
    <rect x="14" y="34" width="72" height="36" rx="10" fill="#4F8DF7" stroke="#1A4594" stroke-width="3"/>
    <rect x="16" y="20" width="24" height="18" rx="5" fill="#FF725E" stroke="#962D1E" stroke-width="2.5"/>
    <rect x="64" y="22" width="12" height="14" rx="3" fill="#242124"/>
    <rect x="22" y="42" width="18" height="14" rx="3" fill="#E6F0FF"/>
    <rect x="46" y="42" width="18" height="14" rx="3" fill="#E6F0FF"/>
    <circle cx="28" cy="74" r="9" fill="#242124"/><circle cx="52" cy="74" r="9" fill="#242124"/><circle cx="74" cy="74" r="9" fill="#242124"/>
  `,
  globe: `
    <circle cx="50" cy="50" r="34" fill="#4F8DF7" stroke="#1A4594" stroke-width="3"/>
    <path d="M26 36 Q38 28 48 38 Q42 54 30 52 Z" fill="#2BB888"/>
    <path d="M56 30 Q72 28 76 44 Q64 56 54 46 Z" fill="#2BB888"/>
    <path d="M46 60 Q62 56 66 72 Q52 80 42 72 Z" fill="#2BB888"/>
  `
};

ART_BODY.sparkle_star = ART_BODY.star;
ART_BODY.gentle_cloud = ART_BODY.cloud;

export function renderBrandMark(size = 38) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 512 512" aria-hidden="true" style="display:block;flex-shrink:0;border-radius:11px;">
    <rect width="512" height="512" rx="112" fill="#FFE7D6"/>
    <circle cx="388" cy="122" r="46" fill="#F6B72B"/>
    <path d="M108 214 Q182 186 256 218 L256 364 Q182 332 108 358 Z" fill="#C63F2C" stroke="#962D1E" stroke-width="10" stroke-linejoin="round"/>
    <path d="M404 214 Q330 186 256 218 L256 364 Q330 332 404 358 Z" fill="#147A58" stroke="#0E5C42" stroke-width="10" stroke-linejoin="round"/>
    <path d="M128 232 Q186 210 246 234 L246 342 Q186 318 128 338 Z" fill="#FFFBF5"/>
    <path d="M384 232 Q326 210 266 234 L266 342 Q326 318 384 338 Z" fill="#FFFBF5"/>
    <path d="M256 102 L274 146 L320 150 L285 180 L296 226 L256 200 L216 226 L227 180 L192 150 L238 146 Z" fill="#F6B72B" stroke="#945C00" stroke-width="8" stroke-linejoin="round"/>
  </svg>`;
}

export function renderArt(artId, label = "") {
  const body = ART_BODY[artId] || ART_BODY.star;
  const aria = label ? `role="img" aria-label="${escapeAttr(label)}"` : `aria-hidden="true"`;
  return `<svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" ${aria}>${body}</svg>`;
}

export function renderHeroBanner() {
  return `
  <svg width="100%" height="100%" viewBox="0 0 360 220" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Sunny storybook garden with rainbow, tree, book, and friendly stars">
    <rect width="360" height="220" rx="22" fill="#FFF3E0"/>
    <circle cx="290" cy="54" r="30" fill="#FFD15C"/>
    <path d="M36 168 A120 110 0 0 1 268 168" fill="none" stroke="#FF725E" stroke-width="14" opacity="0.9"/>
    <path d="M52 168 A104 94 0 0 1 252 168" fill="none" stroke="#F6B72B" stroke-width="14" opacity="0.9"/>
    <path d="M68 168 A88 78 0 0 1 236 168" fill="none" stroke="#2BB888" stroke-width="14" opacity="0.9"/>
    <path d="M84 168 A72 62 0 0 1 220 168" fill="none" stroke="#4F8DF7" stroke-width="12" opacity="0.9"/>
    <path d="M44 76 H98 A12 12 0 0 0 96 52 A16 16 0 0 0 64 48 A14 14 0 0 0 44 76 Z" fill="#FFFFFF"/>
    <path d="M238 96 H298 A12 12 0 0 0 296 72 A15 15 0 0 0 264 68 A13 13 0 0 0 238 96 Z" fill="#FFFFFF"/>
    <path d="M0 168 Q90 128 190 168 T360 156 V220 H0 Z" fill="#A6E4CA"/>
    <path d="M0 184 Q120 148 250 188 T360 176 V220 H0 Z" fill="#2BB888"/>
    <rect x="44" y="128" width="14" height="36" rx="4" fill="#A66B43"/>
    <circle cx="51" cy="112" r="24" fill="#147A58"/>
    <circle cx="38" cy="122" r="14" fill="#2BB888"/>
    <circle cx="64" cy="122" r="14" fill="#2BB888"/>
    <path d="M124 128 Q152 114 180 130 V184 Q152 168 124 182 Z" fill="#C63F2C" stroke="#962D1E" stroke-width="4" stroke-linejoin="round"/>
    <path d="M236 128 Q208 114 180 130 V184 Q208 168 236 182 Z" fill="#265EC4" stroke="#1A4594" stroke-width="4" stroke-linejoin="round"/>
    <path d="M132 134 Q155 124 176 136 V174 Q155 164 132 174 Z" fill="#FFFBF5"/>
    <path d="M228 134 Q205 124 184 136 V174 Q205 164 228 174 Z" fill="#FFFBF5"/>
    <path d="M180 78 L188 98 L210 100 L193 114 L198 135 L180 123 L162 135 L167 114 L150 100 L172 98 Z" fill="#FFD15C" stroke="#945C00" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="298" cy="176" r="8" fill="#FF9EB5"/><circle cx="298" cy="176" r="3" fill="#FFD15C"/>
    <circle cx="322" cy="186" r="6" fill="#FFFFFF"/><circle cx="322" cy="186" r="2.5" fill="#FFD15C"/>
    <circle cx="94" cy="186" r="7" fill="#FFD15C"/><circle cx="94" cy="186" r="3" fill="#FF725E"/>
  </svg>`;
}

export function renderWorldArt(ageMode) {
  if (ageMode === "explorers") {
    return `
    <svg width="100%" height="100%" viewBox="0 0 220 136" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="220" height="136" fill="#FFEAE5"/>
      <circle cx="176" cy="36" r="22" fill="#FFD15C"/>
      <path d="M0 108 Q64 78 128 106 T220 96 V136 H0 Z" fill="#FFC4B5"/>
      <g transform="translate(22 26) scale(0.84)">${ART_BODY.cat}</g>
      <g transform="translate(108 32) scale(0.76)">${ART_BODY.apple}</g>
    </svg>`;
  }
  if (ageMode === "builders") {
    return `
    <svg width="100%" height="100%" viewBox="0 0 220 136" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="220" height="136" fill="#E2F6EE"/>
      <path d="M0 108 Q70 80 140 108 T220 98 V136 H0 Z" fill="#B6E8D3"/>
      <g transform="translate(18 24) scale(0.86)">${ART_BODY.book}</g>
      <g transform="translate(114 24) scale(0.78)">${ART_BODY.pencil}</g>
    </svg>`;
  }
  return `
  <svg width="100%" height="100%" viewBox="0 0 220 136" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="220" height="136" fill="#EEEBFF"/>
    <circle cx="38" cy="28" r="5" fill="#FFD15C"/><circle cx="190" cy="30" r="4" fill="#FFD15C"/><circle cx="114" cy="18" r="3.5" fill="#FFFFFF"/>
    <g transform="translate(16 18) scale(0.92)">${ART_BODY.planet}</g>
    <g transform="translate(116 26) scale(0.78)">${ART_BODY.compass}</g>
  </svg>`;
}

function escapeAttr(str) {
  return String(str).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}
