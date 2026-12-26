import React from 'react';
import {
  BRAND_MARK_IMAGE,
  isFullSceneImage,
  WATERCOLOR_BY_ART_ID,
  WATERCOLOR_HERO,
  WATERCOLOR_WORLDS,
} from './watercolor';

// 100% original, copyright-safe, commercial-use-free KidOL illustration library.
// Uses hand-painted watercolor/gouache storybook paintings whenever available,
// with original vector SVG icons as crisp fallback symbols.

export const ART_BODY: Record<string, string> = {
  apple: `
    <path d="M50 28 Q52 14 60 10" stroke="#7A4E2D" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M52 24 Q68 12 74 26 Q62 32 52 24Z" fill="#2BB888" stroke="#0E5C42" stroke-width="2.5"/>
    <path d="M50 32 C34 22 16 36 18 58 C20 79 38 90 50 84 C62 90 80 79 82 58 C84 36 66 22 50 32Z" fill="#FF6B57" stroke="#962D1E" stroke-width="3"/>
    <ellipse cx="34" cy="48" rx="6" ry="10" fill="#FFE0D8" opacity="0.65" transform="rotate(-18 34 48)"/>`,
  ant: `
    <g stroke="#6B1B12" stroke-width="3" stroke-linecap="round">
      <line x1="36" y1="58" x2="22" y2="70"/><line x1="48" y1="60" x2="46" y2="78"/><line x1="60" y1="58" x2="72" y2="72"/>
      <line x1="68" y1="36" x2="78" y2="20"/><line x1="62" y1="36" x2="66" y2="18"/>
    </g>
    <ellipse cx="28" cy="54" rx="14" ry="11" fill="#C63F2C" stroke="#6B1B12" stroke-width="3"/>
    <circle cx="48" cy="52" r="10" fill="#E05542" stroke="#6B1B12" stroke-width="3"/>
    <circle cx="66" cy="44" r="13" fill="#FF725E" stroke="#6B1B12" stroke-width="3"/>
    <circle cx="71" cy="42" r="2.6" fill="#242124"/><path d="M64 49 Q69 53 74 49" stroke="#242124" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
  bear: `
    <circle cx="28" cy="28" r="12" fill="#A66B43" stroke="#5A351E" stroke-width="3"/><circle cx="28" cy="28" r="6" fill="#E8C29E"/>
    <circle cx="72" cy="28" r="12" fill="#A66B43" stroke="#5A351E" stroke-width="3"/><circle cx="72" cy="28" r="6" fill="#E8C29E"/>
    <circle cx="50" cy="54" r="30" fill="#C4875A" stroke="#5A351E" stroke-width="3"/>
    <ellipse cx="50" cy="64" rx="15" ry="11" fill="#F2D9BE"/>
    <circle cx="40" cy="48" r="3.4" fill="#242124"/><circle cx="60" cy="48" r="3.4" fill="#242124"/>
    <ellipse cx="50" cy="59" rx="6" ry="4.5" fill="#4A2B18"/>
    <path d="M44 67 Q50 72 56 67" stroke="#4A2B18" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  duck: `
    <path d="M74 44 L90 48 L74 56 Z" fill="#FF9259" stroke="#962D1E" stroke-width="2.5" stroke-linejoin="round"/>
    <ellipse cx="44" cy="64" rx="28" ry="19" fill="#FFD15C" stroke="#945C00" stroke-width="3"/>
    <circle cx="60" cy="42" r="17" fill="#FFE07A" stroke="#945C00" stroke-width="3"/>
    <path d="M26 60 Q40 50 54 62 Q40 74 26 60Z" fill="#F6B72B" stroke="#945C00" stroke-width="2.5"/>
    <circle cx="65" cy="39" r="3" fill="#242124"/>
    <path d="M12 82 Q30 76 50 82 T88 82" stroke="#4F8DF7" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  egg: `
    <path d="M50 14 C30 14 20 44 20 62 C20 80 33 88 50 88 C67 88 80 80 80 62 C80 44 70 14 50 14Z" fill="#FFF8EB" stroke="#CBBBA4" stroke-width="3"/>
    <circle cx="38" cy="46" r="6" fill="#FFD15C"/><circle cx="62" cy="62" r="7" fill="#2BB888"/><circle cx="42" cy="70" r="5" fill="#FF9EB5"/>
    <path d="M24 52 Q36 44 50 52 T76 52" stroke="#4F8DF7" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  frog: `
    <circle cx="32" cy="30" r="11" fill="#2BB888" stroke="#0E5C42" stroke-width="3"/>
    <circle cx="68" cy="30" r="11" fill="#2BB888" stroke="#0E5C42" stroke-width="3"/>
    <circle cx="32" cy="29" r="5" fill="#FFFFFF"/><circle cx="33" cy="29" r="2.6" fill="#242124"/>
    <circle cx="68" cy="29" r="5" fill="#FFFFFF"/><circle cx="67" cy="29" r="2.6" fill="#242124"/>
    <ellipse cx="50" cy="58" rx="34" ry="26" fill="#2BB888" stroke="#0E5C42" stroke-width="3"/>
    <ellipse cx="50" cy="69" rx="22" ry="12" fill="#B5F0D8"/>
    <path d="M32 58 Q50 72 68 58" stroke="#0E5C42" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="28" cy="54" r="4" fill="#FF9EB5" opacity="0.65"/><circle cx="72" cy="54" r="4" fill="#FF9EB5" opacity="0.65"/>`,
  grapes: `
    <path d="M50 22 Q54 10 64 12" stroke="#7A4E2D" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M50 22 Q32 14 26 26 Q40 30 50 22Z" fill="#2BB888" stroke="#0E5C42" stroke-width="2.5"/>
    <circle cx="38" cy="38" r="11" fill="#846CEB" stroke="#422C9A" stroke-width="2.5"/>
    <circle cx="62" cy="38" r="11" fill="#846CEB" stroke="#422C9A" stroke-width="2.5"/>
    <circle cx="50" cy="40" r="11" fill="#9A84F5" stroke="#422C9A" stroke-width="2.5"/>
    <circle cx="40" cy="56" r="11" fill="#846CEB" stroke="#422C9A" stroke-width="2.5"/>
    <circle cx="60" cy="56" r="11" fill="#846CEB" stroke="#422C9A" stroke-width="2.5"/>
    <circle cx="50" cy="72" r="11" fill="#9A84F5" stroke="#422C9A" stroke-width="2.5"/>`,
  igloo: `
    <path d="M12 76 A38 40 0 0 1 88 76 Z" fill="#E8F4FF" stroke="#265EC4" stroke-width="3"/>
    <path d="M38 76 V56 A12 12 0 0 1 62 56 V76 Z" fill="#9BC0FF" stroke="#1A4594" stroke-width="3"/>
    <path d="M18 58 H82 M26 44 H74 M50 36 V44 M32 44 V58 M68 44 V58" stroke="#7AAAE8" stroke-width="2" fill="none"/>
    <line x1="8" y1="76" x2="92" y2="76" stroke="#265EC4" stroke-width="4" stroke-linecap="round"/>`,
  jelly: `
    <path d="M22 48 A28 28 0 0 1 78 48 Z" fill="#C9B8FF" stroke="#422C9A" stroke-width="3"/>
    <g stroke="#846CEB" stroke-width="4.5" fill="none" stroke-linecap="round">
      <path d="M28 50 Q24 66 30 82"/><path d="M42 50 Q38 68 46 84"/><path d="M58 50 Q62 68 54 84"/><path d="M72 50 Q76 66 70 82"/>
    </g>
    <circle cx="40" cy="36" r="3" fill="#242124"/><circle cx="60" cy="36" r="3" fill="#242124"/>
    <path d="M45 42 Q50 46 55 42" stroke="#422C9A" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
  lion: `
    <circle cx="50" cy="50" r="36" fill="#E8922E" stroke="#7A4200" stroke-width="3"/>
    <circle cx="50" cy="52" r="24" fill="#FFD15C" stroke="#7A4200" stroke-width="2.5"/>
    <circle cx="40" cy="48" r="3.2" fill="#242124"/><circle cx="60" cy="48" r="3.2" fill="#242124"/>
    <path d="M45 56 L55 56 L50 61 Z" fill="#7A4200"/>
    <path d="M42 64 Q50 70 58 64" stroke="#7A4200" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  nest: `
    <ellipse cx="40" cy="48" rx="10" ry="12" fill="#9BC0FF" stroke="#1A4594" stroke-width="2.5"/>
    <ellipse cx="58" cy="46" rx="10" ry="12" fill="#B5F0D8" stroke="#0E5C42" stroke-width="2.5"/>
    <path d="M12 56 Q50 96 88 56 Q50 66 12 56Z" fill="#A66B43" stroke="#5A351E" stroke-width="3"/>
    <path d="M22 64 Q50 78 78 64" stroke="#D99B66" stroke-width="3" fill="none"/>`,
  owl: `
    <path d="M28 32 L22 14 L42 26 Z" fill="#8C5A3C" stroke="#4A2B18" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M72 32 L78 14 L58 26 Z" fill="#8C5A3C" stroke="#4A2B18" stroke-width="2.5" stroke-linejoin="round"/>
    <ellipse cx="50" cy="54" rx="28" ry="30" fill="#B37A54" stroke="#4A2B18" stroke-width="3"/>
    <circle cx="38" cy="44" r="11" fill="#FFF8EB" stroke="#4A2B18" stroke-width="2.5"/>
    <circle cx="62" cy="44" r="11" fill="#FFF8EB" stroke="#4A2B18" stroke-width="2.5"/>
    <circle cx="39" cy="44" r="4.5" fill="#242124"/><circle cx="61" cy="44" r="4.5" fill="#242124"/>
    <path d="M45 52 L55 52 L50 61 Z" fill="#F6B72B" stroke="#945C00" stroke-width="2"/>`,
  pig: `
    <path d="M24 38 L18 18 L38 28 Z" fill="#FFA8BA" stroke="#9C3852" stroke-width="3" stroke-linejoin="round"/>
    <path d="M76 38 L82 18 L62 28 Z" fill="#FFA8BA" stroke="#9C3852" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="50" cy="54" r="30" fill="#FFC2CF" stroke="#9C3852" stroke-width="3"/>
    <ellipse cx="50" cy="60" rx="14" ry="10" fill="#FF96AC" stroke="#9C3852" stroke-width="2.5"/>
    <circle cx="45" cy="60" r="2.6" fill="#6E1E34"/><circle cx="55" cy="60" r="2.6" fill="#6E1E34"/>
    <circle cx="37" cy="46" r="3.4" fill="#242124"/><circle cx="63" cy="46" r="3.4" fill="#242124"/>`,
  crown: `
    <path d="M16 74 L12 34 L34 50 L50 20 L66 50 L88 34 L84 74 Z" fill="#FFD15C" stroke="#945C00" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="32" cy="62" r="5" fill="#FF6B57"/><circle cx="50" cy="58" r="6" fill="#4F8DF7"/><circle cx="68" cy="62" r="5" fill="#2BB888"/>
    <rect x="16" y="72" width="68" height="10" rx="4" fill="#F6B72B" stroke="#945C00" stroke-width="2.5"/>`,
  rabbit: `
    <ellipse cx="38" cy="28" rx="9" ry="20" fill="#FFF8EB" stroke="#9E8C7A" stroke-width="3" transform="rotate(-10 38 28)"/>
    <ellipse cx="62" cy="28" rx="9" ry="20" fill="#FFF8EB" stroke="#9E8C7A" stroke-width="3" transform="rotate(10 62 28)"/>
    <ellipse cx="38" cy="28" rx="4" ry="12" fill="#FFC2CF" transform="rotate(-10 38 28)"/>
    <ellipse cx="62" cy="28" rx="4" ry="12" fill="#FFC2CF" transform="rotate(10 62 28)"/>
    <circle cx="50" cy="60" r="26" fill="#FFF8EB" stroke="#9E8C7A" stroke-width="3"/>
    <circle cx="40" cy="56" r="3.2" fill="#242124"/><circle cx="60" cy="56" r="3.2" fill="#242124"/>
    <path d="M46 64 L54 64 L50 69 Z" fill="#FF8AA3"/>`,
  tiger: `
    <circle cx="26" cy="30" r="11" fill="#FF9238" stroke="#8A3F00" stroke-width="3"/>
    <circle cx="74" cy="30" r="11" fill="#FF9238" stroke="#8A3F00" stroke-width="3"/>
    <circle cx="50" cy="54" r="30" fill="#FFA454" stroke="#8A3F00" stroke-width="3"/>
    <g stroke="#242124" stroke-width="4" stroke-linecap="round">
      <line x1="50" y1="26" x2="50" y2="36"/><line x1="26" y1="54" x2="36" y2="54"/><line x1="74" y1="54" x2="64" y2="54"/>
    </g>
    <circle cx="40" cy="50" r="3.4" fill="#242124"/><circle cx="60" cy="50" r="3.4" fill="#242124"/>
    <path d="M45 60 L55 60 L50 65 Z" fill="#8A3F00"/>`,
  umbrella: `
    <path d="M50 50 V78 A8 8 0 0 1 34 78" stroke="#7A4E2D" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M12 52 A38 34 0 0 1 88 52 Q76 46 64 52 Q50 46 36 52 Q24 46 12 52Z" fill="#4F8DF7" stroke="#1A4594" stroke-width="3"/>
    <path d="M50 18 Q36 36 36 52 M50 18 Q64 36 64 52" stroke="#1A4594" stroke-width="2.5" fill="none"/>
    <line x1="50" y1="12" x2="50" y2="18" stroke="#1A4594" stroke-width="4" stroke-linecap="round"/>`,
  whale: `
    <path d="M46 28 Q38 14 26 18 M46 28 Q54 14 64 18" stroke="#9BC0FF" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M14 58 C18 32 62 28 78 52 C86 64 78 78 50 78 C24 78 10 72 14 58Z" fill="#4F8DF7" stroke="#1A4594" stroke-width="3"/>
    <path d="M78 56 L92 42 L88 58 L94 72 Z" fill="#4F8DF7" stroke="#1A4594" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="32" cy="54" r="3.4" fill="#242124"/>
    <path d="M22 68 Q40 74 56 68" stroke="#E6F0FF" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  xylophone: `
    <rect x="14" y="20" width="12" height="62" rx="4" fill="#FF6B57" stroke="#962D1E" stroke-width="2.5"/>
    <rect x="30" y="26" width="12" height="50" rx="4" fill="#FFD15C" stroke="#945C00" stroke-width="2.5"/>
    <rect x="46" y="32" width="12" height="38" rx="4" fill="#2BB888" stroke="#0E5C42" stroke-width="2.5"/>
    <rect x="62" y="38" width="12" height="28" rx="4" fill="#4F8DF7" stroke="#1A4594" stroke-width="2.5"/>
    <rect x="78" y="42" width="12" height="20" rx="4" fill="#846CEB" stroke="#422C9A" stroke-width="2.5"/>`,
  yak: `
    <path d="M22 36 Q12 18 28 24 M78 36 Q88 18 72 24" stroke="#FFF4D6" stroke-width="6" fill="none" stroke-linecap="round"/>
    <rect x="22" y="32" width="56" height="44" rx="20" fill="#7D5239" stroke="#3E2315" stroke-width="3"/>
    <path d="M28 32 Q50 52 72 32" fill="#A67452"/>
    <circle cx="38" cy="52" r="3.4" fill="#242124"/><circle cx="62" cy="52" r="3.4" fill="#242124"/>
    <ellipse cx="50" cy="64" rx="14" ry="8" fill="#D9B398"/>`,
  zebra: `
    <path d="M24 38 L22 18 L40 28 Z" fill="#FFFFFF" stroke="#242124" stroke-width="3" stroke-linejoin="round"/>
    <path d="M76 38 L78 18 L60 28 Z" fill="#FFFFFF" stroke="#242124" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="50" cy="54" r="28" fill="#FFFFFF" stroke="#242124" stroke-width="3"/>
    <g stroke="#242124" stroke-width="5" stroke-linecap="round">
      <line x1="28" y1="42" x2="38" y2="46"/><line x1="72" y1="42" x2="62" y2="46"/><line x1="50" y1="26" x2="50" y2="38"/>
    </g>
    <circle cx="40" cy="52" r="3.2" fill="#242124"/><circle cx="60" cy="52" r="3.2" fill="#242124"/>
    <ellipse cx="50" cy="66" rx="12" ry="8" fill="#3B363A"/>`,
  butterfly: `
    <ellipse cx="30" cy="36" rx="20" ry="18" fill="#FF9259" stroke="#962D1E" stroke-width="3"/>
    <ellipse cx="70" cy="36" rx="20" ry="18" fill="#FF9259" stroke="#962D1E" stroke-width="3"/>
    <ellipse cx="32" cy="64" rx="15" ry="14" fill="#FFD15C" stroke="#945C00" stroke-width="3"/>
    <ellipse cx="68" cy="64" rx="15" ry="14" fill="#FFD15C" stroke="#945C00" stroke-width="3"/>
    <rect x="45" y="24" width="10" height="54" rx="5" fill="#4A2B18"/>
    <path d="M46 24 Q38 10 32 14 M54 24 Q62 10 68 14" stroke="#4A2B18" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  cookie: `
    <circle cx="50" cy="50" r="34" fill="#E3A556" stroke="#7A4E2D" stroke-width="3"/>
    <circle cx="36" cy="38" r="5" fill="#5A351E"/><circle cx="60" cy="34" r="4.5" fill="#5A351E"/>
    <circle cx="50" cy="54" r="6" fill="#5A351E"/><circle cx="34" cy="64" r="4.5" fill="#5A351E"/><circle cx="66" cy="60" r="5" fill="#5A351E"/>`,
  dolphin: `
    <path d="M18 68 C22 24 68 18 82 48 L92 54 L80 58 C68 48 48 52 38 72 L28 84 Z" fill="#4F8DF7" stroke="#1A4594" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="70" cy="44" r="3" fill="#242124"/>
    <path d="M12 82 Q32 74 52 82 T90 82" stroke="#9BC0FF" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  elephant: `
    <circle cx="24" cy="48" r="18" fill="#9FA8C7" stroke="#3F4766" stroke-width="3"/>
    <circle cx="76" cy="48" r="18" fill="#9FA8C7" stroke="#3F4766" stroke-width="3"/>
    <circle cx="50" cy="48" r="26" fill="#B5BED9" stroke="#3F4766" stroke-width="3"/>
    <path d="M44 56 Q44 82 60 80" stroke="#9FA8C7" stroke-width="11" fill="none" stroke-linecap="round"/>
    <circle cx="40" cy="44" r="3.4" fill="#242124"/><circle cx="60" cy="44" r="3.4" fill="#242124"/>`,
  fox: `
    <path d="M22 46 L18 16 L42 32 Z" fill="#FF7E42" stroke="#8A3F00" stroke-width="3" stroke-linejoin="round"/>
    <path d="M78 46 L82 16 L58 32 Z" fill="#FF7E42" stroke="#8A3F00" stroke-width="3" stroke-linejoin="round"/>
    <path d="M18 52 Q50 20 82 52 L50 84 Z" fill="#FF7E42" stroke="#8A3F00" stroke-width="3" stroke-linejoin="round"/>
    <path d="M18 52 Q36 56 50 84 Q64 56 82 52 Q64 78 50 84 Q36 78 18 52Z" fill="#FFF8EB"/>
    <circle cx="38" cy="50" r="3.2" fill="#242124"/><circle cx="62" cy="50" r="3.2" fill="#242124"/>
    <circle cx="50" cy="78" r="5" fill="#242124"/>`,
  giraffe: `
    <rect x="40" y="48" width="20" height="36" rx="8" fill="#FFD15C" stroke="#945C00" stroke-width="3"/>
    <ellipse cx="50" cy="34" rx="22" ry="18" fill="#FFD15C" stroke="#945C00" stroke-width="3"/>
    <line x1="40" y1="18" x2="36" y2="10" stroke="#945C00" stroke-width="4" stroke-linecap="round"/>
    <line x1="60" y1="18" x2="64" y2="10" stroke="#945C00" stroke-width="4" stroke-linecap="round"/>
    <circle cx="42" cy="32" r="3" fill="#242124"/><circle cx="58" cy="32" r="3" fill="#242124"/>
    <circle cx="48" cy="64" r="5" fill="#C47B2B"/><circle cx="54" cy="76" r="4" fill="#C47B2B"/>`,
  island: `
    <path d="M10 74 Q50 56 90 74 Z" fill="#FFD15C" stroke="#945C00" stroke-width="3"/>
    <path d="M50 66 Q46 42 54 24" stroke="#7A4E2D" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M54 24 Q34 16 24 30 M54 24 Q74 16 82 32 M54 24 Q52 8 68 14" stroke="#2BB888" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M8 78 Q28 72 48 78 T92 78" stroke="#4F8DF7" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  key: `
    <circle cx="30" cy="50" r="18" fill="#FFD15C" stroke="#945C00" stroke-width="4"/>
    <circle cx="30" cy="50" r="7" fill="#FFFBF5" stroke="#945C00" stroke-width="2.5"/>
    <path d="M48 50 H86 M72 50 V66 M84 50 V62" stroke="#945C00" stroke-width="6" stroke-linecap="round"/>`,
  lemon: `
    <ellipse cx="50" cy="50" rx="36" ry="26" fill="#FFE359" stroke="#945C00" stroke-width="3" transform="rotate(-18 50 50)"/>
    <circle cx="18" cy="60" r="6" fill="#FFE359" stroke="#945C00" stroke-width="3"/>
    <circle cx="82" cy="40" r="6" fill="#FFE359" stroke="#945C00" stroke-width="3"/>
    <path d="M36 42 Q50 32 66 38" stroke="#FFFBE0" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  notebook: `
    <rect x="20" y="16" width="60" height="68" rx="8" fill="#2BB888" stroke="#0E5C42" stroke-width="3"/>
    <rect x="30" y="24" width="42" height="52" rx="4" fill="#FFFBF5"/>
    <g stroke="#CBBBA4" stroke-width="3" stroke-linecap="round">
      <line x1="38" y1="38" x2="64" y2="38"/><line x1="38" y1="50" x2="64" y2="50"/><line x1="38" y1="62" x2="56" y2="62"/>
    </g>`,
  octopus: `
    <circle cx="50" cy="38" r="24" fill="#FF725E" stroke="#962D1E" stroke-width="3"/>
    <g stroke="#FF725E" stroke-width="7" fill="none" stroke-linecap="round">
      <path d="M30 56 Q18 70 26 82"/><path d="M42 58 Q36 74 44 86"/><path d="M58 58 Q64 74 56 86"/><path d="M70 56 Q82 70 74 82"/>
    </g>
    <circle cx="41" cy="36" r="3.4" fill="#242124"/><circle cx="59" cy="36" r="3.4" fill="#242124"/>
    <path d="M44 45 Q50 50 56 45" stroke="#962D1E" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  penguin: `
    <ellipse cx="50" cy="54" rx="26" ry="32" fill="#2E3645" stroke="#181D26" stroke-width="3"/>
    <ellipse cx="50" cy="60" rx="18" ry="23" fill="#FFFBF5"/>
    <circle cx="41" cy="40" r="3.4" fill="#242124"/><circle cx="59" cy="40" r="3.4" fill="#242124"/>
    <path d="M44 46 L56 46 L50 54 Z" fill="#F6B72B"/>
    <ellipse cx="38" cy="86" rx="8" ry="4" fill="#F6B72B"/><ellipse cx="62" cy="86" rx="8" ry="4" fill="#F6B72B"/>`,
  robot: `
    <line x1="50" y1="14" x2="50" y2="26" stroke="#265EC4" stroke-width="4" stroke-linecap="round"/>
    <circle cx="50" cy="12" r="5" fill="#FF6B57"/>
    <rect x="22" y="26" width="56" height="44" rx="12" fill="#B5CCF5" stroke="#1A4594" stroke-width="3"/>
    <circle cx="38" cy="44" r="6" fill="#FFD15C" stroke="#1A4594" stroke-width="2.5"/>
    <circle cx="62" cy="44" r="6" fill="#FFD15C" stroke="#1A4594" stroke-width="2.5"/>
    <rect x="34" y="56" width="32" height="7" rx="3.5" fill="#1A4594"/>`,
  astronaut: `
    <circle cx="50" cy="44" r="30" fill="#FFFFFF" stroke="#422C9A" stroke-width="3"/>
    <rect x="28" y="28" width="44" height="30" rx="14" fill="#4F8DF7" stroke="#1A4594" stroke-width="3"/>
    <path d="M36 36 Q48 32 58 38" stroke="#E8F4FF" stroke-width="4" fill="none" stroke-linecap="round"/>
    <rect x="30" y="72" width="40" height="16" rx="8" fill="#846CEB" stroke="#422C9A" stroke-width="2.5"/>`,
  balloon: `
    <path d="M50 72 Q42 82 54 92" stroke="#534C52" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="50" cy="42" rx="26" ry="30" fill="#FF725E" stroke="#962D1E" stroke-width="3"/>
    <ellipse cx="38" cy="30" rx="6" ry="12" fill="#FFE0D8" opacity="0.55" transform="rotate(-18 38 30)"/>`,
  diamond: `
    <path d="M30 20 H70 L88 42 L50 86 L12 42 Z" fill="#9CE5FF" stroke="#1A4594" stroke-width="3" stroke-linejoin="round"/>
    <path d="M12 42 H88 M30 20 L50 42 L70 20 M50 42 L50 86" stroke="#FFFFFF" stroke-width="2.5" opacity="0.8"/>`,
  lantern: `
    <path d="M40 20 A10 10 0 0 1 60 20" stroke="#945C00" stroke-width="3" fill="none"/>
    <rect x="26" y="26" width="48" height="48" rx="14" fill="#FFE07A" stroke="#945C00" stroke-width="3"/>
    <ellipse cx="50" cy="50" rx="12" ry="16" fill="#FF9238"/>
    <rect x="34" y="20" width="32" height="8" rx="3" fill="#C63F2C"/><rect x="34" y="72" width="32" height="8" rx="3" fill="#C63F2C"/>`,
  meteor: `
    <path d="M26 22 L78 44 L44 76 Z" fill="#FFD15C" opacity="0.85"/>
    <circle cx="38" cy="60" r="20" fill="#FF725E" stroke="#962D1E" stroke-width="3"/>
    <circle cx="32" cy="54" r="4" fill="#962D1E" opacity="0.5"/>`,
  telescope: `
    <g transform="rotate(-28 50 46)">
      <rect x="18" y="34" width="66" height="18" rx="5" fill="#846CEB" stroke="#422C9A" stroke-width="3"/>
      <rect x="74" y="30" width="12" height="26" rx="3" fill="#FFD15C" stroke="#945C00" stroke-width="2.5"/>
    </g>
    <line x1="48" y1="54" x2="32" y2="86" stroke="#5A351E" stroke-width="5" stroke-linecap="round"/>
    <line x1="52" y1="54" x2="68" y2="86" stroke="#5A351E" stroke-width="5" stroke-linecap="round"/>`,
  camera: `
    <rect x="16" y="32" width="68" height="46" rx="12" fill="#4F8DF7" stroke="#1A4594" stroke-width="3"/>
    <rect x="34" y="22" width="24" height="12" rx="4" fill="#FFD15C" stroke="#945C00" stroke-width="2.5"/>
    <circle cx="50" cy="55" r="16" fill="#FFFFFF" stroke="#1A4594" stroke-width="3"/>
    <circle cx="50" cy="55" r="9" fill="#242124"/>`,
  rocket: `
    <path d="M50 12 C68 28 70 52 66 72 H34 C30 52 32 28 50 12Z" fill="#FFFBF5" stroke="#1A4594" stroke-width="3"/>
    <path d="M34 58 L18 76 L34 72 Z M66 58 L82 76 L66 72 Z" fill="#FF6B57" stroke="#962D1E" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="50" cy="42" r="9" fill="#4F8DF7" stroke="#1A4594" stroke-width="2.5"/>
    <path d="M40 74 L50 92 L60 74 Z" fill="#FFD15C"/>`,
  volcano: `
    <path d="M12 82 L36 34 H64 L88 82 Z" fill="#8C5A3C" stroke="#4A2B18" stroke-width="3" stroke-linejoin="round"/>
    <path d="M36 34 Q44 48 50 38 Q58 50 64 34 Z" fill="#FF6B57"/>
    <circle cx="44" cy="20" r="8" fill="#E6E6E6"/><circle cx="58" cy="14" r="10" fill="#FFFFFF"/>`,
  sun: `
    <g stroke="#F6B72B" stroke-width="6" stroke-linecap="round">
      <line x1="50" y1="8" x2="50" y2="20"/><line x1="50" y1="80" x2="50" y2="92"/>
      <line x1="8" y1="50" x2="20" y2="50"/><line x1="80" y1="50" x2="92" y2="50"/>
      <line x1="20" y1="20" x2="28" y2="28"/><line x1="72" y1="72" x2="80" y2="80"/>
      <line x1="80" y1="20" x2="72" y2="28"/><line x1="28" y1="72" x2="20" y2="80"/>
    </g>
    <circle cx="50" cy="50" r="24" fill="#FFD15C" stroke="#B77800" stroke-width="3"/>
    <circle cx="42" cy="47" r="3" fill="#242124"/><circle cx="58" cy="47" r="3" fill="#242124"/>
    <path d="M41 56 Q50 64 59 56" stroke="#242124" stroke-width="3" stroke-linecap="round" fill="none"/>`,
  cat: `
    <path d="M26 42 L22 16 L44 30 Z" fill="#F6B72B" stroke="#7A5200" stroke-width="3" stroke-linejoin="round"/>
    <path d="M74 42 L78 16 L56 30 Z" fill="#F6B72B" stroke="#7A5200" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="50" cy="56" rx="30" ry="26" fill="#FFD270" stroke="#7A5200" stroke-width="3"/>
    <circle cx="39" cy="52" r="3.5" fill="#242124"/><circle cx="61" cy="52" r="3.5" fill="#242124"/>
    <path d="M46 60 L54 60 L50 65 Z" fill="#FF725E"/>
    <path d="M42 68 Q50 74 58 68" stroke="#242124" stroke-width="2.6" stroke-linecap="round" fill="none"/>`,
  dog: `
    <ellipse cx="22" cy="54" rx="11" ry="21" fill="#A66B43" stroke="#5A351E" stroke-width="3" transform="rotate(14 22 54)"/>
    <ellipse cx="78" cy="54" rx="11" ry="21" fill="#A66B43" stroke="#5A351E" stroke-width="3" transform="rotate(-14 78 54)"/>
    <circle cx="50" cy="50" r="28" fill="#D99B66" stroke="#5A351E" stroke-width="3"/>
    <ellipse cx="50" cy="61" rx="16" ry="12" fill="#FFF0DF"/>
    <circle cx="40" cy="46" r="3.6" fill="#242124"/><circle cx="60" cy="46" r="3.6" fill="#242124"/>
    <ellipse cx="50" cy="57" rx="6" ry="4.5" fill="#242124"/>`,
  bird: `
    <path d="M74 44 L90 48 L74 55 Z" fill="#F6B72B" stroke="#945C00" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M18 62 C22 30 62 20 76 48 C82 68 58 80 34 74 C22 72 14 68 18 62Z" fill="#4F8DF7" stroke="#1A4594" stroke-width="3"/>
    <path d="M36 52 Q52 44 62 60 Q46 70 36 52Z" fill="#9BC0FF" stroke="#1A4594" stroke-width="2.5"/>
    <circle cx="64" cy="44" r="4" fill="#FFFFFF"/><circle cx="65" cy="44" r="2.2" fill="#242124"/>`,
  fish: `
    <path d="M22 50 L8 32 L12 50 L8 68 Z" fill="#FF9259" stroke="#962D1E" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="54" cy="50" rx="34" ry="22" fill="#FF725E" stroke="#962D1E" stroke-width="3"/>
    <circle cx="72" cy="46" r="4.5" fill="#FFFFFF"/><circle cx="73" cy="46" r="2.4" fill="#242124"/>`,
  boat: `
    <path d="M50 18 L50 62" stroke="#7A4E2D" stroke-width="4" stroke-linecap="round"/>
    <path d="M50 20 L80 56 L50 56 Z" fill="#FFEAE5" stroke="#C63F2C" stroke-width="3" stroke-linejoin="round"/>
    <path d="M16 60 H84 L74 78 H26 Z" fill="#4F8DF7" stroke="#1A4594" stroke-width="3" stroke-linejoin="round"/>`,
  book: `
    <path d="M12 24 Q31 16 50 28 V78 Q31 66 12 74 Z" fill="#FF725E" stroke="#962D1E" stroke-width="3" stroke-linejoin="round"/>
    <path d="M88 24 Q69 16 50 28 V78 Q69 66 88 74 Z" fill="#2BB888" stroke="#0E5C42" stroke-width="3" stroke-linejoin="round"/>
    <path d="M18 30 Q34 24 46 33 V70 Q34 62 18 68 Z" fill="#FFFBF5"/>
    <path d="M82 30 Q66 24 54 33 V70 Q66 62 82 68 Z" fill="#FFFBF5"/>`,
  moon: `
    <path d="M62 16 A34 34 0 1 0 84 68 A26 26 0 1 1 62 16 Z" fill="#D5C8FF" stroke="#422C9A" stroke-width="3" stroke-linejoin="round"/>
    <path d="M72 22 L75 29 L82 31 L76 36 L77 43 L71 39 L65 43 L66 36 L60 31 L67 29 Z" fill="#FFD15C" stroke="#945C00" stroke-width="1.8"/>`,
  cloud: `
    <path d="M26 70 H76 A16 16 0 0 0 74 38 A22 22 0 0 0 32 34 A18 18 0 0 0 26 70 Z" fill="#E6F0FF" stroke="#265EC4" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="42" cy="54" r="2.8" fill="#242124"/><circle cx="60" cy="54" r="2.8" fill="#242124"/>`,
  rain: `
    <path d="M24 56 H76 A14 14 0 0 0 74 28 A20 20 0 0 0 34 24 A16 16 0 0 0 24 56 Z" fill="#D7E6FF" stroke="#265EC4" stroke-width="3" stroke-linejoin="round"/>
    <g stroke="#4F8DF7" stroke-width="5" stroke-linecap="round"><line x1="34" y1="68" x2="29" y2="80"/><line x1="51" y1="68" x2="46" y2="84"/><line x1="68" y1="68" x2="63" y2="80"/></g>`,
  star: `
    <path d="M50 10 L61 36 L89 39 L67 57 L74 85 L50 70 L26 85 L33 57 L11 39 L39 36 Z" fill="#FFD15C" stroke="#945C00" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="42" cy="49" r="3" fill="#242124"/><circle cx="58" cy="49" r="3" fill="#242124"/>`,
  house: `
    <path d="M12 46 L50 16 L88 46" fill="#FF725E" stroke="#962D1E" stroke-width="3.5" stroke-linejoin="round"/>
    <rect x="20" y="46" width="60" height="38" rx="4" fill="#FFF3E0" stroke="#7A5200" stroke-width="3"/>
    <rect x="42" y="58" width="16" height="26" rx="4" fill="#2BB888" stroke="#0E5C42" stroke-width="2.5"/>`,
  rainbow: `
    <path d="M12 72 A38 38 0 0 1 88 72" fill="none" stroke="#FF6B57" stroke-width="9" stroke-linecap="round"/>
    <path d="M21 72 A29 29 0 0 1 79 72" fill="none" stroke="#F6B72B" stroke-width="9" stroke-linecap="round"/>
    <path d="M30 72 A20 20 0 0 1 70 72" fill="none" stroke="#2BB888" stroke-width="9" stroke-linecap="round"/>
    <path d="M39 72 A11 11 0 0 1 61 72" fill="none" stroke="#4F8DF7" stroke-width="8" stroke-linecap="round"/>`,
  ball: `
    <circle cx="50" cy="50" r="34" fill="#4F8DF7" stroke="#1A4594" stroke-width="3"/>
    <path d="M18 42 Q50 58 82 42" fill="none" stroke="#FFD15C" stroke-width="6"/>
    <path d="M50 16 Q34 50 50 84" fill="none" stroke="#FFEAE5" stroke-width="6"/>`,
  leaf: `
    <path d="M20 80 C20 34 50 16 84 18 C80 56 62 82 20 80Z" fill="#2BB888" stroke="#0E5C42" stroke-width="3" stroke-linejoin="round"/>
    <path d="M22 78 Q50 50 74 26" stroke="#0E5C42" stroke-width="3" stroke-linecap="round" fill="none"/>`,
  banana: `
    <path d="M24 26 C26 62 54 80 82 72 C74 84 40 88 20 62 C12 48 16 32 24 26Z" fill="#FFD15C" stroke="#945C00" stroke-width="3" stroke-linejoin="round"/>`,
  car: `
    <path d="M24 52 L34 32 H66 L76 52 Z" fill="#9BC0FF" stroke="#962D1E" stroke-width="3" stroke-linejoin="round"/>
    <rect x="12" y="48" width="76" height="24" rx="10" fill="#FF725E" stroke="#962D1E" stroke-width="3"/>
    <circle cx="30" cy="74" r="10" fill="#242124"/><circle cx="70" cy="74" r="10" fill="#242124"/>`,
  heart: `
    <path d="M50 84 C20 64 12 44 18 30 C24 16 42 16 50 30 C58 16 76 16 82 30 C88 44 80 64 50 84Z" fill="#FF6B57" stroke="#962D1E" stroke-width="3" stroke-linejoin="round"/>`,
  clock: `
    <circle cx="50" cy="50" r="34" fill="#FFFBF5" stroke="#265EC4" stroke-width="5"/>
    <line x1="50" y1="50" x2="50" y2="28" stroke="#242124" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="50" y1="50" x2="66" y2="54" stroke="#C63F2C" stroke-width="4" stroke-linecap="round"/>`,
  music: `
    <path d="M40 70 V26 L76 18 V62" fill="none" stroke="#5B41C7" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
    <ellipse cx="31" cy="72" rx="11" ry="8" fill="#846CEB" stroke="#422C9A" stroke-width="2.5"/>
    <ellipse cx="67" cy="64" rx="11" ry="8" fill="#846CEB" stroke="#422C9A" stroke-width="2.5"/>`,
  planet: `
    <ellipse cx="50" cy="52" rx="44" ry="12" fill="none" stroke="#F6B72B" stroke-width="6" transform="rotate(-18 50 52)"/>
    <circle cx="50" cy="50" r="24" fill="#846CEB" stroke="#422C9A" stroke-width="3"/>
    <path d="M12 64 Q50 58 88 38" fill="none" stroke="#FFD15C" stroke-width="5" stroke-linecap="round"/>`,
  smile: `
    <circle cx="50" cy="50" r="34" fill="#FFD15C" stroke="#945C00" stroke-width="3"/>
    <circle cx="38" cy="43" r="4" fill="#242124"/><circle cx="62" cy="43" r="4" fill="#242124"/>
    <path d="M32 56 Q50 74 68 56" stroke="#242124" stroke-width="4" stroke-linecap="round" fill="none"/>`,
  cup: `
    <path d="M70 40 H78 A10 10 0 0 1 78 62 H70" fill="none" stroke="#C63F2C" stroke-width="5" stroke-linecap="round"/>
    <path d="M24 34 H72 V64 A18 18 0 0 1 54 82 H42 A18 18 0 0 1 24 64 Z" fill="#FF725E" stroke="#962D1E" stroke-width="3"/>`,
  pencil: `
    <g transform="rotate(-40 50 50)">
      <rect x="38" y="18" width="24" height="52" rx="4" fill="#FFD15C" stroke="#945C00" stroke-width="3"/>
      <rect x="38" y="12" width="24" height="12" rx="4" fill="#FF9EB5" stroke="#A63458" stroke-width="2.5"/>
      <path d="M38 70 L50 88 L62 70 Z" fill="#FFF0DF" stroke="#945C00" stroke-width="3" stroke-linejoin="round"/>
    </g>`,
  shell: `
    <path d="M50 82 L14 50 Q24 18 50 18 Q76 18 86 50 Z" fill="#FFC4B5" stroke="#962D1E" stroke-width="3" stroke-linejoin="round"/>
    <path d="M50 82 V18 M50 82 L32 24 M50 82 L68 24" stroke="#962D1E" stroke-width="2" opacity="0.5"/>`,
  compass: `
    <circle cx="50" cy="52" r="32" fill="#FFFBF5" stroke="#945C00" stroke-width="4.5"/>
    <path d="M50 26 L58 52 L50 48 L42 52 Z" fill="#C63F2C"/>
    <path d="M50 78 L58 52 L50 56 L42 52 Z" fill="#265EC4"/>`,
  kite: `
    <path d="M50 12 L80 42 L50 74 L20 42 Z" fill="#FF725E" stroke="#962D1E" stroke-width="3" stroke-linejoin="round"/>
    <path d="M50 12 L80 42 L50 42 Z" fill="#FFD15C"/>
    <path d="M20 42 L50 42 L50 74 Z" fill="#4F8DF7"/>`,
  bread: `
    <path d="M16 54 A16 16 0 0 1 30 30 Q50 18 70 30 A16 16 0 0 1 84 54 V78 A6 6 0 0 1 78 84 H22 A6 6 0 0 1 16 78 Z" fill="#E3A556" stroke="#7A4E2D" stroke-width="3"/>`,
  turtle: `
    <circle cx="80" cy="48" r="10" fill="#2BB888" stroke="#0E5C42" stroke-width="2.5"/>
    <path d="M16 62 A30 30 0 0 1 76 62 Z" fill="#147A58" stroke="#0E5C42" stroke-width="3"/>
    <ellipse cx="28" cy="68" rx="9" ry="6" fill="#2BB888"/><ellipse cx="64" cy="68" rx="9" ry="6" fill="#2BB888"/>`,
  train: `
    <rect x="14" y="34" width="72" height="36" rx="10" fill="#4F8DF7" stroke="#1A4594" stroke-width="3"/>
    <rect x="16" y="20" width="24" height="18" rx="5" fill="#FF725E" stroke="#962D1E" stroke-width="2.5"/>
    <circle cx="28" cy="74" r="9" fill="#242124"/><circle cx="52" cy="74" r="9" fill="#242124"/><circle cx="74" cy="74" r="9" fill="#242124"/>`,
  globe: `
    <circle cx="50" cy="50" r="34" fill="#4F8DF7" stroke="#1A4594" stroke-width="3"/>
    <path d="M26 36 Q38 28 48 38 Q42 54 30 52 Z" fill="#2BB888"/>
    <path d="M56 30 Q72 28 76 44 Q64 56 54 46 Z" fill="#2BB888"/>`,
  puppy: `
    <ellipse cx="22" cy="54" rx="11" ry="21" fill="#A66B43" stroke="#5A351E" stroke-width="3" transform="rotate(14 22 54)"/>
    <ellipse cx="78" cy="54" rx="11" ry="21" fill="#A66B43" stroke="#5A351E" stroke-width="3" transform="rotate(-14 78 54)"/>
    <circle cx="50" cy="50" r="28" fill="#D99B66" stroke="#5A351E" stroke-width="3"/>
    <ellipse cx="50" cy="61" rx="16" ry="12" fill="#FFF0DF"/>
    <circle cx="40" cy="46" r="3.6" fill="#242124"/><circle cx="60" cy="46" r="3.6" fill="#242124"/>
    <ellipse cx="50" cy="57" rx="6" ry="4.5" fill="#242124"/>`,
  snail: `
    <path d="M16 74 Q42 74 74 74 Q82 74 82 64 Q82 54 72 52" fill="#EED2AA" stroke="#7A5230" stroke-width="3" stroke-linecap="round"/>
    <circle cx="44" cy="52" r="24" fill="#D99B66" stroke="#5A351E" stroke-width="3"/>
    <path d="M44 52 m-12 0 a12 12 0 1 0 24 0 a8 8 0 1 0 -16 0" fill="none" stroke="#5A351E" stroke-width="3" stroke-linecap="round"/>
    <line x1="76" y1="54" x2="82" y2="38" stroke="#7A5230" stroke-width="3" stroke-linecap="round"/>
    <line x1="70" y1="54" x2="72" y2="38" stroke="#7A5230" stroke-width="3" stroke-linecap="round"/>
    <circle cx="82" cy="36" r="3" fill="#242124"/><circle cx="72" cy="36" r="3" fill="#242124"/>`,
  alpaca: `
    <ellipse cx="36" cy="22" rx="6" ry="12" fill="#FFF8EB" stroke="#9E8C7A" stroke-width="2.5" transform="rotate(-12 36 22)"/>
    <ellipse cx="64" cy="22" rx="6" ry="12" fill="#FFF8EB" stroke="#9E8C7A" stroke-width="2.5" transform="rotate(12 64 22)"/>
    <rect x="38" y="54" width="24" height="32" rx="10" fill="#FFF8EB" stroke="#9E8C7A" stroke-width="3"/>
    <circle cx="50" cy="40" r="22" fill="#FFF8EB" stroke="#9E8C7A" stroke-width="3"/>
    <circle cx="42" cy="38" r="3" fill="#242124"/><circle cx="58" cy="38" r="3" fill="#242124"/>
    <ellipse cx="50" cy="46" rx="8" ry="6" fill="#FFE7D6"/>`,
};

export function getStandaloneSvg(artId: string): string {
  const body = ART_BODY[artId] || ART_BODY.star;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 100 100">${body}</svg>`;
}

