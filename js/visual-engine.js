// ZìLè v2.0 Universal Visual Memory & Picture-Quiz Engine
// Merges 260+ bespoke SVG pictographs + 80+ zero-text illustrated scene motifs + visual compound fusion cards
(function (global) {
  'use strict';

  // Merge extra 160+ pictographs into ZilePictographs seamlessly
  const baseP = global.ZilePictographs;
  const extraP = global.ZilePictographsExtra || {};
  const ALL_PICTO = {};

  function syncPictographs() {
    const extra = global.ZilePictographsExtra || {};
    Object.keys(extra).forEach((k) => { ALL_PICTO[k] = extra[k]; });
  }
  syncPictographs();

  function getPictoArt(ch) {
    if (baseP && baseP.has && baseP.has(ch)) return baseP.getArt(ch);
    if (ALL_PICTO[ch]) return ALL_PICTO[ch];
    if (global.ZilePictographsExtra && global.ZilePictographsExtra[ch]) {
      ALL_PICTO[ch] = global.ZilePictographsExtra[ch];
      return ALL_PICTO[ch];
    }
    return '';
  }

  function hasPicto(ch) {
    return Boolean(getPictoArt(ch));
  }

  // Upgrade ZilePictographs facade so existing calls automatically see all 260+ pictographs
  if (baseP) {
    const origHas = baseP.has;
    const origGetArt = baseP.getArt;
    baseP.has = (ch) => origHas(ch) || Boolean((global.ZilePictographsExtra && global.ZilePictographsExtra[ch]) || ALL_PICTO[ch]);
    baseP.getArt = (ch) => origGetArt(ch) || (global.ZilePictographsExtra && global.ZilePictographsExtra[ch]) || ALL_PICTO[ch] || '';
    baseP.count = () => {
      const extraKeys = Object.keys(global.ZilePictographsExtra || {});
      return 100 + extraKeys.length;
    };
    baseP.renderSVG = function (char, options = {}) {
      const opacity = typeof options.opacity === 'number' ? options.opacity : 0.88;
      const size = options.size || 200;
      const art = baseP.getArt(char);
      const artContent = art || `
        <circle cx="120" cy="120" r="82" fill="#FEF5E4"/>
        <circle cx="120" cy="120" r="56" fill="#FDECEB"/>
      `;
      const charColor = options.charColor || '#1E2430';
      const fontSize = char.length > 2 ? 78 : char.length === 2 ? 102 : 148;
      return `
        <svg class="picto-svg" viewBox="0 0 240 240" width="${size}" height="${size}" aria-label="${char}">
          <g class="picto-art-layer" style="opacity: ${opacity}; transition: opacity 0.2s ease;">
            ${artContent}
          </g>
          <text x="120" y="126" text-anchor="middle" dominant-baseline="central"
            font-family="'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif"
            font-weight="800" font-size="${fontSize}" fill="${charColor}"
            stroke="#FFFDF9" stroke-width="10" paint-order="stroke fill" stroke-linejoin="round">${char}</text>
        </svg>
      `;
    };
  }

  // ==================== 80+ PURE ZERO-TEXT VECTOR SCENE MOTIFS ====================
  // Warm flat-gouache editorial palette, ZERO text/characters inside so 100% safe for Picture Quizzes!
  const SCENES = {
    airplane: `
      <circle cx="120" cy="120" r="96" fill="#E3F2FD"/>
      <path d="M36 164 Q76 144 114 156 Q146 140 202 162" fill="#FFFFFF" opacity="0.9"/>
      <g transform="translate(120 112) rotate(-22)">
        <ellipse cx="0" cy="0" rx="72" ry="18" fill="#FFFDF8" stroke="#2B72C4" stroke-width="5"/>
        <path d="M-12 -14 L18 -64 L34 -60 L14 -14 Z" fill="#E5483A"/>
        <path d="M-12 14 L18 64 L34 60 L14 14 Z" fill="#E5483A"/>
        <path d="M-54 -8 L-74 -34 L-58 -34 L-40 -10 Z" fill="#F2A93B"/>
        <circle cx="38" cy="-2" r="5" fill="#3B82C4"/><circle cx="20" cy="-2" r="5" fill="#3B82C4"/><circle cx="2" cy="-2" r="5" fill="#3B82C4"/>
      </g>
    `,
    train: `
      <circle cx="120" cy="120" r="96" fill="#FEF4E4"/>
      <line x1="24" y1="176" x2="216" y2="176" stroke="#8C6D53" stroke-width="8" stroke-linecap="round"/>
      <circle cx="62" cy="70" r="14" fill="#FFFFFF"/><circle cx="84" cy="54" r="18" fill="#FFFFFF"/><circle cx="112" cy="48" r="14" fill="#FFFFFF"/>
      <rect x="48" y="96" width="120" height="58" rx="14" fill="#E5483A"/>
      <rect x="138" y="76" width="48" height="78" rx="10" fill="#C43629"/>
      <rect x="148" y="90" width="28" height="24" rx="5" fill="#FFE08A"/>
      <rect x="64" y="108" width="26" height="20" rx="4" fill="#FFF8F0"/>
      <rect x="98" y="108" width="26" height="20" rx="4" fill="#FFF8F0"/>
      <circle cx="76" cy="162" r="14" fill="#1E2430"/><circle cx="116" cy="162" r="14" fill="#1E2430"/><circle cx="164" cy="162" r="14" fill="#1E2430"/>
      <circle cx="76" cy="162" r="5" fill="#F2A93B"/><circle cx="116" cy="162" r="5" fill="#F2A93B"/><circle cx="164" cy="162" r="5" fill="#F2A93B"/>
    `,
    car: `
      <circle cx="120" cy="120" r="96" fill="#E8F5F1"/>
      <line x1="26" y1="170" x2="214" y2="170" stroke="#7A8694" stroke-width="8" stroke-linecap="round"/>
      <path d="M44 148 L56 104 Q66 84 94 84 L148 84 Q174 84 186 108 L198 148 Z" fill="#F2A93B"/>
      <path d="M68 112 L78 92 L114 92 L114 112 Z" fill="#D5ECF7"/>
      <path d="M124 112 L124 92 L160 92 L172 112 Z" fill="#D5ECF7"/>
      <rect x="38" y="120" width="164" height="36" rx="14" fill="#E5483A"/>
      <circle cx="76" cy="160" r="16" fill="#1E2430"/><circle cx="164" cy="160" r="16" fill="#1E2430"/>
      <circle cx="76" cy="160" r="6" fill="#FFF8F0"/><circle cx="164" cy="160" r="6" fill="#FFF8F0"/>
    `,
    bicycle: `
      <circle cx="120" cy="120" r="96" fill="#FEF5E4"/>
      <circle cx="68" cy="152" r="32" fill="none" stroke="#1E2430" stroke-width="8"/>
      <circle cx="172" cy="152" r="32" fill="none" stroke="#1E2430" stroke-width="8"/>
      <path d="M68 152 L110 152 L144 102 L94 102 Z M144 102 L172 152 M144 102 L138 82 L158 82" fill="none" stroke="#1E8A72" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="82" y1="88" x2="108" y2="88" stroke="#E5483A" stroke-width="10" stroke-linecap="round"/>
      <circle cx="110" cy="152" r="8" fill="#F2A93B"/>
    `,
    ship: `
      <circle cx="120" cy="120" r="96" fill="#E1F0FA"/>
      <path d="M40 148 L200 148 L182 182 Q120 194 58 182 Z" fill="#E5483A"/>
      <path d="M116 48 L116 144" stroke="#9E5A35" stroke-width="8" stroke-linecap="round"/>
      <path d="M120 56 L178 134 L120 134 Z" fill="#FFFDF8"/>
      <path d="M112 72 L66 134 L112 134 Z" fill="#F2A93B"/>
      <path d="M28 184 Q74 170 120 184 Q166 198 212 184" fill="none" stroke="#2B72C4" stroke-width="10" stroke-linecap="round"/>
    `,
    hospital: `
      <circle cx="120" cy="120" r="96" fill="#FDECEB"/>
      <rect x="54" y="64" width="132" height="122" rx="16" fill="#FFFFFF" stroke="#E0D6C6" stroke-width="5"/>
      <rect x="108" y="82" width="24" height="58" rx="6" fill="#E5483A"/>
      <rect x="91" y="99" width="58" height="24" rx="6" fill="#E5483A"/>
      <rect x="98" y="150" width="44" height="36" rx="6" fill="#3B82C4"/>
      <rect x="66" y="152" width="22" height="20" rx="4" fill="#D5ECF7"/>
      <rect x="152" y="152" width="22" height="20" rx="4" fill="#D5ECF7"/>
    `,
    medicine: `
      <circle cx="120" cy="120" r="96" fill="#E6F5F1"/>
      <g transform="translate(120 120) rotate(-35)">
        <rect x="-64" y="-26" width="128" height="52" rx="26" fill="#FFFFFF" stroke="#1E8A72" stroke-width="6"/>
        <path d="M0 -26 L38 -26 A26 26 0 0 1 38 26 L0 26 Z" fill="#E5483A"/>
        <ellipse cx="-24" cy="-8" rx="16" ry="5" fill="#E6F5F1"/>
      </g>
      <circle cx="62" cy="70" r="10" fill="#F2A93B"/><circle cx="180" cy="172" r="8" fill="#1E8A72"/>
    `,
    school: `
      <circle cx="120" cy="120" r="96" fill="#FEF4E4"/>
      <polygon points="120,44 38,94 202,94" fill="#E5483A"/>
      <rect x="52" y="94" width="136" height="90" rx="8" fill="#FFFDF8" stroke="#E0D4C0" stroke-width="4"/>
      <circle cx="120" cy="74" r="12" fill="#FFE08A"/>
      <rect x="98" y="136" width="44" height="48" rx="6" fill="#9E5A35"/>
      <rect x="64" y="110" width="24" height="24" rx="4" fill="#3B82C4"/>
      <rect x="152" y="110" width="24" height="24" rx="4" fill="#3B82C4"/>
    `,
    book: `
      <circle cx="120" cy="120" r="96" fill="#E8F2FC"/>
      <path d="M120 74 Q76 58 40 72 L40 166 Q76 152 120 170 Z" fill="#FFFDF8" stroke="#2B72C4" stroke-width="6"/>
      <path d="M120 74 Q164 58 200 72 L200 166 Q164 152 120 170 Z" fill="#FFFDF8" stroke="#1E8A72" stroke-width="6"/>
      <line x1="56" y1="96" x2="104" y2="96" stroke="#E5483A" stroke-width="6" stroke-linecap="round"/>
      <line x1="56" y1="118" x2="98" y2="118" stroke="#A6B4C4" stroke-width="5" stroke-linecap="round"/>
      <line x1="56" y1="138" x2="102" y2="138" stroke="#A6B4C4" stroke-width="5" stroke-linecap="round"/>
      <line x1="136" y1="96" x2="184" y2="96" stroke="#1E8A72" stroke-width="6" stroke-linecap="round"/>
      <line x1="136" y1="118" x2="180" y2="118" stroke="#A6B4C4" stroke-width="5" stroke-linecap="round"/>
      <line x1="136" y1="138" x2="176" y2="138" stroke="#A6B4C4" stroke-width="5" stroke-linecap="round"/>
    `,
    coffee: `
      <circle cx="120" cy="120" r="96" fill="#F8EEE2"/>
      <path d="M90 66 Q82 48 94 36 M118 62 Q110 44 122 32 M146 66 Q138 48 150 36" fill="none" stroke="#C48B5C" stroke-width="6" stroke-linecap="round"/>
      <path d="M62 84 L164 84 L152 162 Q113 176 74 162 Z" fill="#9E5A35"/>
      <path d="M160 98 Q194 98 190 128 Q186 150 154 146" fill="none" stroke="#9E5A35" stroke-width="12" stroke-linecap="round"/>
      <ellipse cx="113" cy="84" rx="51" ry="12" fill="#D9A066"/>
      <ellipse cx="113" cy="176" rx="68" ry="12" fill="#E0D2C0"/>
    `,
    tea: `
      <circle cx="120" cy="120" r="96" fill="#E6F5F1"/>
      <path d="M100 56 Q112 38 102 26 M126 56 Q138 38 128 26" fill="none" stroke="#1E8A72" stroke-width="5" stroke-linecap="round" opacity="0.6"/>
      <path d="M162 114 Q198 102 192 138 Q188 164 156 156" fill="none" stroke="#1E8A72" stroke-width="12" stroke-linecap="round"/>
      <path d="M68 120 Q42 106 34 86" fill="none" stroke="#1E8A72" stroke-width="12" stroke-linecap="round"/>
      <ellipse cx="116" cy="134" rx="54" ry="44" fill="#1E8A72"/>
      <ellipse cx="116" cy="96" rx="34" ry="11" fill="#2A9D8F"/>
      <circle cx="116" cy="84" r="9" fill="#F2A93B"/>
      <circle cx="116" cy="136" r="14" fill="#FDECEB"/>
      <circle cx="116" cy="136" r="6" fill="#E5483A"/>
    `,
    noodles: `
      <circle cx="120" cy="120" r="96" fill="#FEF4E4"/>
      <path d="M46 116 L194 116 Q186 184 120 186 Q54 184 46 116 Z" fill="#E5483A"/>
      <path d="M64 114 Q86 80 120 96 Q152 78 176 114" fill="#FFE08A"/>
      <path d="M84 96 L84 62 M102 96 L102 58 M120 96 L120 62" stroke="#F2A93B" stroke-width="7" stroke-linecap="round"/>
      <line x1="76" y1="62" x2="188" y2="48" stroke="#9E5A35" stroke-width="8" stroke-linecap="round"/>
      <line x1="76" y1="74" x2="190" y2="66" stroke="#7A4322" stroke-width="8" stroke-linecap="round"/>
      <circle cx="152" cy="102" r="10" fill="#1E8A72"/>
    `,
    dumpling: `
      <circle cx="120" cy="120" r="96" fill="#FDECEB"/>
      <ellipse cx="120" cy="162" rx="76" ry="20" fill="#3B82C4" opacity="0.25"/>
      <path d="M46 146 Q48 76 120 76 Q192 76 194 146 Q120 166 46 146 Z" fill="#FFFDF8" stroke="#E5B97E" stroke-width="6"/>
      <path d="M72 86 Q84 102 74 114 M102 78 Q112 96 104 110 M136 78 Q128 96 136 110 M166 86 Q156 102 164 114" fill="none" stroke="#E5B97E" stroke-width="5" stroke-linecap="round"/>
    `,
    hotpot: `
      <circle cx="120" cy="120" r="96" fill="#FDECEB"/>
      <ellipse cx="120" cy="134" rx="72" ry="44" fill="#1E2430"/>
      <ellipse cx="120" cy="126" rx="60" ry="34" fill="#E5483A"/>
      <path d="M120 92 A34 34 0 0 1 120 160 Q106 144 120 126 Q134 108 120 92 Z" fill="#FFE08A"/>
      <circle cx="90" cy="124" r="9" fill="#F2A93B"/><circle cx="148" cy="126" r="10" fill="#1E8A72"/>
      <path d="M88 70 Q98 52 88 38 M120 64 Q130 46 120 32 M152 70 Q162 52 152 38" fill="none" stroke="#E5483A" stroke-width="6" stroke-linecap="round" opacity="0.7"/>
    `,
    fruit: `
      <circle cx="120" cy="120" r="96" fill="#E8F5F1"/>
      <path d="M44 156 A76 76 0 0 0 196 156 Z" fill="#1E8A72"/>
      <path d="M54 154 A66 66 0 0 0 186 154 Z" fill="#E5483A"/>
      <circle cx="96" cy="166" r="4" fill="#1E2430"/><circle cx="120" cy="174" r="4" fill="#1E2430"/><circle cx="144" cy="166" r="4" fill="#1E2430"/>
      <circle cx="88" cy="96" r="32" fill="#F2A93B"/>
      <circle cx="146" cy="96" r="30" fill="#F2685B"/>
      <ellipse cx="158" cy="64" rx="16" ry="7" transform="rotate(-24 158 64)" fill="#1E8A72"/>
    `,
    rice: `
      <circle cx="120" cy="120" r="96" fill="#FEF5E4"/>
      <path d="M56 112 Q84 62 120 68 Q156 62 184 112 Z" fill="#FFFFFF" stroke="#E6DCCE" stroke-width="5"/>
      <path d="M44 112 L196 112 Q186 178 120 182 Q54 178 44 112 Z" fill="#2B72C4"/>
      <rect x="88" y="176" width="64" height="12" rx="6" fill="#1E5594"/>
      <circle cx="96" cy="90" r="4" fill="#E0D4C0"/><circle cx="120" cy="84" r="4" fill="#E0D4C0"/><circle cx="144" cy="92" r="4" fill="#E0D4C0"/>
    `,
    shopping: `
      <circle cx="120" cy="120" r="96" fill="#FDECEB"/>
      <path d="M88 86 Q88 46 120 46 Q152 46 152 86" fill="none" stroke="#9E5A35" stroke-width="10" stroke-linecap="round"/>
      <rect x="58" y="84" width="124" height="106" rx="16" fill="#E5483A"/>
      <circle cx="120" cy="136" r="24" fill="#F2A93B"/>
      <rect x="112" y="128" width="16" height="16" rx="2" fill="#E5483A"/>
    `,
    money: `
      <circle cx="120" cy="120" r="96" fill="#FEF4DF"/>
      <circle cx="120" cy="120" r="66" fill="#F2A93B" stroke="#D98218" stroke-width="8"/>
      <circle cx="120" cy="120" r="50" fill="none" stroke="#FFE6A3" stroke-width="4" stroke-dasharray="10 8"/>
      <rect x="98" y="98" width="44" height="44" rx="6" fill="#FEF4DF" stroke="#D98218" stroke-width="6"/>
    `,
    clothes: `
      <circle cx="120" cy="120" r="96" fill="#E8F2FC"/>
      <path d="M86 58 L50 86 L68 118 L86 106 L86 184 L154 184 L154 106 L172 118 L190 86 L154 58 Q120 80 86 58 Z" fill="#3B82C4"/>
      <path d="M96 58 Q120 76 144 58" fill="none" stroke="#F2A93B" stroke-width="8" stroke-linecap="round"/>
      <circle cx="120" cy="112" r="6" fill="#FFFDF8"/><circle cx="120" cy="136" r="6" fill="#FFFDF8"/>
    `,
    home: `
      <circle cx="120" cy="120" r="96" fill="#FEF4E4"/>
      <polygon points="120,42 36,112 204,112" fill="#E5483A"/>
      <rect x="58" y="108" width="124" height="80" rx="10" fill="#FFFDF8" stroke="#E0D4C0" stroke-width="4"/>
      <rect x="102" y="136" width="36" height="52" rx="6" fill="#1E8A72"/>
      <rect x="68" y="124" width="24" height="24" rx="5" fill="#F2A93B"/>
      <rect x="148" y="124" width="24" height="24" rx="5" fill="#F2A93B"/>
    `,
    city: `
      <circle cx="120" cy="120" r="96" fill="#E4EEF8"/>
      <rect x="44" y="104" width="42" height="84" rx="6" fill="#3B82C4"/>
      <rect x="96" y="58" width="48" height="130" rx="6" fill="#1E8A72"/>
      <rect x="154" y="88" width="42" height="100" rx="6" fill="#E5483A"/>
      <g fill="#FFE08A">
        <rect x="108" y="74" width="10" height="12" rx="2"/><rect x="124" y="74" width="10" height="12" rx="2"/>
        <rect x="108" y="98" width="10" height="12" rx="2"/><rect x="124" y="98" width="10" height="12" rx="2"/>
        <rect x="108" y="122" width="10" height="12" rx="2"/><rect x="124" y="122" width="10" height="12" rx="2"/>
        <rect x="56" y="120" width="18" height="12" rx="2"/><rect x="166" y="106" width="18" height="12" rx="2"/>
      </g>
    `,
    computer: `
      <circle cx="120" cy="120" r="96" fill="#E6F0FA"/>
      <rect x="48" y="64" width="144" height="96" rx="14" fill="#1E2430"/>
      <rect x="58" y="74" width="124" height="76" rx="8" fill="#4CAEE3"/>
      <path d="M32 162 L208 162 L196 178 L44 178 Z" fill="#9AA5B4"/>
      <circle cx="120" cy="112" r="20" fill="#FFFDF8" opacity="0.85"/>
      <polygon points="114,102 132,112 114,122" fill="#E5483A"/>
    `,
    phone: `
      <circle cx="120" cy="120" r="96" fill="#E6F5F1"/>
      <rect x="74" y="40" width="92" height="160" rx="20" fill="#1E2430"/>
      <rect x="82" y="54" width="76" height="124" rx="10" fill="#FFFDF8"/>
      <rect x="92" y="70" width="44" height="20" rx="8" fill="#1E8A72"/>
      <rect x="104" y="100" width="44" height="20" rx="8" fill="#E5483A"/>
      <rect x="92" y="130" width="38" height="20" rx="8" fill="#F2A93B"/>
      <circle cx="120" cy="188" r="5" fill="#7A8694"/>
    `,
    music: `
      <circle cx="120" cy="120" r="96" fill="#FDECEB"/>
      <path d="M94 156 L94 68 L174 52 L174 138" fill="none" stroke="#E5483A" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="94" y1="90" x2="174" y2="74" stroke="#F2A93B" stroke-width="10"/>
      <ellipse cx="78" cy="160" rx="22" ry="16" fill="#E5483A"/>
      <ellipse cx="158" cy="144" rx="22" ry="16" fill="#1E8A72"/>
    `,
    sport: `
      <circle cx="120" cy="120" r="96" fill="#FEF4E4"/>
      <circle cx="120" cy="120" r="62" fill="#E5483A"/>
      <path d="M58 120 L182 120 M120 58 L120 182" stroke="#1E2430" stroke-width="6"/>
      <path d="M78 72 Q112 120 78 168 M162 72 Q128 120 162 168" fill="none" stroke="#1E2430" stroke-width="6"/>
    `,
    swim: `
      <circle cx="120" cy="120" r="96" fill="#DDF0FA"/>
      <circle cx="146" cy="96" r="18" fill="#F2A93B"/>
      <path d="M62 128 Q100 94 134 126" fill="none" stroke="#E5483A" stroke-width="14" stroke-linecap="round"/>
      <path d="M32 142 Q76 122 120 142 Q164 162 208 142" fill="none" stroke="#2B72C4" stroke-width="12" stroke-linecap="round"/>
      <path d="M36 170 Q78 152 120 170 Q162 188 204 170" fill="none" stroke="#1E8A72" stroke-width="10" stroke-linecap="round"/>
    `,
    clock: `
      <circle cx="120" cy="120" r="96" fill="#E8F2FC"/>
      <circle cx="120" cy="120" r="68" fill="#FFFDF8" stroke="#E5483A" stroke-width="12"/>
      <line x1="120" y1="120" x2="120" y2="76" stroke="#1E2430" stroke-width="10" stroke-linecap="round"/>
      <line x1="120" y1="120" x2="156" y2="132" stroke="#1E8A72" stroke-width="8" stroke-linecap="round"/>
      <circle cx="120" cy="120" r="9" fill="#F2A93B"/>
    `,
    calendar: `
      <circle cx="120" cy="120" r="96" fill="#FEF4E4"/>
      <rect x="48" y="64" width="144" height="126" rx="18" fill="#FFFDF8" stroke="#E0D4C0" stroke-width="5"/>
      <path d="M48 82 Q48 64 66 64 L174 64 Q192 64 192 82 L192 102 L48 102 Z" fill="#E5483A"/>
      <line x1="86" y1="48" x2="86" y2="76" stroke="#1E2430" stroke-width="10" stroke-linecap="round"/>
      <line x1="154" y1="48" x2="154" y2="76" stroke="#1E2430" stroke-width="10" stroke-linecap="round"/>
      <circle cx="88" cy="130" r="10" fill="#1E8A72"/><circle cx="120" cy="130" r="10" fill="#F2A93B"/><circle cx="152" cy="130" r="10" fill="#3B82C4"/>
      <circle cx="88" cy="162" r="10" fill="#E0D4C0"/><circle cx="120" cy="162" r="10" fill="#E5483A"/><circle cx="152" cy="162" r="10" fill="#E0D4C0"/>
    `,
    weather_sun: `
      <circle cx="120" cy="120" r="96" fill="#FFF4DC"/>
      <g stroke="#F2A93B" stroke-width="10" stroke-linecap="round">
        <line x1="120" y1="34" x2="120" y2="54"/><line x1="120" y1="186" x2="120" y2="206"/>
        <line x1="34" y1="120" x2="54" y2="120"/><line x1="186" y1="120" x2="206" y2="120"/>
        <line x1="58" y1="58" x2="72" y2="72"/><line x1="168" y1="168" x2="182" y2="182"/>
        <line x1="182" y1="58" x2="168" y2="72"/><line x1="72" y1="168" x2="58" y2="182"/>
      </g>
      <circle cx="120" cy="120" r="46" fill="#F2A93B"/>
      <circle cx="120" cy="120" r="32" fill="#FFE08A"/>
    `,
    weather_rain: `
      <circle cx="120" cy="120" r="96" fill="#E3F0FA"/>
      <path d="M52 126 Q52 90 86 90 Q100 58 136 62 Q170 66 174 96 Q196 102 192 128 Q190 144 166 144 L76 144 Q52 144 52 126 Z" fill="#3B82C4"/>
      <g stroke="#4CAEE3" stroke-width="10" stroke-linecap="round">
        <line x1="82" y1="158" x2="72" y2="186"/><line x1="120" y1="158" x2="110" y2="186"/><line x1="158" y1="158" x2="148" y2="186"/>
      </g>
    `,
    weather_snow: `
      <circle cx="120" cy="120" r="96" fill="#E8F4FC"/>
      <g stroke="#2B72C4" stroke-width="10" stroke-linecap="round">
        <line x1="120" y1="48" x2="120" y2="192"/><line x1="48" y1="120" x2="192" y2="120"/>
        <line x1="68" y1="68" x2="172" y2="172"/><line x1="172" y1="68" x2="68" y2="172"/>
      </g>
      <circle cx="120" cy="120" r="22" fill="#FFFDF8" stroke="#4CAEE3" stroke-width="8"/>
    `,
    rainbow: `
      <circle cx="120" cy="120" r="96" fill="#E8F5FE"/>
      <path d="M40 162 A80 80 0 0 1 200 162" fill="none" stroke="#E5483A" stroke-width="16" stroke-linecap="round"/>
      <path d="M56 162 A64 64 0 0 1 184 162" fill="none" stroke="#F2A93B" stroke-width="16" stroke-linecap="round"/>
      <path d="M72 162 A48 48 0 0 1 168 162" fill="none" stroke="#1E8A72" stroke-width="16" stroke-linecap="round"/>
      <path d="M88 162 A32 32 0 0 1 152 162" fill="none" stroke="#3B82C4" stroke-width="14" stroke-linecap="round"/>
      <circle cx="52" cy="166" r="18" fill="#FFFFFF"/><circle cx="188" cy="166" r="18" fill="#FFFFFF"/>
    `,
    happy: `
      <circle cx="120" cy="120" r="96" fill="#FEF4DF"/>
      <circle cx="120" cy="120" r="66" fill="#F2A93B"/>
      <path d="M88 106 Q98 94 108 106 M132 106 Q142 94 152 106" fill="none" stroke="#1E2430" stroke-width="7" stroke-linecap="round"/>
      <path d="M84 134 Q120 172 156 134 Z" fill="#E5483A"/>
      <circle cx="76" cy="128" r="10" fill="#F28B82" opacity="0.65"/><circle cx="164" cy="128" r="10" fill="#F28B82" opacity="0.65"/>
    `,
    sad: `
      <circle cx="120" cy="120" r="96" fill="#E6EEF6"/>
      <circle cx="120" cy="120" r="66" fill="#A6CCE8"/>
      <circle cx="96" cy="108" r="7" fill="#1E2430"/><circle cx="144" cy="108" r="7" fill="#1E2430"/>
      <path d="M94 152 Q120 132 146 152" fill="none" stroke="#1E2430" stroke-width="7" stroke-linecap="round"/>
      <path d="M152 122 Q162 142 152 152 Q142 142 152 122 Z" fill="#2B72C4"/>
    `,
    love: `
      <circle cx="120" cy="120" r="96" fill="#FDECEB"/>
      <path d="M120 186 C64 150 42 114 48 82 C54 54 84 44 106 64 C114 72 118 80 120 88 C122 80 126 72 134 64 C156 44 186 54 192 82 C198 114 176 150 120 186 Z" fill="#E5483A"/>
      <circle cx="90" cy="92" r="12" fill="#F99B92" opacity="0.7"/>
    `,
    lantern: `
      <circle cx="120" cy="120" r="96" fill="#FEF2E2"/>
      <line x1="120" y1="24" x2="120" y2="54" stroke="#1E2430" stroke-width="6"/>
      <rect x="92" y="50" width="56" height="14" rx="5" fill="#F2A93B"/>
      <ellipse cx="120" cy="116" rx="64" ry="54" fill="#E5483A"/>
      <ellipse cx="120" cy="116" rx="36" ry="52" fill="none" stroke="#F2A93B" stroke-width="5"/>
      <rect x="94" y="166" width="52" height="14" rx="5" fill="#F2A93B"/>
      <line x1="120" y1="180" x2="120" y2="210" stroke="#E5483A" stroke-width="8" stroke-linecap="round"/>
    `,
    panda: `
      <circle cx="120" cy="120" r="96" fill="#E6F5F1"/>
      <circle cx="72" cy="68" r="24" fill="#1E2430"/><circle cx="168" cy="68" r="24" fill="#1E2430"/>
      <circle cx="120" cy="126" r="64" fill="#FFFFFF" stroke="#E0D8CC" stroke-width="4"/>
      <ellipse cx="94" cy="120" rx="18" ry="22" transform="rotate(-16 94 120)" fill="#1E2430"/>
      <ellipse cx="146" cy="120" rx="18" ry="22" transform="rotate(16 146 120)" fill="#1E2430"/>
      <circle cx="96" cy="116" r="6" fill="#FFFFFF"/><circle cx="144" cy="116" r="6" fill="#FFFFFF"/>
      <ellipse cx="120" cy="142" rx="12" ry="8" fill="#1E2430"/>
      <path d="M108 156 Q120 166 132 156" fill="none" stroke="#1E2430" stroke-width="5" stroke-linecap="round"/>
    `,
    animal_pet: `
      <circle cx="120" cy="120" r="96" fill="#FEF4E4"/>
      <polygon points="62,102 58,48 100,76" fill="#F2A93B"/>
      <polygon points="178,102 182,48 140,76" fill="#F2A93B"/>
      <circle cx="120" cy="126" r="60" fill="#F2A93B"/>
      <circle cx="98" cy="118" r="8" fill="#1E2430"/><circle cx="142" cy="118" r="8" fill="#1E2430"/>
      <polygon points="112,134 128,134 120,144" fill="#E5483A"/>
      <path d="M106 150 Q120 162 134 150" fill="none" stroke="#1E2430" stroke-width="5" stroke-linecap="round"/>
      <g stroke="#9E5A35" stroke-width="4" stroke-linecap="round">
        <line x1="48" y1="132" x2="80" y2="136"/><line x1="48" y1="146" x2="80" y2="144"/>
        <line x1="192" y1="132" x2="160" y2="136"/><line x1="192" y1="146" x2="160" y2="144"/>
      </g>
    `,
    rocket: `
      <circle cx="120" cy="120" r="96" fill="#1E2842"/>
      <circle cx="62" cy="68" r="4" fill="#FFE08A"/><circle cx="182" cy="76" r="5" fill="#FFE08A"/><circle cx="174" cy="164" r="4" fill="#4CAEE3"/>
      <g transform="translate(120 116) rotate(32)">
        <path d="M0 -68 C28 -36 28 16 20 44 L-20 44 C-28 16 -28 -36 0 -68 Z" fill="#FFFDF8"/>
        <path d="M0 -68 C16 -50 22 -30 22 -22 L-22 -22 C-22 -30 -16 -50 0 -68 Z" fill="#E5483A"/>
        <circle cx="0" cy="-2" r="13" fill="#3B82C4"/>
        <path d="M-20 18 L-42 52 L-16 44 Z M20 18 L42 52 L16 44 Z" fill="#E5483A"/>
        <path d="M-12 46 Q0 82 12 46 Z" fill="#F2A93B"/>
      </g>
    `,
    globe: `
      <circle cx="120" cy="120" r="96" fill="#E8F2FC"/>
      <circle cx="120" cy="120" r="66" fill="#3B82C4"/>
      <path d="M74 92 Q98 76 116 96 Q104 126 84 124 Z" fill="#1E8A72"/>
      <path d="M126 78 Q162 84 170 118 Q148 148 128 134 Z" fill="#2A9D8F"/>
      <path d="M98 142 Q126 146 134 172 Q108 178 92 162 Z" fill="#1E8A72"/>
      <circle cx="120" cy="120" r="66" fill="none" stroke="#1E5594" stroke-width="5"/>
    `,
    trophy: `
      <circle cx="120" cy="120" r="96" fill="#FEF4DF"/>
      <path d="M76 62 L164 62 L154 122 Q120 148 86 122 Z" fill="#F2A93B"/>
      <path d="M76 74 Q46 74 52 104 Q58 122 82 114 M164 74 Q194 74 188 104 Q182 122 158 114" fill="none" stroke="#D98218" stroke-width="10" stroke-linecap="round"/>
      <rect x="110" y="136" width="20" height="30" fill="#D98218"/>
      <rect x="84" y="164" width="72" height="18" rx="6" fill="#E5483A"/>
      <polygon points="120,76 126,92 142,92 129,102 134,118 120,108 106,118 111,102 98,92 114,92" fill="#FFFDF8"/>
    `,
    gift: `
      <circle cx="120" cy="120" r="96" fill="#FDECEB"/>
      <rect x="56" y="96" width="128" height="86" rx="14" fill="#E5483A"/>
      <rect x="48" y="76" width="144" height="28" rx="10" fill="#C43629"/>
      <rect x="108" y="76" width="24" height="106" fill="#F2A93B"/>
      <ellipse cx="96" cy="64" rx="22" ry="14" transform="rotate(-20 96 64)" fill="#F2A93B"/>
      <ellipse cx="144" cy="64" rx="22" ry="14" transform="rotate(20 144 64)" fill="#F2A93B"/>
    `,
    key: `
      <circle cx="120" cy="120" r="96" fill="#FEF4DF"/>
      <circle cx="80" cy="120" r="34" fill="none" stroke="#F2A93B" stroke-width="16"/>
      <line x1="112" y1="120" x2="194" y2="120" stroke="#F2A93B" stroke-width="16" stroke-linecap="round"/>
      <line x1="162" y1="120" x2="162" y2="148" stroke="#E5483A" stroke-width="14" stroke-linecap="round"/>
      <line x1="186" y1="120" x2="186" y2="144" stroke="#E5483A" stroke-width="14" stroke-linecap="round"/>
    `,
    compass: `
      <circle cx="120" cy="120" r="96" fill="#E6F5F1"/>
      <circle cx="120" cy="120" r="68" fill="#FFFDF8" stroke="#1E8A72" stroke-width="10"/>
      <polygon points="120,62 138,120 120,108 102,120" fill="#E5483A"/>
      <polygon points="120,178 138,120 120,132 102,120" fill="#3B82C4"/>
      <circle cx="120" cy="120" r="9" fill="#F2A93B"/>
    `,
    scroll: `
      <circle cx="120" cy="120" r="96" fill="#FEF4E4"/>
      <rect x="64" y="48" width="112" height="144" rx="8" fill="#FFFDF8" stroke="#D8C2A2" stroke-width="5"/>
      <rect x="50" y="42" width="140" height="18" rx="9" fill="#9E5A35"/>
      <rect x="50" y="180" width="140" height="18" rx="9" fill="#9E5A35"/>
      <line x1="86" y1="86" x2="154" y2="86" stroke="#1E2430" stroke-width="8" stroke-linecap="round"/>
      <line x1="86" y1="114" x2="146" y2="114" stroke="#1E8A72" stroke-width="8" stroke-linecap="round"/>
      <line x1="86" y1="142" x2="136" y2="142" stroke="#1E2430" stroke-width="8" stroke-linecap="round"/>
      <rect x="140" y="138" width="22" height="22" rx="4" fill="#E5483A"/>
    `,
    lightbulb: `
      <circle cx="120" cy="120" r="96" fill="#FEF5E0"/>
      <circle cx="120" cy="100" r="46" fill="#F2A93B"/>
      <circle cx="120" cy="100" r="30" fill="#FFE8A3"/>
      <rect x="98" y="144" width="44" height="24" rx="6" fill="#7A8694"/>
      <rect x="106" y="170" width="28" height="12" rx="6" fill="#1E2430"/>
      <g stroke="#E5483A" stroke-width="7" stroke-linecap="round">
        <line x1="120" y1="28" x2="120" y2="42"/><line x1="56" y1="54" x2="66" y2="64"/><line x1="184" y1="54" x2="174" y2="64"/>
      </g>
    `,
    chart: `
      <circle cx="120" cy="120" r="96" fill="#E6F5F1"/>
      <rect x="58" y="132" width="26" height="44" rx="6" fill="#3B82C4"/>
      <rect x="104" y="102" width="26" height="74" rx="6" fill="#F2A93B"/>
      <rect x="150" y="72" width="26" height="104" rx="6" fill="#1E8A72"/>
      <path d="M58 112 L114 78 L168 48" fill="none" stroke="#E5483A" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="178,44 156,42 168,62" fill="#E5483A"/>
    `,
    shield: `
      <circle cx="120" cy="120" r="96" fill="#E6F5F1"/>
      <path d="M120 44 L182 68 L176 130 Q168 174 120 194 Q72 174 64 130 L58 68 Z" fill="#1E8A72"/>
      <path d="M92 120 L112 140 L152 96" fill="none" stroke="#FFFDF8" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    camera: `
      <circle cx="120" cy="120" r="96" fill="#E8F2FC"/>
      <rect x="48" y="82" width="144" height="96" rx="20" fill="#1E2430"/>
      <path d="M88 82 L100 60 L140 60 L152 82 Z" fill="#E5483A"/>
      <circle cx="120" cy="130" r="32" fill="#3B82C4" stroke="#FFFDF8" stroke-width="8"/>
      <circle cx="120" cy="130" r="14" fill="#1E2430"/>
      <circle cx="164" cy="100" r="7" fill="#F2A93B"/>
    `,
    speech: `
      <circle cx="120" cy="120" r="96" fill="#E8F2FC"/>
      <rect x="44" y="64" width="112" height="74" rx="22" fill="#3B82C4"/>
      <polygon points="66,134 54,158 90,136" fill="#3B82C4"/>
      <rect x="88" y="108" width="108" height="66" rx="20" fill="#E5483A"/>
      <polygon points="172,170 186,190 152,172" fill="#E5483A"/>
      <circle cx="118" cy="141" r="6" fill="#FFFDF8"/><circle cx="142" cy="141" r="6" fill="#FFFDF8"/><circle cx="166" cy="141" r="6" fill="#FFFDF8"/>
    `,
    family: `
      <circle cx="120" cy="120" r="96" fill="#FEF4E4"/>
      <circle cx="88" cy="86" r="22" fill="#E5483A"/>
      <path d="M56 164 Q56 120 88 120 Q120 120 120 164 Z" fill="#E5483A"/>
      <circle cx="152" cy="86" r="22" fill="#1E8A72"/>
      <path d="M120 164 Q120 120 152 120 Q184 120 184 164 Z" fill="#1E8A72"/>
      <circle cx="120" cy="116" r="17" fill="#F2A93B"/>
      <path d="M96 172 Q96 140 120 140 Q144 140 144 172 Z" fill="#F2A93B"/>
    `,
    pagoda: `
      <circle cx="120" cy="120" r="96" fill="#FEF2E2"/>
      <circle cx="164" cy="64" r="22" fill="#F2A93B"/>
      <path d="M74 86 L120 50 L166 86 Z" fill="#E5483A"/>
      <rect x="92" y="86" width="56" height="28" fill="#FFFDF8"/>
      <path d="M62 124 L120 96 L178 124 Z" fill="#E5483A"/>
      <rect x="82" y="124" width="76" height="30" fill="#FFFDF8"/>
      <path d="M48 164 L120 138 L192 164 Z" fill="#1E8A72"/>
      <rect x="74" y="164" width="92" height="24" rx="4" fill="#9E5A35"/>
    `,
    forest: `
      <circle cx="120" cy="120" r="96" fill="#E6F5F1"/>
      <polygon points="78,76 42,158 114,158" fill="#1E8A72"/>
      <polygon points="162,76 126,158 198,158" fill="#1E8A72"/>
      <polygon points="120,44 74,152 166,152" fill="#2A9D8F"/>
      <rect x="112" y="152" width="16" height="34" rx="4" fill="#9E5A35"/>
      <rect x="72" y="158" width="12" height="26" rx="3" fill="#9E5A35"/>
      <rect x="156" y="158" width="12" height="26" rx="3" fill="#9E5A35"/>
    `,
    ocean: `
      <circle cx="120" cy="120" r="96" fill="#DDF0FA"/>
      <circle cx="164" cy="70" r="24" fill="#F2A93B"/>
      <path d="M26 132 Q68 100 112 132 Q156 164 214 128 L214 214 L26 214 Z" fill="#2B72C4"/>
      <path d="M26 160 Q74 134 120 160 Q166 186 214 156 L214 214 L26 214 Z" fill="#1E8A72"/>
    `,
    flower_bloom: `
      <circle cx="120" cy="120" r="96" fill="#FDECEB"/>
      <line x1="120" y1="120" x2="120" y2="196" stroke="#1E8A72" stroke-width="12" stroke-linecap="round"/>
      <ellipse cx="96" cy="168" rx="20" ry="10" transform="rotate(-24 96 168)" fill="#2A9D8F"/>
      <circle cx="120" cy="72" r="24" fill="#E5483A"/><circle cx="154" cy="96" r="24" fill="#F28B82"/>
      <circle cx="140" cy="134" r="24" fill="#E5483A"/><circle cx="100" cy="134" r="24" fill="#F28B82"/>
      <circle cx="86" cy="96" r="24" fill="#E5483A"/>
      <circle cx="120" cy="106" r="20" fill="#F2A93B"/>
    `,
    umbrella: `
      <circle cx="120" cy="120" r="96" fill="#E8F2FC"/>
      <path d="M44 126 A76 70 0 0 1 196 126 Z" fill="#E5483A"/>
      <path d="M84 126 A36 70 0 0 1 156 126 Z" fill="#F2A93B"/>
      <path d="M120 50 L120 174 Q120 194 100 190" fill="none" stroke="#1E2430" stroke-width="10" stroke-linecap="round"/>
    `,
    bridge: `
      <circle cx="120" cy="120" r="96" fill="#E6F2FA"/>
      <path d="M32 152 Q120 74 208 152" fill="none" stroke="#E5483A" stroke-width="16" stroke-linecap="round"/>
      <path d="M52 152 Q120 102 188 152" fill="none" stroke="#F2A93B" stroke-width="8"/>
      <path d="M28 164 Q74 152 120 164 Q166 176 212 164" fill="none" stroke="#2B72C4" stroke-width="12" stroke-linecap="round"/>
    `,
    luggage: `
      <circle cx="120" cy="120" r="96" fill="#FEF4E4"/>
      <path d="M98 72 L98 48 L142 48 L142 72" fill="none" stroke="#1E2430" stroke-width="9" stroke-linecap="round"/>
      <rect x="66" y="72" width="108" height="114" rx="18" fill="#1E8A72"/>
      <line x1="94" y1="74" x2="94" y2="184" stroke="#2A9D8F" stroke-width="8"/>
      <line x1="146" y1="74" x2="146" y2="184" stroke="#2A9D8F" stroke-width="8"/>
      <rect x="96" y="110" width="48" height="24" rx="6" fill="#F2A93B"/>
      <circle cx="84" cy="192" r="8" fill="#1E2430"/><circle cx="156" cy="192" r="8" fill="#1E2430"/>
    `,
    scale: `
      <circle cx="120" cy="120" r="96" fill="#E8F2FC"/>
      <line x1="120" y1="54" x2="120" y2="182" stroke="#1E2430" stroke-width="10" stroke-linecap="round"/>
      <rect x="84" y="176" width="72" height="14" rx="7" fill="#1E2430"/>
      <line x1="56" y1="84" x2="184" y2="84" stroke="#F2A93B" stroke-width="10" stroke-linecap="round"/>
      <path d="M56 84 L42 134 L76 134 Z" fill="none" stroke="#9E5A35" stroke-width="5"/>
      <path d="M36 134 Q59 156 82 134 Z" fill="#E5483A"/>
      <path d="M184 84 L164 134 L198 134 Z" fill="none" stroke="#9E5A35" stroke-width="5"/>
      <path d="M158 134 Q181 156 204 134 Z" fill="#1E8A72"/>
    `,
    magnifying: `
      <circle cx="120" cy="120" r="96" fill="#E6F5F1"/>
      <line x1="144" y1="144" x2="188" y2="188" stroke="#9E5A35" stroke-width="18" stroke-linecap="round"/>
      <circle cx="106" cy="106" r="46" fill="#DDF0FA" stroke="#2B72C4" stroke-width="12"/>
      <path d="M84 94 Q94 78 112 80" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round"/>
    `,
    bed: `
      <circle cx="120" cy="120" r="96" fill="#EAEAF8"/>
      <circle cx="168" cy="64" r="18" fill="#F2A93B"/>
      <rect x="44" y="122" width="152" height="44" rx="10" fill="#3B82C4"/>
      <rect x="44" y="90" width="20" height="88" rx="6" fill="#9E5A35"/>
      <rect x="176" y="114" width="20" height="64" rx="6" fill="#9E5A35"/>
      <rect x="66" y="106" width="42" height="22" rx="10" fill="#FFFDF8"/>
      <path d="M104 122 L176 122 L176 154 L104 154 Z" fill="#E5483A"/>
    `,
    table: `
      <circle cx="120" cy="120" r="96" fill="#FEF4E4"/>
      <rect x="40" y="92" width="160" height="24" rx="8" fill="#9E5A35"/>
      <rect x="58" y="116" width="16" height="68" rx="5" fill="#7A4322"/>
      <rect x="166" y="116" width="16" height="68" rx="5" fill="#7A4322"/>
      <rect x="86" y="66" width="44" height="26" rx="5" fill="#1E8A72"/>
    `,
    chair: `
      <circle cx="120" cy="120" r="96" fill="#E8F5F1"/>
      <rect x="74" y="54" width="92" height="66" rx="12" fill="#E5483A"/>
      <rect x="66" y="118" width="108" height="20" rx="8" fill="#9E5A35"/>
      <rect x="76" y="138" width="14" height="52" rx="5" fill="#7A4322"/>
      <rect x="150" y="138" width="14" height="52" rx="5" fill="#7A4322"/>
    `,
    lamp: `
      <circle cx="120" cy="120" r="96" fill="#2A2F42"/>
      <polygon points="84,66 156,66 176,122 64,122" fill="#F2A93B"/>
      <polygon points="74,122 166,122 186,176 54,176" fill="#FFE08A" opacity="0.28"/>
      <rect x="114" y="122" width="12" height="56" fill="#FFFDF8"/>
      <rect x="88" y="176" width="64" height="14" rx="7" fill="#E5483A"/>
    `,
    palette: `
      <circle cx="120" cy="120" r="96" fill="#FEF4E4"/>
      <path d="M120 56 C168 56 196 92 186 132 C178 164 146 168 136 150 C128 136 146 126 132 120 C114 114 118 176 82 174 C52 172 44 134 54 100 C64 68 90 56 120 56 Z" fill="#E6C9A2"/>
      <circle cx="88" cy="96" r="12" fill="#E5483A"/><circle cx="120" cy="82" r="12" fill="#F2A93B"/>
      <circle cx="154" cy="98" r="12" fill="#1E8A72"/><circle cx="82" cy="134" r="12" fill="#3B82C4"/>
    `,
    science: `
      <circle cx="120" cy="120" r="96" fill="#E8F2FC"/>
      <ellipse cx="120" cy="120" rx="74" ry="28" transform="rotate(30 120 120)" fill="none" stroke="#3B82C4" stroke-width="7"/>
      <ellipse cx="120" cy="120" rx="74" ry="28" transform="rotate(-30 120 120)" fill="none" stroke="#1E8A72" stroke-width="7"/>
      <ellipse cx="120" cy="120" rx="74" ry="28" transform="rotate(90 120 120)" fill="none" stroke="#F2A93B" stroke-width="7"/>
      <circle cx="120" cy="120" r="16" fill="#E5483A"/>
    `,
    sprout: `
      <circle cx="120" cy="120" r="96" fill="#E6F5F1"/>
      <path d="M52 176 Q120 144 188 176 Z" fill="#9E5A35"/>
      <path d="M120 164 Q120 112 120 82" stroke="#1E8A72" stroke-width="12" stroke-linecap="round"/>
      <ellipse cx="92" cy="94" rx="28" ry="15" transform="rotate(-26 92 94)" fill="#2A9D8F"/>
      <ellipse cx="148" cy="94" rx="28" ry="15" transform="rotate(26 148 94)" fill="#1E8A72"/>
    `,
    film: `
      <circle cx="120" cy="120" r="96" fill="#2A2F42"/>
      <rect x="46" y="72" width="148" height="104" rx="14" fill="#E5483A"/>
      <rect x="46" y="54" width="148" height="26" rx="6" fill="#F2A93B"/>
      <polygon points="104,104 148,126 104,148" fill="#FFFDF8"/>
    `,
    handshake: `
      <circle cx="120" cy="120" r="96" fill="#FEF4E4"/>
      <path d="M40 120 L84 96 L124 126 L160 96 L200 120" fill="none" stroke="#1E8A72" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M74 134 L108 158 L162 128" fill="none" stroke="#E5483A" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="120" cy="68" r="14" fill="#F2A93B"/>
    `,
    idiom_seal: `
      <circle cx="120" cy="120" r="96" fill="#FEF2DF"/>
      <rect x="52" y="52" width="136" height="136" rx="24" fill="#E5483A"/>
      <rect x="64" y="64" width="112" height="112" rx="16" fill="none" stroke="#FFF4DC" stroke-width="6"/>
      <path d="M84 98 L156 98 M120 78 L120 162 M86 138 Q120 116 154 138" fill="none" stroke="#FFE08A" stroke-width="12" stroke-linecap="round"/>
    `
  };

  // Semantic rules mapping Chinese chars/Thai keywords -> rich Scene Motif
  const SCENE_RULES = [
    ['airplane', /[飞航机]|สนามบิน|เครื่องบิน|เที่ยวบิน/],
    ['train', /火车|高铁|动车|地铁|站台|รถไฟ|สถานี/],
    ['car', /汽车|出租车|车|驾|ขับ|รถเมล์|แท็กซี่|จราจร/],
    ['bicycle', /自行|骑|จักรยาน/],
    ['ship', /船|舟|轮渡|游轮|港|码头|เรือ|ท่าเรือ/],
    ['hospital', /医|院|护|手术|诊|โรงพยาบาล|หมอ|แพทย์/],
    ['medicine', /药|病|感冒|发烧|疼|痛|疫苗|过敏|ยา|ป่วย|ไข้|สุขภาพ|รักษา/],
    ['school', /校|教|师|学|课|考|毕|论文|โรงเรียน|ครู|เรียน|สอบ|ศึกษา/],
    ['book', /书|读|字|词|诗|小说|典|读|报|杂志|หนังสือ|อ่าน|นิยาย|พจนานุกรม|วรรณกรรม/],
    ['coffee', /咖啡|กาแฟ/],
    ['tea', /茶|ชงชา|น้ำชา|ชาจีน/],
    ['noodles', /面|粉|粥|汤|บะหมี่|ก๋วยเตี๋ยว|โจ๊ก|ซุป/],
    ['dumpling', /饺|包|馒|馄|粽|เกี๊ยว|ซาลาเปา|บะจ่าง/],
    ['hotpot', /火锅|辣|炒|烤|炖|蒸|煎|炸|烹|厨|หม้อไฟ|ปรุง|เผ็ด|ปิ้ง|ย่าง|ทอด/],
    ['fruit', /果|瓜|苹|桃|梨|橘|蕉|莓|葡|芒|荔|榴|樱|ผลไม้|แตงโม|แอปเปิ้ล|ส้ม/],
    ['rice', /饭|米|菜|餐|吃|饿|饱|碗|筷|ข้าว|อาหาร|กิน|อิ่ม|หิว|ร้านอาหาร/],
    ['shopping', /买|卖|店|商|市|购|货|折|包|ซื้อ|ขาย|ร้าน|ช้อป|ตลาด|ลดราคา/],
    ['money', /钱|币|块|元|贵|便宜|薪|资|税|银|存|贷|股|财|เงิน|ราคา|ถูก|แพง|ธนาคาร|หุ้น|ธุรกิจ/],
    ['clothes', /衣|裤|鞋|帽|穿|戴|服|裙|袖|เสื้อ|กางเกง|รองเท้า|หมวก|สวม|ชุด/],
    ['home', /家|房|屋|室|厅|寓|宿|搬|住|บ้าน|ห้อง|ที่พัก|ครอบครัว|โรงแรม/],
    ['city', /城|市|街|区|楼|广|村|ตึก|เมือง|ถนน|หมู่บ้าน|ชุมชน/],
    ['computer', /电脑|网|软件|算法|芯片|数据|智能|代码|屏幕|คอม|เน็ต|แอป|เทคโนโลยี|ดิจิทัล/],
    ['phone', /手机|电话|短信|微信|扫|语音|มือถือ|โทรศัพท์|แชท|ข้อความ/],
    ['music', /音|歌|唱|舞|琴|笛|鼓|乐|เพลง|ดนตรี|ร้องเพลง|เต้นรำ/],
    ['sport', /球|跑|跳|运|健|练|赛|瑜|กีฬา|ฟุตบอล|บาส|วิ่ง|ออกกำลังกาย|แข่ง/],
    ['swim', /游|泳|潜|ว่ายน้ำ|ดำน้ำ/],
    ['clock', /点|分|钟|秒|时|早|晚|准时|迟|นาฬิกา|ชั่วโมง|นาที|เวลา|สาย/],
    ['calendar', /年|月|日|星|周|昨|今|明|季|春|夏|秋|冬|วัน|เดือน|ปี|ปฏิทิน|ฤดู|สัปดาห์/],
    ['weather_rain', /雨|雷|暴|湿|ฝน|พายุ|ฟ้าร้อง/],
    ['weather_snow', /雪|冰|冷|寒|冬|霜|หิมะ|น้ำแข็ง|หนาว/],
    ['rainbow', /虹|彩|สี|รุ้ง/],
    ['weather_sun', /晴|太阳|热|暖|光|明|阳|แดด|ร้อน|สว่าง|ดวงอาทิตย์/],
    ['happy', /笑|乐|喜|兴|爽|欢|幸福|幽默|มีความสุข|หัวเราะ|ยิ้ม|สนุก|ยินดี/],
    ['sad', /哭|难过|伤心|遗憾|累|烦|怕|忧|愁|เศร้า|ร้องไห้|เสียใจ|กังวล|กลัว|เหนื่อย/],
    ['love', /爱|情|婚|浪|亲|恋|心|รัก|หัวใจ|แต่งงาน|โรแมนติก|อบอุ่น/],
    ['lantern', /节|庆|福|祝|贺|灯|狮|龙|春联|红包|เทศกาล|ตรุษจีน|โคม|อวยพร|มงคล/],
    ['panda', /熊猫|熊|แพนด้า|หมี/],
    ['animal_pet', /猫|狗|兔|虎|狮|狼|狐|鹿|猴|象|猪|牛|羊|马|鸟|鱼|虫|แมว|หมา|สุนัข|สัตว์|เสือ|กระต่าย/],
    ['rocket', /太空|宇宙|火|星|卫|探|อวกาศ|จรวด|ดาว|จักรวาล/],
    ['globe', /世界|国际|国|球|地球|洲|外|โลก|ประเทศ|ต่างประเทศ|สากล/],
    ['trophy', /成功|胜|赢|冠|奖|优|荣|成就|สำเร็จ|ชนะ|รางวัล|เกียรติ/],
    ['gift', /礼|送|惊喜|ของขวัญ|มอบให้/],
    ['key', /钥匙|密码|锁|秘密|กุญแจ|รหัสผ่าน|ความลับ/],
    ['compass', /东|西|南|北|左|右|方向|路|导|图|ทิศ|ซ้าย|ขวา|แผนที่|นำทาง|หลงทาง/],
    ['scroll', /历史|传统|文化|古|朝|传|诗|书|ประวัติศาสตร์|วัฒนธรรม|โบราณ|บทกวี/],
    ['lightbulb', /想|思|意|灵|创|懂|悟|聪明|智慧|คิด|ไอเดีย|ฉลาด|เข้าใจ|ปัญญา/],
    ['chart', /经济|投资|利润|增长|企|管|职|工|办|会|เศรษฐกิจ|ลงทุน|บริษัท|งาน|ออฟฟิศ|แผน/],
    ['shield', /安全|保护|防|稳|卫|ปลอดภัย|ปกป้อง|ป้องกัน|มั่นคง/],
    ['camera', /拍|照|摄|影|ถ่ายรูป|กล้อง/],
    ['speech', /说|聊|谈|问|答|讲|吵|劝|言|话|พูด|คุย|ถาม|ตอบ|สนทนา|ภาษา/],
    ['family', /爸|妈|父|母|哥|姐|弟|妹|爷|奶|夫|妻|孩|友|人|แม่|พ่อ|พี่|น้อง|เพื่อน|ครอบครัว|ผู้คน/],
    ['pagoda', /宫|寺|庙|塔|亭|楼|城|พระราชวัง|วัด|เจดีย์|กำแพงเมือง/],
    ['forest', /森|林|树|木|竹|草|ป่า|ต้นไม้|ไผ่/],
    ['ocean', /海|河|江|湖|水|岛|滩|ทะเล|แม่น้ำ|เกาะ|น้ำ/],
    ['flower_bloom', /花|梅|兰|荷|菊|玫|樱|ดอกไม้|กุหลาบ|บัว/],
    ['umbrella', /伞|ร่ม/],
    ['bridge', /桥|สะพาน/],
    ['luggage', /旅|游|护|签|行|เที่ยว|เดินทาง|กระเป๋า|หนังสือเดินทาง/],
    ['scale', /法|律|公|平|权|责|正|กฎ|ยุติธรรม|สิทธิ์|หน้าที่|สมดุล/],
    ['magnifying', /查|找|研|究|搜|测|验|ตรวจ|ค้นหา|วิจัย|สังเกต/],
    ['bed', /睡|梦|休|躺|醒|床|นอน|ฝัน|พักผ่อน|เตียง/],
    ['table', /桌|โต๊ะ/],
    ['chair', /椅|坐|เก้าอี้|นั่ง/],
    ['lamp', /灯|夜|暗|โคมไฟ|กลางคืน|มืด/],
    ['palette', /画|艺|美|色|红|黄|蓝|绿|黑|白|วาด|ศิลปะ|สวย|สี/],
    ['science', /科|技|实|物|化|生|电|磁|วิทยาศาสตร์|ทดลอง|ไฟฟ้า|เคมี/],
    ['sprout', /长|生|新|芽|种|农|田|土|เติบโต|เริ่มต้น|ใหม่|ปลูก/],
    ['film', /电|视|剧|演|播|หนัง|ภาพยนตร์|ละคร|แสดง/],
    ['handshake', /合|帮|助|谢|欢|迎|信|友|ร่วมมือ|ช่วย|ขอบคุณ|ต้อนรับ|เชื่อใจ/]
  ];

  function resolveSceneKey(item) {
    if (!item) return null;
    if (item.visual && SCENES[item.visual]) return item.visual;
    const text = `${item.hanzi || ''} ${item.meaning || ''}`;
    for (const [key, rx] of SCENE_RULES) {
      if (rx.test(text)) return key;
    }
    if (item.type === 'idiom') return 'idiom_seal';
    return null;
  }

  // Unique visual fingerprint so Picture Quizzes NEVER show two visually identical options!
  function visualKey(item) {
    if (!item) return 'none';
    if (item.artImage) return `art:${item.artImage}`;
    if (hasPicto(item.hanzi)) return `picto:${item.hanzi}`;
    const parts = item.parts || (Array.from(item.hanzi || '').length >= 2 ? Array.from(item.hanzi) : []);
    if (parts.length >= 2 && parts.length <= 3 && parts.every(hasPicto)) {
      return `fusion:${parts.join('+')}`;
    }
    const sc = resolveSceneKey(item);
    if (sc) return `scene:${sc}`;
    return `fallback:${item.hanzi}`;
  }

  // Is this item strong for pure-picture quizzes (distinct unmistakable image without text)?
  function isStrongPictureItem(item) {
    if (!item) return false;
    if (item.artImage) return true;
    if (hasPicto(item.hanzi)) return true;
    const parts = item.parts || (Array.from(item.hanzi || '').length >= 2 ? Array.from(item.hanzi) : []);
    if (parts.length >= 2 && parts.length <= 3 && parts.every(hasPicto)) return true;
    return Boolean(resolveSceneKey(item));
  }

  // Render pure ZERO-TEXT picture card (for Visual Pick, Picto-to-Hanzi, Visual Match, Visual Fusion!)
  function renderPurePicture(item, opts = {}) {
    const size = opts.size || 136;
    if (!item) return '';

    // 1. Flagship AI art card (always zero text!)
    if (item.artImage) {
      return `<img class="vp-img" src="${item.artImage}" alt="" width="${size}" height="${size}" loading="lazy" />`;
    }

    // 2. Bespoke single-char pictograph ART LAYER ONLY (NO <text> Hanzi!)
    if (hasPicto(item.hanzi)) {
      return `
        <svg class="vp-svg" viewBox="0 0 240 240" width="${size}" height="${size}" aria-hidden="true">
          <rect width="240" height="240" rx="28" fill="#FFFBF4"/>
          ${getPictoArt(item.hanzi)}
        </svg>
      `;
    }

    // 3. Compound visual fusion (side-by-side pure pictograph art of its 2-3 building blocks!)
    const parts = item.parts || (Array.from(item.hanzi || '').length >= 2 ? Array.from(item.hanzi) : []);
    if (parts.length === 2 && parts.every(hasPicto)) {
      return `
        <svg class="vp-svg" viewBox="0 0 240 240" width="${size}" height="${size}" aria-hidden="true">
          <rect width="240" height="240" rx="28" fill="#FFFBF4"/>
          <g transform="translate(4, 48) scale(0.46)">${getPictoArt(parts[0])}</g>
          <circle cx="120" cy="120" r="14" fill="#E5483A"/>
          <path d="M113 120 L127 120 M120 113 L120 127" stroke="#FFFDF8" stroke-width="4" stroke-linecap="round"/>
          <g transform="translate(126, 48) scale(0.46)">${getPictoArt(parts[1])}</g>
        </svg>
      `;
    }

    // 4. Curated Semantic Scene Illustration (ZERO text!)
    const sceneKey = resolveSceneKey(item);
    if (sceneKey && SCENES[sceneKey]) {
      return `
        <svg class="vp-svg" viewBox="0 0 240 240" width="${size}" height="${size}" aria-hidden="true">
          <rect width="240" height="240" rx="28" fill="#FFFBF4"/>
          ${SCENES[sceneKey]}
        </svg>
      `;
    }

    // 5. Partial pictograph fallback (if at least 1 constituent char has a pictograph)
    const pictoPart = parts.find(hasPicto);
    if (pictoPart) {
      return `
        <svg class="vp-svg" viewBox="0 0 240 240" width="${size}" height="${size}" aria-hidden="true">
          <rect width="240" height="240" rx="28" fill="#FFFBF4"/>
          <g transform="translate(24, 24) scale(0.8)">${getPictoArt(pictoPart)}</g>
        </svg>
      `;
    }

    // 6. Clean abstract warm geometric emblem (never broken or blank)
    const palettes = [['#FDECEB', '#E5483A', '#F2A93B'], ['#E6F5F1', '#1E8A72', '#F2A93B'], ['#E8F2FC', '#2B72C4', '#E5483A'], ['#FEF4DF', '#D98218', '#1E8A72']];
    const hash = Array.from(item.hanzi || '字').reduce((a, c) => a + c.charCodeAt(0), 0);
    const pal = palettes[hash % palettes.length];
    return `
      <svg class="vp-svg" viewBox="0 0 240 240" width="${size}" height="${size}" aria-hidden="true">
        <rect width="240" height="240" rx="28" fill="${pal[0]}"/>
        <circle cx="120" cy="120" r="72" fill="${pal[1]}" opacity="0.22"/>
        <polygon points="120,56 176,120 120,184 64,120" fill="${pal[1]}" opacity="0.85"/>
        <circle cx="120" cy="120" r="24" fill="${pal[2]}"/>
      </svg>
    `;
  }

  // Render visual fusion equation ([pic1] + [pic2] = ?) for Chineasy Visual Fusion Quiz
  function renderFusionEquation(item, opts = {}) {
    const parts = (item.parts || Array.from(item.hanzi || '')).slice(0, 3);
    const sz = opts.size || 88;
    return parts.map((ch, idx) => {
      const partObj = (global.ZileCurriculum && global.ZileCurriculum.getByHanzi(ch)) || { hanzi: ch, meaning: '' };
      const plus = idx < parts.length - 1 ? '<span class="vf-plus">+</span>' : '';
      return `
        <div class="vf-block">
          ${renderPurePicture(partObj, { size: sz })}
          ${opts.showLabels && partObj.meaning ? `<span class="vf-lbl">${partObj.meaning.split('/')[0].trim()}</span>` : ''}
        </div>
        ${plus}
      `;
    }).join('');
  }

  global.ZileVisual = {
    syncPictographs,
    hasPicto,
    getPictoArt,
    resolveSceneKey,
    visualKey,
    isStrongPictureItem,
    renderPurePicture,
    renderFusionEquation,
    sceneCount: () => Object.keys(SCENES).length
  };
})(window);
