// ZìLè Interactive Pictograph Library: 62 bespoke SVG illustrations aligned to Simplified Hanzi building blocks
(function (global) {
  'use strict';

  const P = {
    // UNIT 1: Core 8 & Nature / Size / Direction
    '人': `
      <ellipse cx="120" cy="208" rx="68" ry="12" fill="#EFE4D2"/>
      <circle cx="120" cy="48" r="24" fill="#F2A93B"/>
      <path d="M90 42 Q120 14 150 42 Z" fill="#E5483A"/>
      <path d="M120 72 Q105 135 60 198" fill="none" stroke="#1E8A72" stroke-width="26" stroke-linecap="round"/>
      <path d="M115 104 Q142 152 184 198" fill="none" stroke="#E5483A" stroke-width="26" stroke-linecap="round"/>
      <circle cx="112" cy="48" r="3" fill="#1E2430"/>
      <circle cx="128" cy="48" r="3" fill="#1E2430"/>
      <path d="M114 57 Q120 63 126 57" fill="none" stroke="#1E2430" stroke-width="2.5" stroke-linecap="round"/>
    `,
    '口': `
      <circle cx="120" cy="122" r="88" fill="#FDECEB"/>
      <rect x="64" y="72" width="112" height="96" rx="26" fill="#E5483A"/>
      <rect x="78" y="86" width="84" height="68" rx="18" fill="#FFF8F0"/>
      <path d="M88 128 Q120 156 152 128 Z" fill="#F28B82"/>
      <path d="M36 96 Q24 120 36 144" fill="none" stroke="#F2A93B" stroke-width="6" stroke-linecap="round"/>
      <path d="M204 96 Q216 120 204 144" fill="none" stroke="#F2A93B" stroke-width="6" stroke-linecap="round"/>
      <path d="M22 108 Q14 120 22 132" fill="none" stroke="#1E8A72" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M218 108 Q226 120 218 132" fill="none" stroke="#1E8A72" stroke-width="4.5" stroke-linecap="round"/>
    `,
    '火': `
      <ellipse cx="120" cy="206" rx="70" ry="12" fill="#E8D8C3"/>
      <path d="M74 202 L166 184" stroke="#8C5230" stroke-width="12" stroke-linecap="round"/>
      <path d="M74 184 L166 202" stroke="#A9643B" stroke-width="12" stroke-linecap="round"/>
      <path d="M120 34 C156 84 176 128 158 176 C146 196 94 196 82 176 C64 128 84 84 120 34 Z" fill="#E5483A"/>
      <path d="M120 76 C142 108 148 142 136 172 C126 184 114 184 104 172 C92 142 98 108 120 76 Z" fill="#F2A93B"/>
      <path d="M120 120 C130 138 132 158 120 174 C108 158 110 138 120 120 Z" fill="#FFF3C4"/>
      <path d="M58 84 C68 94 74 114 64 126 C52 120 48 100 58 84 Z" fill="#F2A93B"/>
      <path d="M182 82 C192 98 188 118 176 124 C166 112 172 92 182 82 Z" fill="#F2A93B"/>
    `,
    '山': `
      <circle cx="178" cy="56" r="22" fill="#F2A93B" opacity="0.85"/>
      <path d="M36 192 L62 104 L92 162 L120 44 L148 162 L178 100 L204 192 Z" fill="#1E8A72"/>
      <path d="M120 44 L102 98 L120 88 L138 98 Z" fill="#FFF8F0" opacity="0.9"/>
      <path d="M62 104 L51 138 L62 132 L73 138 Z" fill="#FFF8F0" opacity="0.7"/>
      <path d="M178 100 L167 134 L178 128 L189 134 Z" fill="#FFF8F0" opacity="0.7"/>
      <rect x="30" y="182" width="180" height="18" rx="9" fill="#146352"/>
      <path d="M40 168 Q84 156 120 168 Q156 180 200 168" fill="none" stroke="#FFF8F0" stroke-width="6" stroke-linecap="round" opacity="0.7"/>
    `,
    '木': `
      <ellipse cx="120" cy="208" rx="74" ry="12" fill="#E8DEC8"/>
      <circle cx="120" cy="74" r="56" fill="#2A9D8F" opacity="0.9"/>
      <circle cx="80" cy="92" r="36" fill="#1E8A72"/>
      <circle cx="160" cy="92" r="36" fill="#1E8A72"/>
      <rect x="108" y="64" width="24" height="142" rx="10" fill="#9E5A35"/>
      <path d="M48 96 L192 96" stroke="#9E5A35" stroke-width="18" stroke-linecap="round"/>
      <path d="M114 114 Q86 164 48 196" fill="none" stroke="#9E5A35" stroke-width="16" stroke-linecap="round"/>
      <path d="M126 114 Q154 164 192 196" fill="none" stroke="#9E5A35" stroke-width="16" stroke-linecap="round"/>
    `,
    '日': `
      <g stroke="#F2A93B" stroke-width="8" stroke-linecap="round" opacity="0.85">
        <line x1="120" y1="16" x2="120" y2="34"/>
        <line x1="120" y1="206" x2="120" y2="224"/>
        <line x1="20" y1="120" x2="38" y2="120"/>
        <line x1="202" y1="120" x2="220" y2="120"/>
        <line x1="48" y1="48" x2="62" y2="62"/>
        <line x1="178" y1="178" x2="192" y2="192"/>
        <line x1="192" y1="48" x2="178" y2="62"/>
        <line x1="62" y1="178" x2="48" y2="192"/>
      </g>
      <rect x="64" y="48" width="112" height="144" rx="28" fill="#F2A93B"/>
      <rect x="78" y="62" width="84" height="116" rx="18" fill="#FFE08A"/>
      <rect x="72" y="110" width="96" height="20" rx="10" fill="#E5483A"/>
    `,
    '月': `
      <circle cx="122" cy="120" r="88" fill="#1E2B44" opacity="0.1"/>
      <path d="M84 44 L164 44 L164 186 Q164 202 146 198 L138 194" fill="#F2A93B" opacity="0.28"/>
      <path d="M156 44 C104 44 74 96 68 198 C98 184 114 146 116 100 C118 68 136 52 156 44 Z" fill="#F2A93B"/>
      <rect x="84" y="44" width="84" height="150" rx="24" fill="none" stroke="#E59819" stroke-width="12"/>
      <line x1="90" y1="96" x2="162" y2="96" stroke="#3B82C4" stroke-width="10" stroke-linecap="round" opacity="0.8"/>
      <line x1="86" y1="138" x2="162" y2="138" stroke="#3B82C4" stroke-width="10" stroke-linecap="round" opacity="0.8"/>
      <circle cx="48" cy="64" r="6" fill="#F2A93B"/>
      <circle cx="196" cy="84" r="5" fill="#F2A93B"/>
      <circle cx="192" cy="158" r="7" fill="#3B82C4" opacity="0.6"/>
    `,
    '水': `
      <ellipse cx="120" cy="206" rx="76" ry="12" fill="#D5ECF7"/>
      <path d="M120 36 L120 198 Q120 208 102 198" fill="none" stroke="#2B84C4" stroke-width="22" stroke-linecap="round"/>
      <path d="M46 102 L88 102 Q72 156 42 186" fill="none" stroke="#4CAEE3" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M188 76 Q158 104 134 118 Q162 156 198 186" fill="none" stroke="#1E8A72" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="52" cy="64" r="8" fill="#4CAEE3"/>
      <circle cx="188" cy="48" r="7" fill="#2B84C4"/>
      <circle cx="72" cy="192" r="6" fill="#4CAEE3"/>
    `,
    '大': `
      <ellipse cx="120" cy="208" rx="78" ry="12" fill="#EFE4D2"/>
      <circle cx="120" cy="48" r="22" fill="#F2A93B"/>
      <path d="M40 98 L200 98" stroke="#E5483A" stroke-width="22" stroke-linecap="round"/>
      <path d="M120 72 Q114 142 52 198" fill="none" stroke="#1E8A72" stroke-width="22" stroke-linecap="round"/>
      <path d="M120 112 Q148 156 188 198" fill="none" stroke="#1E8A72" stroke-width="22" stroke-linecap="round"/>
      <circle cx="40" cy="98" r="11" fill="#F2A93B"/>
      <circle cx="200" cy="98" r="11" fill="#F2A93B"/>
    `,
    '小': `
      <circle cx="120" cy="120" r="82" fill="#E6F5F1" opacity="0.7"/>
      <path d="M120 48 L120 184 Q120 198 104 190" fill="none" stroke="#1E8A72" stroke-width="20" stroke-linecap="round"/>
      <circle cx="120" cy="46" r="12" fill="#F2A93B"/>
      <path d="M74 106 Q56 138 46 154" fill="none" stroke="#E5483A" stroke-width="18" stroke-linecap="round"/>
      <path d="M166 106 Q184 138 194 154" fill="none" stroke="#E5483A" stroke-width="18" stroke-linecap="round"/>
      <circle cx="62" cy="134" r="12" fill="#FDECEB"/>
      <circle cx="178" cy="134" r="12" fill="#FDECEB"/>
    `,
    '上': `
      <rect x="34" y="182" width="172" height="22" rx="11" fill="#1E8A72"/>
      <rect x="108" y="54" width="22" height="134" rx="10" fill="#E5483A"/>
      <path d="M124 98 L178 98" stroke="#F2A93B" stroke-width="22" stroke-linecap="round"/>
      <polygon points="119,28 96,64 142,64" fill="#E5483A"/>
    `,
    '下': `
      <rect x="34" y="46" width="172" height="22" rx="11" fill="#3B82C4"/>
      <rect x="108" y="62" width="22" height="128" rx="10" fill="#E5483A"/>
      <path d="M132 104 Q162 118 180 134" fill="none" stroke="#F2A93B" stroke-width="20" stroke-linecap="round"/>
      <polygon points="119,214 96,178 142,178" fill="#E5483A"/>
    `,
    '中': `
      <circle cx="120" cy="112" r="68" fill="#FEF5E4"/>
      <rect x="52" y="76" width="136" height="72" rx="18" fill="#E5483A" opacity="0.88"/>
      <rect x="68" y="92" width="104" height="40" rx="10" fill="#FFF8F0"/>
      <line x1="120" y1="30" x2="120" y2="212" stroke="#1E8A72" stroke-width="18" stroke-linecap="round"/>
      <polygon points="120,20 104,46 136,46" fill="#F2A93B"/>
      <circle cx="120" cy="112" r="14" fill="#F2A93B"/>
    `,
    '天': `
      <path d="M36 58 Q72 28 118 42 Q160 22 204 56" fill="#D5ECF7"/>
      <line x1="48" y1="60" x2="192" y2="60" stroke="#3B82C4" stroke-width="22" stroke-linecap="round"/>
      <line x1="42" y1="108" x2="198" y2="108" stroke="#F2A93B" stroke-width="18" stroke-linecap="round"/>
      <path d="M120 68 Q112 146 50 198" fill="none" stroke="#E5483A" stroke-width="20" stroke-linecap="round"/>
      <path d="M120 116 Q150 162 192 198" fill="none" stroke="#E5483A" stroke-width="20" stroke-linecap="round"/>
    `,

    // UNIT 2: People, Family, Body & Heart
    '女': `
      <circle cx="122" cy="46" r="22" fill="#F2A93B"/>
      <circle cx="144" cy="36" r="10" fill="#E5483A"/>
      <path d="M40 100 L200 100" stroke="#F28B82" stroke-width="18" stroke-linecap="round"/>
      <path d="M114 68 L84 144 Q128 164 176 196" fill="none" stroke="#E5483A" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M158 100 Q144 166 56 198" fill="none" stroke="#1E8A72" stroke-width="20" stroke-linecap="round"/>
    `,
    '子': `
      <circle cx="120" cy="64" r="30" fill="#F2A93B"/>
      <circle cx="110" cy="62" r="3.5" fill="#1E2430"/>
      <circle cx="130" cy="62" r="3.5" fill="#1E2430"/>
      <path d="M112 72 Q120 79 128 72" fill="none" stroke="#1E2430" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="44" y1="124" x2="196" y2="124" stroke="#E5483A" stroke-width="22" stroke-linecap="round"/>
      <path d="M120 96 L120 186 Q120 202 98 194" fill="none" stroke="#3B82C4" stroke-width="26" stroke-linecap="round"/>
    `,
    '王': `
      <polygon points="62,56 88,26 120,48 152,26 178,56" fill="#F2A93B"/>
      <line x1="56" y1="62" x2="184" y2="62" stroke="#E59819" stroke-width="20" stroke-linecap="round"/>
      <line x1="68" y1="120" x2="172" y2="120" stroke="#E5483A" stroke-width="18" stroke-linecap="round"/>
      <line x1="42" y1="184" x2="198" y2="184" stroke="#1E8A72" stroke-width="22" stroke-linecap="round"/>
      <line x1="120" y1="62" x2="120" y2="184" stroke="#F2A93B" stroke-width="20" stroke-linecap="round"/>
      <circle cx="120" cy="120" r="12" fill="#FFF8F0"/>
    `,
    '门': `
      <rect x="52" y="42" width="136" height="162" rx="14" fill="#FDECEB"/>
      <rect x="56" y="56" width="58" height="146" rx="8" fill="#E5483A" opacity="0.88"/>
      <rect x="126" y="56" width="58" height="146" rx="8" fill="#E5483A" opacity="0.88"/>
      <circle cx="96" cy="132" r="9" fill="#F2A93B"/>
      <circle cx="144" cy="132" r="9" fill="#F2A93B"/>
      <path d="M40 50 L120 26 L200 50" fill="none" stroke="#1E2430" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    '目': `
      <ellipse cx="120" cy="120" rx="54" ry="84" fill="#FFF8F0" stroke="#1E8A72" stroke-width="14"/>
      <circle cx="120" cy="120" r="32" fill="#3B82C4"/>
      <circle cx="120" cy="120" r="14" fill="#1E2430"/>
      <circle cx="112" cy="112" r="5" fill="#FFFFFF"/>
      <line x1="78" y1="88" x2="162" y2="88" stroke="#1E8A72" stroke-width="8" opacity="0.45"/>
      <line x1="78" y1="152" x2="162" y2="152" stroke="#1E8A72" stroke-width="8" opacity="0.45"/>
    `,
    '耳': `
      <path d="M74 52 C148 34 188 82 174 146 C166 184 128 206 96 196 C78 190 76 168 92 158" fill="#F7C797" stroke="#E5483A" stroke-width="12" stroke-linecap="round"/>
      <path d="M98 84 C132 76 148 102 138 134 C132 152 114 156 106 144" fill="none" stroke="#C96F4B" stroke-width="10" stroke-linecap="round"/>
      <path d="M36 96 Q24 120 36 144" fill="none" stroke="#3B82C4" stroke-width="7" stroke-linecap="round"/>
      <path d="M52 106 Q44 120 52 134" fill="none" stroke="#3B82C4" stroke-width="6" stroke-linecap="round"/>
    `,
    '手': `
      <path d="M168 46 Q120 58 68 62" fill="none" stroke="#F2A93B" stroke-width="20" stroke-linecap="round"/>
      <line x1="58" y1="98" x2="182" y2="98" stroke="#E5483A" stroke-width="20" stroke-linecap="round"/>
      <line x1="42" y1="138" x2="198" y2="138" stroke="#E5483A" stroke-width="20" stroke-linecap="round"/>
      <path d="M122 58 L122 184 Q122 204 94 194" fill="none" stroke="#F2A93B" stroke-width="24" stroke-linecap="round"/>
      <circle cx="122" cy="118" r="24" fill="#FDE4C8" opacity="0.7"/>
    `,
    '心': `
      <path d="M120 194 C64 160 40 120 44 88 C48 60 76 48 98 64 C110 72 116 82 120 92 C124 82 130 72 142 64 C164 48 192 60 196 88 C200 120 176 160 120 194 Z" fill="#FDECEB"/>
      <path d="M68 112 Q84 184 152 178 Q174 176 178 148" fill="none" stroke="#E5483A" stroke-width="22" stroke-linecap="round"/>
      <circle cx="48" cy="136" r="14" fill="#E5483A"/>
      <circle cx="120" cy="84" r="15" fill="#F2A93B"/>
      <circle cx="192" cy="112" r="14" fill="#E5483A"/>
    `,
    '田': `
      <rect x="52" y="54" width="136" height="132" rx="18" fill="#1E8A72"/>
      <rect x="66" y="68" width="48" height="46" rx="8" fill="#77C68E"/>
      <rect x="126" y="68" width="48" height="46" rx="8" fill="#F2C85B"/>
      <rect x="66" y="126" width="48" height="46" rx="8" fill="#F2C85B"/>
      <rect x="126" y="126" width="48" height="46" rx="8" fill="#77C68E"/>
    `,
    '力': `
      <circle cx="120" cy="120" r="82" fill="#FEF5E4"/>
      <path d="M58 90 L176 90 Q174 166 150 196 Q134 202 122 188" fill="none" stroke="#E5483A" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M126 42 Q112 136 52 198" fill="none" stroke="#F2A93B" stroke-width="22" stroke-linecap="round"/>
      <path d="M188 52 L204 38 M194 74 L214 68" stroke="#1E8A72" stroke-width="7" stroke-linecap="round"/>
    `,
    '言': `
      <circle cx="120" cy="46" r="12" fill="#F2A93B"/>
      <line x1="48" y1="74" x2="192" y2="74" stroke="#3B82C4" stroke-width="14" stroke-linecap="round"/>
      <line x1="66" y1="102" x2="174" y2="102" stroke="#1E8A72" stroke-width="12" stroke-linecap="round"/>
      <line x1="66" y1="126" x2="174" y2="126" stroke="#1E8A72" stroke-width="12" stroke-linecap="round"/>
      <rect x="74" y="148" width="92" height="52" rx="14" fill="#E5483A"/>
      <rect x="88" y="160" width="64" height="28" rx="8" fill="#FFF8F0"/>
    `,
    '开': `
      <rect x="52" y="54" width="136" height="136" rx="20" fill="#FEF5E4"/>
      <line x1="56" y1="68" x2="184" y2="68" stroke="#E5483A" stroke-width="18" stroke-linecap="round"/>
      <line x1="38" y1="122" x2="202" y2="122" stroke="#F2A93B" stroke-width="18" stroke-linecap="round"/>
      <path d="M92 68 Q90 156 64 198" fill="none" stroke="#1E8A72" stroke-width="18" stroke-linecap="round"/>
      <line x1="152" y1="68" x2="152" y2="198" stroke="#1E8A72" stroke-width="18" stroke-linecap="round"/>
      <circle cx="120" cy="96" r="12" fill="#F2A93B"/>
    `,

    // UNIT 3: Numbers, Time & Light
    '一': `
      <line x1="36" y1="120" x2="204" y2="120" stroke="#E5483A" stroke-width="24" stroke-linecap="round"/>
      <circle cx="120" cy="120" r="24" fill="#F2A93B"/>
    `,
    '二': `
      <line x1="56" y1="84" x2="184" y2="84" stroke="#E5483A" stroke-width="22" stroke-linecap="round"/>
      <line x1="36" y1="164" x2="204" y2="164" stroke="#1E8A72" stroke-width="24" stroke-linecap="round"/>
      <circle cx="88" cy="84" r="14" fill="#F2A93B"/>
      <circle cx="152" cy="164" r="14" fill="#F2A93B"/>
    `,
    '三': `
      <line x1="56" y1="64" x2="184" y2="64" stroke="#E5483A" stroke-width="20" stroke-linecap="round"/>
      <line x1="68" y1="120" x2="172" y2="120" stroke="#F2A93B" stroke-width="20" stroke-linecap="round"/>
      <line x1="36" y1="176" x2="204" y2="176" stroke="#1E8A72" stroke-width="22" stroke-linecap="round"/>
    `,
    '四': `
      <rect x="46" y="64" width="148" height="114" rx="22" fill="#3B82C4" opacity="0.22" stroke="#3B82C4" stroke-width="14"/>
      <circle cx="86" cy="98" r="14" fill="#E5483A"/>
      <circle cx="154" cy="98" r="14" fill="#F2A93B"/>
      <circle cx="86" cy="144" r="14" fill="#1E8A72"/>
      <circle cx="154" cy="144" r="14" fill="#3B82C4"/>
    `,
    '五': `
      <rect x="52" y="54" width="136" height="132" rx="18" fill="#FEF5E4"/>
      <line x1="54" y1="62" x2="186" y2="62" stroke="#E5483A" stroke-width="18" stroke-linecap="round"/>
      <line x1="38" y1="184" x2="202" y2="184" stroke="#1E8A72" stroke-width="20" stroke-linecap="round"/>
      <path d="M114 62 L96 184" stroke="#F2A93B" stroke-width="18" stroke-linecap="round"/>
      <path d="M68 118 L162 118 L152 184" fill="none" stroke="#3B82C4" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    '六': `
      <circle cx="120" cy="52" r="16" fill="#F2A93B"/>
      <line x1="38" y1="92" x2="202" y2="92" stroke="#E5483A" stroke-width="20" stroke-linecap="round"/>
      <path d="M96 122 Q74 164 48 192" fill="none" stroke="#1E8A72" stroke-width="20" stroke-linecap="round"/>
      <path d="M144 122 Q166 164 192 192" fill="none" stroke="#3B82C4" stroke-width="20" stroke-linecap="round"/>
    `,
    '七': `
      <circle cx="120" cy="120" r="82" fill="#E6F5F1"/>
      <line x1="42" y1="114" x2="196" y2="92" stroke="#E5483A" stroke-width="20" stroke-linecap="round"/>
      <path d="M104 44 L104 166 Q104 192 146 192 L182 192 Q196 192 196 166" fill="none" stroke="#1E8A72" stroke-width="22" stroke-linecap="round"/>
    `,
    '八': `
      <circle cx="120" cy="120" r="82" fill="#FEF5E4"/>
      <path d="M98 76 Q82 146 42 192" fill="none" stroke="#E5483A" stroke-width="24" stroke-linecap="round"/>
      <path d="M138 56 Q160 138 202 192" fill="none" stroke="#1E8A72" stroke-width="24" stroke-linecap="round"/>
    `,
    '九': `
      <circle cx="120" cy="120" r="82" fill="#FDECEB"/>
      <path d="M106 42 Q100 144 46 196" fill="none" stroke="#3B82C4" stroke-width="22" stroke-linecap="round"/>
      <path d="M52 96 L154 96 L146 174 Q146 194 176 194 L196 194 Q202 194 202 170" fill="none" stroke="#E5483A" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    '十': `
      <circle cx="120" cy="120" r="78" fill="#FEF5E4"/>
      <line x1="36" y1="116" x2="204" y2="116" stroke="#E5483A" stroke-width="24" stroke-linecap="round"/>
      <line x1="120" y1="36" x2="120" y2="204" stroke="#1E8A72" stroke-width="24" stroke-linecap="round"/>
      <circle cx="120" cy="116" r="16" fill="#F2A93B"/>
    `,
    '今': `
      <polygon points="120,38 42,112 198,112" fill="#E5483A" opacity="0.22"/>
      <path d="M42 112 L120 40 L198 112" fill="none" stroke="#E5483A" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="120" cy="96" r="14" fill="#F2A93B"/>
      <path d="M68 136 L168 136 L132 198" fill="none" stroke="#1E8A72" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    '年': `
      <path d="M84 40 Q68 80 48 102" fill="none" stroke="#1E8A72" stroke-width="18" stroke-linecap="round"/>
      <line x1="78" y1="74" x2="188" y2="74" stroke="#F2A93B" stroke-width="18" stroke-linecap="round"/>
      <line x1="72" y1="114" x2="178" y2="114" stroke="#F2A93B" stroke-width="16" stroke-linecap="round"/>
      <line x1="40" y1="156" x2="200" y2="156" stroke="#E5483A" stroke-width="18" stroke-linecap="round"/>
      <line x1="128" y1="74" x2="128" y2="206" stroke="#1E8A72" stroke-width="18" stroke-linecap="round"/>
      <circle cx="176" cy="54" r="14" fill="#F2A93B"/>
    `,
    '早': `
      <rect x="64" y="40" width="112" height="76" rx="22" fill="#F2A93B"/>
      <rect x="78" y="54" width="84" height="48" rx="14" fill="#FFE08A"/>
      <line x1="74" y1="78" x2="166" y2="78" stroke="#E5483A" stroke-width="12" stroke-linecap="round"/>
      <line x1="36" y1="154" x2="204" y2="154" stroke="#1E8A72" stroke-width="20" stroke-linecap="round"/>
      <line x1="120" y1="116" x2="120" y2="204" stroke="#1E8A72" stroke-width="20" stroke-linecap="round"/>
    `,
    '白': `
      <circle cx="120" cy="126" r="82" fill="#F3F7FA"/>
      <polygon points="120,26 102,68 138,68" fill="#F2A93B"/>
      <rect x="66" y="72" width="108" height="122" rx="22" fill="#FFFFFF" stroke="#3B82C4" stroke-width="14"/>
      <line x1="74" y1="132" x2="166" y2="132" stroke="#A6CCE8" stroke-width="12"/>
    `,

    // UNIT 4: Animals & Nature
    '马': `
      <path d="M62 62 L156 62 L144 128 L184 128 Q182 184 156 196 L132 190" fill="none" stroke="#A95C3A" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M84 62 L66 130 L176 130" fill="none" stroke="#E5483A" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="48" y1="164" x2="152" y2="164" stroke="#F2A93B" stroke-width="16" stroke-linecap="round"/>
      <circle cx="148" cy="46" r="14" fill="#A95C3A"/>
      <circle cx="153" cy="44" r="3" fill="#FFF8F0"/>
    `,
    '牛': `
      <path d="M72 48 Q64 90 48 110" fill="none" stroke="#A95C3A" stroke-width="18" stroke-linecap="round"/>
      <path d="M66 86 Q120 100 182 84" fill="none" stroke="#A95C3A" stroke-width="18" stroke-linecap="round"/>
      <line x1="38" y1="138" x2="202" y2="138" stroke="#E5483A" stroke-width="20" stroke-linecap="round"/>
      <line x1="122" y1="42" x2="122" y2="204" stroke="#1E8A72" stroke-width="20" stroke-linecap="round"/>
      <circle cx="122" cy="138" r="16" fill="#F2A93B"/>
    `,
    '羊': `
      <path d="M84 40 Q94 64 102 74" fill="none" stroke="#F2A93B" stroke-width="16" stroke-linecap="round"/>
      <path d="M156 40 Q146 64 138 74" fill="none" stroke="#F2A93B" stroke-width="16" stroke-linecap="round"/>
      <circle cx="120" cy="118" r="56" fill="#FFF8F0" stroke="#DDD2C2" stroke-width="8"/>
      <line x1="60" y1="84" x2="180" y2="84" stroke="#E5483A" stroke-width="16" stroke-linecap="round"/>
      <line x1="68" y1="120" x2="172" y2="120" stroke="#1E8A72" stroke-width="16" stroke-linecap="round"/>
      <line x1="42" y1="158" x2="198" y2="158" stroke="#1E8A72" stroke-width="18" stroke-linecap="round"/>
      <line x1="120" y1="84" x2="120" y2="206" stroke="#A95C3A" stroke-width="18" stroke-linecap="round"/>
    `,
    '鸟': `
      <ellipse cx="120" cy="122" rx="68" ry="62" fill="#FDECEB"/>
      <path d="M116 38 L104 62" stroke="#F2A93B" stroke-width="14" stroke-linecap="round"/>
      <path d="M78 62 L156 62 L152 114 L78 114 Z" fill="#E5483A" opacity="0.82"/>
      <circle cx="116" cy="86" r="10" fill="#FFF8F0"/>
      <circle cx="118" cy="86" r="5" fill="#1E2430"/>
      <path d="M78 114 L78 148 L184 148 Q182 194 154 202 L132 194" fill="none" stroke="#E5483A" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="42" y1="172" x2="148" y2="172" stroke="#1E8A72" stroke-width="14" stroke-linecap="round"/>
    `,
    '鱼': `
      <polygon points="116,38 70,84 156,84" fill="#F2A93B"/>
      <rect x="66" y="84" width="108" height="78" rx="20" fill="#E5483A"/>
      <line x1="120" y1="84" x2="120" y2="162" stroke="#FFF8F0" stroke-width="8" opacity="0.7"/>
      <line x1="66" y1="124" x2="174" y2="124" stroke="#FFF8F0" stroke-width="8" opacity="0.7"/>
      <line x1="42" y1="188" x2="198" y2="188" stroke="#3B82C4" stroke-width="20" stroke-linecap="round"/>
      <circle cx="96" cy="68" r="6" fill="#1E2430"/>
    `,
    '虫': `
      <rect x="66" y="76" width="108" height="58" rx="18" fill="#1E8A72"/>
      <rect x="82" y="90" width="76" height="30" rx="10" fill="#E6F5F1"/>
      <line x1="120" y1="38" x2="120" y2="184" stroke="#F2A93B" stroke-width="18" stroke-linecap="round"/>
      <path d="M56 192 Q120 184 182 172" fill="none" stroke="#E5483A" stroke-width="18" stroke-linecap="round"/>
      <circle cx="184" cy="186" r="14" fill="#E5483A"/>
    `,
    '雨': `
      <path d="M52 68 Q62 36 102 44 Q126 24 158 44 Q192 42 192 70 Z" fill="#A6CCE8"/>
      <line x1="48" y1="62" x2="192" y2="62" stroke="#3B82C4" stroke-width="16" stroke-linecap="round"/>
      <path d="M54 96 L186 96 L186 190" fill="none" stroke="#3B82C4" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="54" y1="96" x2="54" y2="190" stroke="#3B82C4" stroke-width="14" stroke-linecap="round"/>
      <line x1="120" y1="62" x2="120" y2="192" stroke="#3B82C4" stroke-width="14" stroke-linecap="round"/>
      <circle cx="86" cy="126" r="10" fill="#4CAEE3"/>
      <circle cx="86" cy="162" r="10" fill="#4CAEE3"/>
      <circle cx="154" cy="126" r="10" fill="#4CAEE3"/>
      <circle cx="154" cy="162" r="10" fill="#4CAEE3"/>
    `,
    '云': `
      <path d="M44 134 Q44 96 82 96 Q96 64 134 68 Q170 72 174 102 Q200 108 196 138 Q194 168 158 168 L74 168 Q44 168 44 134 Z" fill="#D5ECF7"/>
      <line x1="68" y1="74" x2="172" y2="74" stroke="#3B82C4" stroke-width="18" stroke-linecap="round"/>
      <line x1="42" y1="116" x2="198" y2="116" stroke="#3B82C4" stroke-width="18" stroke-linecap="round"/>
      <path d="M114 118 L72 184 L176 174" fill="none" stroke="#F2A93B" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="180" cy="182" r="12" fill="#F2A93B"/>
    `,
    '土': `
      <path d="M36 184 Q120 124 204 184 Z" fill="#C48B5C"/>
      <line x1="62" y1="116" x2="178" y2="116" stroke="#9E5A35" stroke-width="20" stroke-linecap="round"/>
      <line x1="36" y1="184" x2="204" y2="184" stroke="#7A4322" stroke-width="22" stroke-linecap="round"/>
      <line x1="120" y1="48" x2="120" y2="184" stroke="#1E8A72" stroke-width="20" stroke-linecap="round"/>
      <ellipse cx="102" cy="56" rx="18" ry="10" transform="rotate(-28 102 56)" fill="#2A9D8F"/>
      <ellipse cx="138" cy="56" rx="18" ry="10" transform="rotate(28 138 56)" fill="#2A9D8F"/>
    `,
    '石': `
      <line x1="42" y1="68" x2="198" y2="68" stroke="#6E7887" stroke-width="22" stroke-linecap="round"/>
      <path d="M106 68 Q84 140 44 176" fill="none" stroke="#6E7887" stroke-width="20" stroke-linecap="round"/>
      <rect x="86" y="122" width="94" height="72" rx="22" fill="#9AA5B4"/>
      <rect x="102" y="138" width="62" height="40" rx="12" fill="#E3E8EE"/>
    `,
    '竹': `
      <line x1="86" y1="88" x2="86" y2="202" stroke="#1E8A72" stroke-width="18" stroke-linecap="round"/>
      <line x1="164" y1="88" x2="164" y2="202" stroke="#1E8A72" stroke-width="18" stroke-linecap="round"/>
      <path d="M72 44 L48 100 M64 78 L112 78" fill="none" stroke="#2A9D8F" stroke-width="14" stroke-linecap="round"/>
      <path d="M148 44 L126 100 M142 78 L194 78" fill="none" stroke="#2A9D8F" stroke-width="14" stroke-linecap="round"/>
      <line x1="76" y1="142" x2="96" y2="142" stroke="#F2A93B" stroke-width="6"/>
      <line x1="154" y1="142" x2="174" y2="142" stroke="#F2A93B" stroke-width="6"/>
    `,
    '花': `
      <line x1="46" y1="64" x2="194" y2="64" stroke="#1E8A72" stroke-width="16" stroke-linecap="round"/>
      <line x1="88" y1="40" x2="88" y2="86" stroke="#2A9D8F" stroke-width="14" stroke-linecap="round"/>
      <line x1="152" y1="40" x2="152" y2="86" stroke="#2A9D8F" stroke-width="14" stroke-linecap="round"/>
      <circle cx="120" cy="144" r="30" fill="#E5483A" opacity="0.22"/>
      <circle cx="96" cy="128" r="22" fill="#F28B82"/>
      <circle cx="144" cy="128" r="22" fill="#F28B82"/>
      <circle cx="96" cy="166" r="22" fill="#E5483A"/>
      <circle cx="144" cy="166" r="22" fill="#E5483A"/>
      <circle cx="120" cy="147" r="18" fill="#F2A93B"/>
    `,

    // UNIT 5: Daily Life, Food, Travel & Conversation
    '家': `
      <path d="M40 84 L120 34 L200 84" fill="#E5483A" opacity="0.2"/>
      <path d="M42 84 L120 38 L198 84" fill="none" stroke="#E5483A" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="122" cy="146" rx="50" ry="38" fill="#F9C6C2"/>
      <circle cx="104" cy="138" r="5" fill="#1E2430"/>
      <circle cx="140" cy="138" r="5" fill="#1E2430"/>
      <ellipse cx="122" cy="154" rx="16" ry="11" fill="#E5483A"/>
      <circle cx="116" cy="154" r="3" fill="#FFF8F0"/>
      <circle cx="128" cy="154" r="3" fill="#FFF8F0"/>
    `,
    '车': `
      <circle cx="72" cy="158" r="24" fill="#1E2430" opacity="0.25"/>
      <circle cx="168" cy="158" r="24" fill="#1E2430" opacity="0.25"/>
      <line x1="56" y1="68" x2="184" y2="68" stroke="#E5483A" stroke-width="18" stroke-linecap="round"/>
      <path d="M98 44 L68 122 L170 122" fill="none" stroke="#F2A93B" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="40" y1="160" x2="200" y2="160" stroke="#3B82C4" stroke-width="20" stroke-linecap="round"/>
      <line x1="122" y1="74" x2="122" y2="204" stroke="#1E8A72" stroke-width="18" stroke-linecap="round"/>
    `,
    '出': `
      <path d="M62 84 L62 126 L178 126 L178 84" fill="none" stroke="#1E8A72" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M52 146 L52 192 L188 192 L188 146" fill="none" stroke="#E5483A" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="120" y1="42" x2="120" y2="192" stroke="#F2A93B" stroke-width="18" stroke-linecap="round"/>
      <polygon points="120,24 100,56 140,56" fill="#F2A93B"/>
    `,
    '入': `
      <polygon points="120,188 46,188 120,80 194,188" fill="#E6F5F1"/>
      <path d="M116 96 Q84 152 44 196" fill="none" stroke="#1E8A72" stroke-width="22" stroke-linecap="round"/>
      <path d="M92 52 Q144 128 198 196" fill="none" stroke="#E5483A" stroke-width="22" stroke-linecap="round"/>
      <polygon points="120,196 102,166 138,166" fill="#F2A93B"/>
    `,
    '米': `
      <circle cx="120" cy="120" r="78" fill="#FEF5E4"/>
      <line x1="42" y1="116" x2="198" y2="116" stroke="#E59819" stroke-width="18" stroke-linecap="round"/>
      <line x1="120" y1="38" x2="120" y2="202" stroke="#E59819" stroke-width="18" stroke-linecap="round"/>
      <ellipse cx="76" cy="76" rx="14" ry="20" transform="rotate(-35 76 76)" fill="#FFFFFF" stroke="#E59819" stroke-width="5"/>
      <ellipse cx="164" cy="76" rx="14" ry="20" transform="rotate(35 164 76)" fill="#FFFFFF" stroke="#E59819" stroke-width="5"/>
      <ellipse cx="76" cy="164" rx="14" ry="20" transform="rotate(35 76 164)" fill="#FFFFFF" stroke="#E59819" stroke-width="5"/>
      <ellipse cx="164" cy="164" rx="14" ry="20" transform="rotate(-35 164 164)" fill="#FFFFFF" stroke="#E59819" stroke-width="5"/>
    `,
    '果': `
      <circle cx="120" cy="86" r="46" fill="#F2A93B"/>
      <circle cx="120" cy="86" r="32" fill="#FFE08A"/>
      <line x1="120" y1="42" x2="120" y2="204" stroke="#9E5A35" stroke-width="18" stroke-linecap="round"/>
      <line x1="44" y1="144" x2="196" y2="144" stroke="#1E8A72" stroke-width="18" stroke-linecap="round"/>
      <path d="M116 144 Q88 176 52 200" fill="none" stroke="#9E5A35" stroke-width="16" stroke-linecap="round"/>
      <path d="M124 144 Q152 176 188 200" fill="none" stroke="#9E5A35" stroke-width="16" stroke-linecap="round"/>
    `,
    '茶': `
      <line x1="52" y1="60" x2="188" y2="60" stroke="#1E8A72" stroke-width="16" stroke-linecap="round"/>
      <line x1="90" y1="38" x2="90" y2="78" stroke="#2A9D8F" stroke-width="14" stroke-linecap="round"/>
      <line x1="150" y1="38" x2="150" y2="78" stroke="#2A9D8F" stroke-width="14" stroke-linecap="round"/>
      <path d="M48 130 L120 82 L192 130" fill="none" stroke="#E5483A" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M72 146 L168 146 L156 196 Q120 208 84 196 Z" fill="#1E8A72" opacity="0.28"/>
      <line x1="120" y1="120" x2="120" y2="202" stroke="#1E8A72" stroke-width="16" stroke-linecap="round"/>
    `,
    '吃': `
      <rect x="44" y="84" width="52" height="68" rx="14" fill="#E5483A"/>
      <rect x="54" y="96" width="32" height="44" rx="8" fill="#FFF8F0"/>
      <path d="M128 48 L112 96 M124 78 L194 78" fill="none" stroke="#1E8A72" stroke-width="16" stroke-linecap="round"/>
      <path d="M112 120 L182 120 L124 176 Q116 194 156 194 L196 194" fill="none" stroke="#F2A93B" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    '国': `
      <rect x="48" y="44" width="144" height="156" rx="18" fill="#FDECEB" stroke="#E5483A" stroke-width="18"/>
      <line x1="80" y1="84" x2="160" y2="84" stroke="#1E8A72" stroke-width="14" stroke-linecap="round"/>
      <line x1="84" y1="122" x2="156" y2="122" stroke="#1E8A72" stroke-width="14" stroke-linecap="round"/>
      <line x1="74" y1="162" x2="166" y2="162" stroke="#1E8A72" stroke-width="14" stroke-linecap="round"/>
      <line x1="120" y1="84" x2="120" y2="162" stroke="#1E8A72" stroke-width="14" stroke-linecap="round"/>
      <circle cx="148" cy="144" r="10" fill="#F2A93B"/>
    `,
    '我': `
      <circle cx="120" cy="120" r="82" fill="#FEF5E4"/>
      <line x1="42" y1="104" x2="198" y2="104" stroke="#E5483A" stroke-width="18" stroke-linecap="round"/>
      <path d="M88 58 L88 186 Q88 200 70 192" fill="none" stroke="#1E8A72" stroke-width="18" stroke-linecap="round"/>
      <path d="M138 44 Q146 146 194 196" fill="none" stroke="#F2A93B" stroke-width="20" stroke-linecap="round"/>
      <path d="M180 124 Q148 168 112 194" fill="none" stroke="#3B82C4" stroke-width="16" stroke-linecap="round"/>
      <circle cx="170" cy="60" r="12" fill="#E5483A"/>
    `,
    '你': `
      <circle cx="66" cy="54" r="16" fill="#F2A93B"/>
      <path d="M74 74 L46 128 M66 102 L66 196" fill="none" stroke="#1E8A72" stroke-width="18" stroke-linecap="round"/>
      <path d="M126 48 L104 104 M118 82 L188 82 L176 112" fill="none" stroke="#3B82C4" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M148 92 L148 186 Q148 200 130 192" fill="none" stroke="#E5483A" stroke-width="18" stroke-linecap="round"/>
      <circle cx="114" cy="146" r="11" fill="#F2A93B"/>
      <circle cx="182" cy="146" r="11" fill="#F2A93B"/>
    `,
    '爱': `
      <path d="M120 196 C70 162 50 126 54 96 C58 72 82 62 102 76 C112 82 116 90 120 98 C124 90 128 82 138 76 C158 62 182 72 186 96 C190 126 170 162 120 196 Z" fill="#FDECEB"/>
      <path d="M62 52 Q120 40 176 48" fill="none" stroke="#F2A93B" stroke-width="16" stroke-linecap="round"/>
      <line x1="50" y1="96" x2="190" y2="96" stroke="#E5483A" stroke-width="16" stroke-linecap="round"/>
      <path d="M114 96 Q102 152 54 196" fill="none" stroke="#1E8A72" stroke-width="18" stroke-linecap="round"/>
      <path d="M98 134 L164 134 Q138 176 80 196 M106 146 Q146 178 190 196" fill="none" stroke="#E5483A" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
    `,

    // EXPANDED RADICALS & CORE HSK 1-4 PICTOGRAPHS (+36 = 100 bespoke SVGs!)
    '足': `
      <rect x="78" y="42" width="84" height="54" rx="16" fill="#F2A93B"/>
      <line x1="120" y1="96" x2="120" y2="176" stroke="#1E8A72" stroke-width="18" stroke-linecap="round"/>
      <line x1="120" y1="134" x2="174" y2="134" stroke="#E5483A" stroke-width="16" stroke-linecap="round"/>
      <path d="M84 126 Q72 172 48 196" fill="none" stroke="#1E8A72" stroke-width="18" stroke-linecap="round"/>
      <path d="M82 154 Q130 184 196 196" fill="none" stroke="#E5483A" stroke-width="18" stroke-linecap="round"/>
    `,
    '走': `
      <ellipse cx="120" cy="206" rx="76" ry="11" fill="#EFE4D2"/>
      <line x1="68" y1="68" x2="172" y2="68" stroke="#1E8A72" stroke-width="16" stroke-linecap="round"/>
      <line x1="120" y1="36" x2="120" y2="176" stroke="#E5483A" stroke-width="18" stroke-linecap="round"/>
      <line x1="42" y1="108" x2="198" y2="108" stroke="#F2A93B" stroke-width="18" stroke-linecap="round"/>
      <path d="M84 128 Q68 174 44 198 M80 156 Q134 186 198 198" fill="none" stroke="#1E8A72" stroke-width="18" stroke-linecap="round"/>
    `,
    '见': `
      <rect x="66" y="44" width="108" height="96" rx="20" fill="#E8F2FC" stroke="#3B82C4" stroke-width="16"/>
      <circle cx="120" cy="92" r="22" fill="#3B82C4"/>
      <circle cx="120" cy="92" r="9" fill="#FFF8F0"/>
      <path d="M104 124 Q94 176 50 198" fill="none" stroke="#E5483A" stroke-width="18" stroke-linecap="round"/>
      <path d="M138 124 L138 182 Q138 198 172 198 L194 198" fill="none" stroke="#1E8A72" stroke-width="18" stroke-linecap="round"/>
    `,
    '贝': `
      <ellipse cx="120" cy="108" rx="60" ry="68" fill="#FEF4DF"/>
      <rect x="68" y="46" width="104" height="106" rx="24" fill="#F2A93B" opacity="0.85"/>
      <rect x="86" y="64" width="68" height="70" rx="14" fill="#FFFDF8"/>
      <path d="M120 84 Q102 158 58 196 M136 154 L184 196" fill="none" stroke="#E5483A" stroke-width="18" stroke-linecap="round"/>
    `,
    '金': `
      <polygon points="120,34 42,102 198,102" fill="#F2A93B" opacity="0.32"/>
      <path d="M44 102 L120 38 L196 102" fill="none" stroke="#E59819" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="68" y1="104" x2="172" y2="104" stroke="#E59819" stroke-width="16" stroke-linecap="round"/>
      <line x1="56" y1="142" x2="184" y2="142" stroke="#F2A93B" stroke-width="16" stroke-linecap="round"/>
      <line x1="120" y1="104" x2="120" y2="194" stroke="#E59819" stroke-width="18" stroke-linecap="round"/>
      <line x1="44" y1="194" x2="196" y2="194" stroke="#C97C10" stroke-width="18" stroke-linecap="round"/>
      <circle cx="84" cy="168" r="10" fill="#F2A93B"/>
      <circle cx="156" cy="168" r="10" fill="#F2A93B"/>
    `,
    '衣': `
      <circle cx="120" cy="44" r="13" fill="#F2A93B"/>
      <line x1="46" y1="78" x2="194" y2="78" stroke="#E5483A" stroke-width="18" stroke-linecap="round"/>
      <path d="M114 78 Q86 128 44 156 L84 128 L84 194 L120 172" fill="none" stroke="#3B82C4" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M126 112 Q154 158 196 196 M174 106 L142 134" fill="none" stroke="#E5483A" stroke-width="18" stroke-linecap="round"/>
    `,
    '食': `
      <path d="M44 96 L120 38 L196 96" fill="none" stroke="#E5483A" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="78" y="92" width="84" height="58" rx="14" fill="#F2A93B" opacity="0.85"/>
      <line x1="84" y1="122" x2="156" y2="122" stroke="#FFF8F0" stroke-width="8"/>
      <path d="M84 98 L84 196 L128 176 M130 148 L184 196" fill="none" stroke="#1E8A72" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    '刀': `
      <path d="M52 72 L184 72 Q178 166 154 196 L124 186" fill="none" stroke="#6E7887" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M112 72 Q96 144 48 192" fill="none" stroke="#3B82C4" stroke-width="20" stroke-linecap="round"/>
      <path d="M138 72 L184 72 Q180 120 166 154" fill="none" stroke="#E5483A" stroke-width="8" stroke-linecap="round"/>
    `,
    '弓': `
      <path d="M58 52 L170 52 L162 104 L68 104 L62 146 L176 146 Q172 192 146 200 L118 192" fill="none" stroke="#A95C3A" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="168" y1="54" x2="148" y2="196" stroke="#F2A93B" stroke-width="6" stroke-dasharray="6 6"/>
    `,
    '舟': `
      <path d="M44 134 Q120 186 196 134 L172 186 Q120 208 68 186 Z" fill="#D5ECF7"/>
      <path d="M118 36 L104 62 M76 62 L158 62 L158 194 L132 186 M76 62 Q74 156 54 196" fill="none" stroke="#A95C3A" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="42" y1="126" x2="198" y2="126" stroke="#3B82C4" stroke-width="16" stroke-linecap="round"/>
      <circle cx="116" cy="96" r="10" fill="#E5483A"/>
      <circle cx="116" cy="156" r="10" fill="#E5483A"/>
    `,
    '风': `
      <path d="M58 54 L174 54 Q170 154 188 192 Q196 202 204 180" fill="none" stroke="#3B82C4" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M62 54 Q60 148 42 196" fill="none" stroke="#4CAEE3" stroke-width="20" stroke-linecap="round"/>
      <path d="M90 96 Q122 134 154 176 M148 92 Q120 144 82 180" fill="none" stroke="#1E8A72" stroke-width="16" stroke-linecap="round"/>
    `,
    '电': `
      <rect x="56" y="66" width="128" height="84" rx="18" fill="#FEF4DF" stroke="#F2A93B" stroke-width="16"/>
      <line x1="64" y1="108" x2="176" y2="108" stroke="#F2A93B" stroke-width="12"/>
      <path d="M120 34 L120 176 Q120 198 164 198 L194 198 Q202 198 202 172" fill="none" stroke="#E5483A" stroke-width="20" stroke-linecap="round"/>
    `,
    '气': `
      <path d="M48 162 Q86 142 120 162 Q154 182 192 162" fill="none" stroke="#D5ECF7" stroke-width="24" stroke-linecap="round"/>
      <path d="M88 42 Q74 74 52 96 M78 68 L184 68 M72 104 L170 104 M54 138 L166 138 Q164 186 194 196" fill="none" stroke="#3B82C4" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    '雪': `
      <path d="M48 54 L192 54 M52 84 L188 84 L188 120 M52 84 L52 120 M120 54 L120 124" fill="none" stroke="#3B82C4" stroke-width="14" stroke-linecap="round"/>
      <circle cx="84" cy="106" r="8" fill="#A6CCE8"/><circle cx="156" cy="106" r="8" fill="#A6CCE8"/>
      <path d="M62 142 L176 142 L176 196 M62 168 L170 168 M54 196 L176 196" fill="none" stroke="#4CAEE3" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    '草': `
      <line x1="46" y1="60" x2="194" y2="60" stroke="#1E8A72" stroke-width="16" stroke-linecap="round"/>
      <line x1="88" y1="36" x2="88" y2="80" stroke="#2A9D8F" stroke-width="14" stroke-linecap="round"/>
      <line x1="152" y1="36" x2="152" y2="80" stroke="#2A9D8F" stroke-width="14" stroke-linecap="round"/>
      <rect x="68" y="92" width="104" height="58" rx="14" fill="#F2A93B"/>
      <line x1="42" y1="176" x2="198" y2="176" stroke="#1E8A72" stroke-width="16" stroke-linecap="round"/>
      <line x1="120" y1="150" x2="120" y2="206" stroke="#1E8A72" stroke-width="18" stroke-linecap="round"/>
    `,
    '林': `
      <circle cx="78" cy="84" r="38" fill="#2A9D8F" opacity="0.88"/>
      <circle cx="162" cy="84" r="38" fill="#1E8A72" opacity="0.88"/>
      <path d="M78 58 L78 198 M42 100 L110 100 M78 112 L44 176 M78 122 L106 164" fill="none" stroke="#9E5A35" stroke-width="14" stroke-linecap="round"/>
      <path d="M162 54 L162 198 M124 100 L198 100 M162 112 L126 178 M162 112 L198 178" fill="none" stroke="#9E5A35" stroke-width="14" stroke-linecap="round"/>
    `,
    '森': `
      <circle cx="120" cy="64" r="34" fill="#2A9D8F"/>
      <circle cx="72" cy="146" r="34" fill="#1E8A72"/>
      <circle cx="168" cy="146" r="34" fill="#1E8A72"/>
      <path d="M120 42 L120 108 M82 68 L158 68" stroke="#9E5A35" stroke-width="12" stroke-linecap="round"/>
      <path d="M72 126 L72 198 M40 152 L104 152" stroke="#9E5A35" stroke-width="12" stroke-linecap="round"/>
      <path d="M168 126 L168 198 M136 152 L200 152" stroke="#9E5A35" stroke-width="12" stroke-linecap="round"/>
    `,
    '明': `
      <rect x="46" y="62" width="60" height="104" rx="16" fill="#F2A93B"/>
      <line x1="54" y1="114" x2="98" y2="114" stroke="#E5483A" stroke-width="10"/>
      <path d="M132 48 L190 48 L190 190 Q190 202 172 196" fill="#FFE08A" stroke="#3B82C4" stroke-width="14" stroke-linecap="round"/>
      <line x1="138" y1="96" x2="184" y2="96" stroke="#3B82C4" stroke-width="10"/>
      <line x1="134" y1="138" x2="184" y2="138" stroke="#3B82C4" stroke-width="10"/>
    `,
    '休': `
      <circle cx="66" cy="54" r="16" fill="#F2A93B"/>
      <path d="M74 74 L44 128 M66 102 L66 196" fill="none" stroke="#E5483A" stroke-width="16" stroke-linecap="round"/>
      <circle cx="152" cy="82" r="42" fill="#2A9D8F" opacity="0.88"/>
      <path d="M152 46 L152 198 M104 96 L198 96 M152 112 L106 184 M152 112 L196 184" fill="none" stroke="#9E5A35" stroke-width="14" stroke-linecap="round"/>
    `,
    '好': `
      <circle cx="78" cy="52" r="18" fill="#F2A93B"/>
      <circle cx="160" cy="56" r="16" fill="#F28B82"/>
      <path d="M44 102 L114 102 M74 68 L56 144 L106 184 M102 102 Q90 162 46 194" fill="none" stroke="#E5483A" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M132 58 L184 58 L160 94 L160 186 Q160 198 142 192 M118 124 L200 124" fill="none" stroke="#1E8A72" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    '男': `
      <rect x="62" y="42" width="116" height="72" rx="16" fill="#1E8A72"/>
      <rect x="74" y="54" width="40" height="22" rx="5" fill="#77C68E"/>
      <rect x="126" y="54" width="40" height="22" rx="5" fill="#F2C85B"/>
      <rect x="74" y="84" width="40" height="20" rx="5" fill="#F2C85B"/>
      <rect x="126" y="84" width="40" height="20" rx="5" fill="#77C68E"/>
      <path d="M56 142 L176 142 Q172 188 150 198 M116 118 Q104 172 52 198" fill="none" stroke="#E5483A" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    '看': `
      <path d="M168 42 L68 54 M52 82 L188 82 M42 108 L198 108 M112 52 Q96 126 48 168" fill="none" stroke="#F2A93B" stroke-width="16" stroke-linecap="round"/>
      <rect x="82" y="114" width="88" height="82" rx="16" fill="#E8F2FC" stroke="#3B82C4" stroke-width="12"/>
      <circle cx="126" cy="155" r="18" fill="#3B82C4"/>
      <circle cx="126" cy="155" r="7" fill="#FFF8F0"/>
    `,
    '书': `
      <rect x="52" y="46" width="136" height="148" rx="18" fill="#FEF4DF"/>
      <path d="M62 66 L162 66 L152 114 M46 114 L184 114 Q180 170 156 176 L132 168 M116 40 L116 202" fill="none" stroke="#E5483A" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="152" cy="48" r="12" fill="#1E8A72"/>
    `,
    '学': `
      <circle cx="76" cy="54" r="12" fill="#F2A93B"/><circle cx="116" cy="46" r="12" fill="#E5483A"/><circle cx="164" cy="54" r="12" fill="#1E8A72"/>
      <path d="M46 96 L46 78 L194 78 L194 96" fill="none" stroke="#3B82C4" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M78 106 L160 106 L124 134 L124 190 Q124 202 102 194 M46 154 L194 154" fill="none" stroke="#E5483A" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    '写': `
      <path d="M48 86 L48 62 L192 62 L192 86" fill="none" stroke="#1E8A72" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M84 96 L72 138 L174 138 Q166 192 142 198 L112 190 M44 166 L194 166" fill="none" stroke="#E5483A" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    '听': `
      <rect x="44" y="76" width="52" height="72" rx="14" fill="#E5483A"/>
      <rect x="54" y="88" width="32" height="48" rx="8" fill="#FFF8F0"/>
      <path d="M178 48 L122 68 L122 142 Q120 176 96 196 M124 106 L196 106 M164 106 L164 198" fill="none" stroke="#1E8A72" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    '说': `
      <circle cx="62" cy="54" r="12" fill="#F2A93B"/>
      <path d="M44 96 L74 96 L74 176 L94 156" fill="none" stroke="#3B82C4" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="112" y="84" width="74" height="52" rx="14" fill="#E5483A" opacity="0.86"/>
      <path d="M132 138 Q122 178 96 196 M158 138 L158 184 Q158 196 194 196" fill="none" stroke="#1E8A72" stroke-width="15" stroke-linecap="round"/>
    `,
    '喝': `
      <rect x="42" y="76" width="48" height="68" rx="12" fill="#3B82C4"/>
      <rect x="52" y="88" width="28" height="44" rx="6" fill="#FFF8F0"/>
      <rect x="110" y="48" width="70" height="50" rx="12" fill="#F2A93B"/>
      <path d="M126 104 L104 134 L188 134 Q186 188 164 196 M108 136 L108 192 L176 192" fill="none" stroke="#1E8A72" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    '买': `
      <path d="M56 54 L174 54 L154 92" fill="none" stroke="#F2A93B" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="100" cy="96" r="10" fill="#E5483A"/><circle cx="86" cy="122" r="10" fill="#E5483A"/>
      <line x1="42" y1="142" x2="198" y2="142" stroke="#1E8A72" stroke-width="18" stroke-linecap="round"/>
      <path d="M120 90 Q114 162 50 198 M126 154 L192 198" fill="none" stroke="#E5483A" stroke-width="18" stroke-linecap="round"/>
    `,
    '卖': `
      <line x1="56" y1="58" x2="184" y2="58" stroke="#1E8A72" stroke-width="16" stroke-linecap="round"/>
      <line x1="120" y1="36" x2="120" y2="86" stroke="#1E8A72" stroke-width="16" stroke-linecap="round"/>
      <path d="M54 90 L182 90 L166 116 M42 150 L198 150 M120 112 Q112 168 50 198 M128 162 L192 198" fill="none" stroke="#E5483A" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    '钱': `
      <path d="M74 44 L44 102 M64 78 L104 78 M50 116 L100 116 M76 78 L76 184 L104 166" fill="none" stroke="#F2A93B" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M114 96 L186 84 M112 132 L194 118 M142 42 Q154 148 196 196 M184 142 Q150 176 112 196" fill="none" stroke="#E59819" stroke-width="15" stroke-linecap="round"/>
    `,
    '飞': `
      <path d="M52 60 L154 60 Q144 156 194 196 Q202 198 202 172" fill="none" stroke="#3B82C4" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M188 86 L154 112 M162 126 L194 148" fill="none" stroke="#E5483A" stroke-width="16" stroke-linecap="round"/>
      <circle cx="94" cy="126" r="24" fill="#D5ECF7"/>
    `,
    '龙': `
      <line x1="46" y1="92" x2="194" y2="92" stroke="#E5483A" stroke-width="18" stroke-linecap="round"/>
      <path d="M112 42 Q102 144 48 196 M126 62 L126 172 Q126 196 168 196 L196 196 Q202 196 202 168" fill="none" stroke="#F2A93B" stroke-width="20" stroke-linecap="round"/>
      <circle cx="166" cy="54" r="13" fill="#E5483A"/>
      <path d="M174 120 L132 162" stroke="#1E8A72" stroke-width="14" stroke-linecap="round"/>
    `,
    '星': `
      <rect x="68" y="40" width="104" height="62" rx="16" fill="#F2A93B"/>
      <line x1="76" y1="71" x2="164" y2="71" stroke="#FFF8F0" stroke-width="10"/>
      <path d="M84 114 L64 150 M78 134 L178 134 M68 164 L172 164 M44 196 L196 196 M120 110 L120 196" fill="none" stroke="#3B82C4" stroke-width="14" stroke-linecap="round"/>
    `,
    '海': `
      <circle cx="54" cy="68" r="10" fill="#4CAEE3"/><circle cx="46" cy="116" r="10" fill="#3B82C4"/><path d="M54 192 L72 152" stroke="#3B82C4" stroke-width="14" stroke-linecap="round"/>
      <path d="M116 42 L94 82 M112 64 L190 64 M102 96 L180 96 L170 186 L146 194 M84 140 L198 140" fill="none" stroke="#1E8A72" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    '路': `
      <rect x="44" y="54" width="48" height="44" rx="10" fill="#F2A93B"/>
      <path d="M68 98 L68 176 M68 134 L94 134 M48 128 L48 184 L96 168" fill="none" stroke="#1E8A72" stroke-width="13" stroke-linecap="round"/>
      <path d="M132 46 L106 90 M128 66 L176 66 Q146 116 102 136 M122 86 Q156 120 198 138" fill="none" stroke="#E5483A" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="116" y="146" width="66" height="46" rx="10" fill="#3B82C4" opacity="0.82"/>
    `
  };

  function renderPictographSVG(char, options = {}) {
    const opacity = typeof options.opacity === 'number' ? options.opacity : 0.88;
    const size = options.size || 200;
    const art = P[char] || `
      <circle cx="120" cy="120" r="82" fill="#FEF5E4"/>
      <circle cx="120" cy="120" r="56" fill="#FDECEB"/>
    `;
    const charColor = options.charColor || '#1E2430';
    const fontSize = char.length > 2 ? 78 : char.length === 2 ? 102 : 148;

    return `
      <svg class="picto-svg" viewBox="0 0 240 240" width="${size}" height="${size}" aria-label="${char}">
        <g class="picto-art-layer" style="opacity: ${opacity}; transition: opacity 0.2s ease;">
          ${art}
        </g>
        <text
          x="120"
          y="126"
          text-anchor="middle"
          dominant-baseline="central"
          font-family="'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif"
          font-weight="800"
          font-size="${fontSize}"
          fill="${charColor}"
          stroke="#FFFDF9"
          stroke-width="10"
          paint-order="stroke fill"
          stroke-linejoin="round"
        >${char}</text>
      </svg>
    `;
  }

  global.ZilePictographs = {
    has: (ch) => Boolean(P[ch]),
    renderSVG: renderPictographSVG,
    getArt: (ch) => P[ch] || ''
  };
})(window);