export function getBrandMarkSvg(size = 512): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">
    <rect width="512" height="512" rx="112" fill="#FFE7D6"/>
    <circle cx="388" cy="122" r="46" fill="#F6B72B"/>
    <path d="M108 214 Q182 186 256 218 L256 364 Q182 332 108 358 Z" fill="#C63F2C" stroke="#962D1E" stroke-width="10" stroke-linejoin="round"/>
    <path d="M404 214 Q330 186 256 218 L256 364 Q330 332 404 358 Z" fill="#147A58" stroke="#0E5C42" stroke-width="10" stroke-linejoin="round"/>
    <path d="M128 232 Q186 210 246 234 L246 342 Q186 318 128 338 Z" fill="#FFFBF5"/>
    <path d="M384 232 Q326 210 266 234 L266 342 Q326 318 384 338 Z" fill="#FFFBF5"/>
    <path d="M256 102 L274 146 L320 150 L285 180 L296 226 L256 200 L216 226 L227 180 L192 150 L238 146 Z" fill="#F6B72B" stroke="#945C00" stroke-width="8" stroke-linejoin="round"/>
  </svg>`;
}

export function getHeroBannerSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="440" viewBox="0 0 360 220">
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
    <g transform="translate(274 138) scale(0.56)">${ART_BODY.cat}</g>
    <g transform="translate(76 136) scale(0.48)">${ART_BODY.butterfly}</g>
  </svg>`;
}

export function getWorldBannerSvg(ageGroup: 'ages_3_4' | 'ages_5_7' | 'ages_8_10'): string {
  if (ageGroup === 'ages_3_4') {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="272" viewBox="0 0 220 136">
      <rect width="220" height="136" fill="#FFEAE5"/>
      <circle cx="176" cy="36" r="22" fill="#FFD15C"/>
      <path d="M0 108 Q64 78 128 106 T220 96 V136 H0 Z" fill="#FFC4B5"/>
      <g transform="translate(18 24) scale(0.86)">${ART_BODY.bear}</g>
      <g transform="translate(114 34) scale(0.76)">${ART_BODY.duck}</g>
    </svg>`;
  }
  if (ageGroup === 'ages_5_7') {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="272" viewBox="0 0 220 136">
      <rect width="220" height="136" fill="#E2F6EE"/>
      <path d="M0 108 Q70 80 140 108 T220 98 V136 H0 Z" fill="#B6E8D3"/>
      <g transform="translate(18 22) scale(0.88)">${ART_BODY.penguin}</g>
      <g transform="translate(112 28) scale(0.78)">${ART_BODY.butterfly}</g>
    </svg>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="272" viewBox="0 0 220 136">
    <rect width="220" height="136" fill="#EEEBFF"/>
    <circle cx="38" cy="28" r="5" fill="#FFD15C"/><circle cx="190" cy="30" r="4" fill="#FFD15C"/>
    <g transform="translate(16 18) scale(0.92)">${ART_BODY.astronaut}</g>
    <g transform="translate(116 24) scale(0.82)">${ART_BODY.telescope}</g>
  </svg>`;
}

export const ALL_ART_IDS = Object.keys(ART_BODY);

export const ArtIcon: React.FC<{ artId: string; className?: string; label?: string }> = ({
  artId,
  className = 'w-16 h-16',
  label,
}) => {
  const painted = WATERCOLOR_BY_ART_ID[artId];
  if (painted) {
    const fullScene = isFullSceneImage(painted);
    return (
      <img
        src={painted}
        alt={label || ''}
        aria-hidden={label ? undefined : true}
        loading="lazy"
        className={
          fullScene
            ? `${className} object-cover rounded-[18px] shadow-[0_6px_14px_rgba(36,33,36,0.1)] select-none`
            : `${className} object-contain select-none drop-shadow-[0_6px_14px_rgba(36,33,36,0.1)]`
        }
      />
    );
  }
  const body = ART_BODY[artId] || ART_BODY.star;
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      dangerouslySetInnerHTML={{ __html: body }}
    />
  );
};

export const BrandMark: React.FC<{ size?: number; className?: string; onDark?: boolean }> = ({
  size = 42,
  className = '',
  onDark = false,
}) => (
  <img
    src={BRAND_MARK_IMAGE}
    alt=""
    aria-hidden="true"
    width={size}
    height={size}
    referrerPolicy="no-referrer"
    className={`object-contain shrink-0 select-none ${
      onDark ? 'drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]' : 'drop-shadow-[0_2px_6px_rgba(36,33,36,0.12)]'
    } ${className}`}
    style={{ width: size, height: size }}
  />
);

export const HeroBanner: React.FC = () => (
  <img
    src={WATERCOLOR_HERO}
    alt="Playful KidOL kids wearing a graduation cap with an open book, laptop, and golden star"
    referrerPolicy="no-referrer"
    className="w-full h-auto block object-contain select-none drop-shadow-[0_14px_24px_rgba(36,33,36,0.12)]"
  />
);

export const WorldBanner: React.FC<{ ageGroup: 'ages_3_4' | 'ages_5_7' | 'ages_8_10' }> = ({ ageGroup }) => {
  const src = WATERCOLOR_WORLDS[ageGroup];
  const fullScene = isFullSceneImage(src);
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      className={
        fullScene
          ? 'w-full h-full object-cover select-none'
          : 'w-full h-full object-contain select-none drop-shadow-[0_8px_18px_rgba(36,33,36,0.11)]'
      }
    />
  );
};
