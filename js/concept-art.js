// ZìLè v2.5 · 100% ZERO-SPOILER Real-World Concept Illustrations for Quizzes & Visual-First Learning
// Strictly depicts real-world objects/scenes/concepts — NEVER draws Hanzi strokes or text!
(function (global) {
  'use strict';

  const C = {
    // ---- CORE 100 CHARACTERS (PURE REAL-WORLD OBJECTS — ZERO HANZI STROKES!) ----
    '人': `
      <circle cx="120" cy="120" r="94" fill="#FEF4E4"/>
      <circle cx="120" cy="84" r="34" fill="#F7C9AA"/>
      <path d="M86 78 C88 46 152 46 154 78 C144 64 96 64 86 78 Z" fill="#2B3440"/>
      <circle cx="108" cy="84" r="4" fill="#1E2430"/><circle cx="132" cy="84" r="4" fill="#1E2430"/>
      <path d="M108 98 Q120 108 132 98" fill="none" stroke="#C95653" stroke-width="4" stroke-linecap="round"/>
      <path d="M62 184 C64 138 90 124 120 124 C150 124 176 138 178 184 Z" fill="#1E8A72"/>
      <path d="M104 124 L120 144 L136 124" fill="#FFFDF8"/>
    `,
    '口': `
      <circle cx="120" cy="120" r="94" fill="#FDECEB"/>
      <ellipse cx="120" cy="124" rx="70" ry="44" fill="#F7C9AA" opacity="0.5"/>
      <path d="M56 120 Q88 86 120 104 Q152 86 184 120 Q154 166 120 166 Q86 166 56 120 Z" fill="#E5483A"/>
      <ellipse cx="120" cy="124" rx="44" ry="20" fill="#6B1E2B"/>
      <rect x="86" y="108" width="68" height="11" rx="5" fill="#FFFFFF"/>
      <ellipse cx="120" cy="138" rx="28" ry="11" fill="#F28B82"/>
    `,
    '火': `
      <circle cx="120" cy="120" r="94" fill="#FFF2E2"/>
      <rect x="54" y="166" width="132" height="18" rx="9" transform="rotate(-12 120 175)" fill="#8C5230"/>
      <rect x="54" y="166" width="132" height="18" rx="9" transform="rotate(12 120 175)" fill="#A9643B"/>
      <path d="M120 34 C160 72 178 118 164 156 C152 178 88 178 76 156 C62 118 80 72 120 34 Z" fill="#E5483A"/>
      <path d="M120 74 C146 102 152 134 140 158 C130 170 110 170 100 158 C88 134 94 102 120 74 Z" fill="#F2A93B"/>
      <path d="M120 112 C132 130 134 148 120 160 C106 148 108 130 120 112 Z" fill="#FFF5C4"/>
      <circle cx="72" cy="78" r="6" fill="#F2A93B"/><circle cx="170" cy="72" r="5" fill="#E5483A"/>
    `,
    '山': `
      <circle cx="120" cy="120" r="94" fill="#E3F2FD"/>
      <circle cx="164" cy="64" r="22" fill="#F2A93B"/>
      <polygon points="28,184 94,76 160,184" fill="#1E8A72"/>
      <polygon points="88,184 146,56 212,184" fill="#146352"/>
      <polygon points="146,56 126,98 146,88 166,98" fill="#FFFFFF"/>
      <polygon points="94,76 78,106 94,98 110,106" fill="#FFFFFF" opacity="0.88"/>
      <path d="M36 162 Q82 146 126 162 Q166 176 204 158" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity="0.72"/>
    `,
    '木': `
      <circle cx="120" cy="120" r="94" fill="#E8F5F1"/>
      <ellipse cx="120" cy="196" rx="68" ry="12" fill="#CDE5DC"/>
      <rect x="106" y="122" width="28" height="72" rx="10" fill="#8C5230"/>
      <circle cx="120" cy="84" r="50" fill="#1E8A72"/>
      <circle cx="84" cy="108" r="34" fill="#2A9D8F"/>
      <circle cx="156" cy="108" r="34" fill="#2A9D8F"/>
      <circle cx="102" cy="76" r="10" fill="#F2A93B" opacity="0.85"/><circle cx="144" cy="96" r="8" fill="#E5483A"/>
    `,
    '日': `
      <circle cx="120" cy="120" r="94" fill="#E3F2FD"/>
      <g stroke="#F2A93B" stroke-width="10" stroke-linecap="round">
        <line x1="120" y1="32" x2="120" y2="54"/><line x1="120" y1="186" x2="120" y2="208"/>
        <line x1="32" y1="120" x2="54" y2="120"/><line x1="186" y1="120" x2="208" y2="120"/>
        <line x1="58" y1="58" x2="73" y2="73"/><line x1="167" y1="167" x2="182" y2="182"/>
        <line x1="182" y1="58" x2="167" y2="73"/><line x1="73" y1="167" x2="58" y2="182"/>
      </g>
      <circle cx="120" cy="120" r="48" fill="#F2A93B"/>
      <circle cx="120" cy="120" r="34" fill="#FFE08A"/>
    `,
    '月': `
      <circle cx="120" cy="120" r="94" fill="#1E2B44"/>
      <path d="M146 54 A66 66 0 1 0 146 186 A50 50 0 1 1 146 54 Z" fill="#FFE08A"/>
      <polygon points="164,76 168,86 178,86 170,92 173,102 164,96 155,102 158,92 150,86 160,86" fill="#F2A93B"/>
      <circle cx="176" cy="134" r="5" fill="#FFFDF8"/><circle cx="144" cy="112" r="4" fill="#FFE08A"/>
    `,
    '水': `
      <circle cx="120" cy="120" r="94" fill="#E1F2FC"/>
      <path d="M120 42 C120 42 74 102 74 134 A46 46 0 0 0 166 134 C166 102 120 42 120 42 Z" fill="#2B84C4"/>
      <path d="M100 118 Q94 142 108 156" fill="none" stroke="#9AD5F5" stroke-width="8" stroke-linecap="round"/>
      <path d="M40 176 Q80 158 120 176 Q160 194 200 176" fill="none" stroke="#4CAEE3" stroke-width="10" stroke-linecap="round"/>
    `,
    '大': `
      <circle cx="120" cy="120" r="94" fill="#E8F2FC"/>
      <circle cx="96" cy="116" r="58" fill="#E5483A"/>
      <circle cx="178" cy="158" r="16" fill="#9AA5B4"/>
      <path d="M74 96 L58 80 M118 96 L134 80 M74 136 L58 152 M118 136 L134 152" stroke="#FFE08A" stroke-width="7" stroke-linecap="round"/>
      <circle cx="96" cy="116" r="32" fill="#F2685B"/>
    `,
    '小': `
      <circle cx="120" cy="120" r="94" fill="#E8F5F1"/>
      <path d="M48 168 Q112 96 192 92 Q156 176 48 168 Z" fill="#1E8A72"/>
      <circle cx="136" cy="114" r="18" fill="#E5483A"/>
      <circle cx="124" cy="106" r="7" fill="#1E2430"/>
      <circle cx="138" cy="112" r="3" fill="#1E2430"/><circle cx="145" cy="118" r="3" fill="#1E2430"/><circle cx="134" cy="122" r="3" fill="#1E2430"/>
    `,
    '上': `
      <circle cx="120" cy="120" r="94" fill="#E3F2FD"/>
      <path d="M44 180 Q82 162 120 174 Q158 162 196 180" fill="#FFFFFF"/>
      <ellipse cx="120" cy="90" rx="44" ry="50" fill="#E5483A"/>
      <path d="M104 42 Q120 90 104 138 M136 42 Q120 90 136 138" fill="none" stroke="#F2A93B" stroke-width="7"/>
      <rect x="108" y="146" width="24" height="18" rx="4" fill="#9E5A35"/>
      <polygon points="184,56 170,82 198,82" fill="#1E8A72"/>
      <line x1="184" y1="80" x2="184" y2="124" stroke="#1E8A72" stroke-width="9" stroke-linecap="round"/>
    `,
    '下': `
      <circle cx="120" cy="120" r="94" fill="#FEF4E4"/>
      <path d="M68 78 A52 44 0 0 1 172 78 Z" fill="#2B72C4"/>
      <line x1="78" y1="78" x2="112" y2="124" stroke="#7A8694" stroke-width="4"/>
      <line x1="162" y1="78" x2="128" y2="124" stroke="#7A8694" stroke-width="4"/>
      <rect x="108" y="122" width="24" height="22" rx="6" fill="#F2A93B"/>
      <line x1="184" y1="108" x2="184" y2="156" stroke="#E5483A" stroke-width="9" stroke-linecap="round"/>
      <polygon points="184,178 170,152 198,152" fill="#E5483A"/>
    `,
    '中': `
      <circle cx="120" cy="120" r="94" fill="#FDECEB"/>
      <circle cx="120" cy="120" r="68" fill="#E5483A"/>
      <circle cx="120" cy="120" r="48" fill="#FFFFFF"/>
      <circle cx="120" cy="120" r="28" fill="#E5483A"/>
      <circle cx="120" cy="120" r="12" fill="#F2A93B"/>
      <line x1="176" y1="64" x2="126" y2="114" stroke="#1E2430" stroke-width="7" stroke-linecap="round"/>
      <polygon points="120,120 136,114 126,104" fill="#1E2430"/>
    `,
    '天': `
      <circle cx="120" cy="120" r="94" fill="#5DB2EC"/>
      <circle cx="164" cy="70" r="24" fill="#FFE08A"/>
      <path d="M46 138 Q46 112 74 112 Q86 88 118 92 Q146 96 150 118 Q168 122 164 142 Q160 156 136 156 L68 156 Q46 156 46 138 Z" fill="#FFFFFF"/>
      <path d="M108 164 Q108 148 128 148 Q138 134 162 138 Q186 142 184 164 Q182 178 162 178 L124 178 Q108 178 108 164 Z" fill="#FFFFFF" opacity="0.88"/>
    `,
    '女': `
      <circle cx="120" cy="120" r="94" fill="#FDECEB"/>
      <circle cx="120" cy="46" r="18" fill="#2B3440"/>
      <circle cx="136" cy="52" r="9" fill="#E5483A"/>
      <circle cx="120" cy="92" r="34" fill="#F7C9AA"/>
      <path d="M84 86 C86 54 154 54 156 86 C146 72 94 72 84 86 Z" fill="#2B3440"/>
      <circle cx="108" cy="92" r="3.8" fill="#1E2430"/><circle cx="132" cy="92" r="3.8" fill="#1E2430"/>
      <path d="M110 105 Q120 114 130 105" fill="none" stroke="#E5483A" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M72 188 L92 130 L148 130 L168 188 Z" fill="#E5483A"/>
    `,
    '子': `
      <circle cx="120" cy="120" r="94" fill="#FEF4E4"/>
      <ellipse cx="120" cy="148" rx="44" ry="42" fill="#4CAEE3"/>
      <circle cx="120" cy="90" r="34" fill="#F7C9AA"/>
      <path d="M116 56 Q126 42 136 56" fill="none" stroke="#2B3440" stroke-width="6" stroke-linecap="round"/>
      <circle cx="108" cy="90" r="4" fill="#1E2430"/><circle cx="132" cy="90" r="4" fill="#1E2430"/>
      <circle cx="96" cy="100" r="6" fill="#F28B82" opacity="0.55"/><circle cx="144" cy="100" r="6" fill="#F28B82" opacity="0.55"/>
      <path d="M111 102 Q120 110 129 102" fill="none" stroke="#C95653" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="120" cy="150" r="12" fill="#FFE08A"/>
    `,
    '王': `
      <circle cx="120" cy="120" r="94" fill="#FEF4DF"/>
      <polygon points="46,158 58,76 94,116 120,58 146,116 182,76 194,158" fill="#F2A93B" stroke="#D98218" stroke-width="5" stroke-linejoin="round"/>
      <rect x="46" y="152" width="148" height="24" rx="10" fill="#D98218"/>
      <circle cx="120" cy="128" r="11" fill="#E5483A"/><circle cx="82" cy="134" r="8" fill="#1E8A72"/><circle cx="158" cy="134" r="8" fill="#2B72C4"/>
      <circle cx="120" cy="54" r="8" fill="#E5483A"/><circle cx="58" cy="72" r="7" fill="#F2A93B"/><circle cx="182" cy="72" r="7" fill="#F2A93B"/>
    `,
    '门': `
      <circle cx="120" cy="120" r="94" fill="#FEF4E4"/>
      <path d="M62 186 L62 84 A58 52 0 0 1 178 84 L178 186 Z" fill="#A95C3A" stroke="#7A4322" stroke-width="6"/>
      <line x1="120" y1="34" x2="120" y2="186" stroke="#7A4322" stroke-width="6"/>
      <circle cx="104" cy="122" r="8" fill="#F2A93B"/><circle cx="136" cy="122" r="8" fill="#F2A93B"/>
      <rect x="48" y="182" width="144" height="12" rx="6" fill="#7A4322"/>
    `,
    '目': `
      <circle cx="120" cy="120" r="94" fill="#E8F2FC"/>
      <path d="M36 120 Q120 52 204 120 Q120 188 36 120 Z" fill="#FFFFFF" stroke="#1E2430" stroke-width="7"/>
      <circle cx="120" cy="120" r="34" fill="#2B72C4"/>
      <circle cx="120" cy="120" r="17" fill="#1E2430"/>
      <circle cx="109" cy="108" r="7" fill="#FFFFFF"/>
    `,
    '耳': `
      <circle cx="120" cy="120" r="94" fill="#FEF4E4"/>
      <path d="M96 58 C144 44 176 76 168 122 C162 154 146 184 114 188 C92 190 80 172 86 152" fill="#F7C9AA" stroke="#C98A63" stroke-width="8" stroke-linecap="round"/>
      <path d="M106 82 C134 74 148 96 140 122 C134 140 118 148 106 138" fill="none" stroke="#C98A63" stroke-width="7" stroke-linecap="round"/>
      <path d="M54 96 Q42 120 54 144 M68 106 Q60 120 68 134" fill="none" stroke="#1E8A72" stroke-width="6" stroke-linecap="round"/>
    `,
    '手': `
      <circle cx="120" cy="120" r="94" fill="#FEF4E4"/>
      <g fill="#F7C9AA" stroke="#D49B78" stroke-width="4">
        <rect x="86" y="48" width="18" height="66" rx="9"/>
        <rect x="108" y="38" width="18" height="74" rx="9"/>
        <rect x="130" y="44" width="18" height="70" rx="9"/>
        <rect x="150" y="64" width="16" height="58" rx="8"/>
        <rect x="58" y="106" width="40" height="18" rx="9" transform="rotate(-32 76 115)"/>
        <rect x="84" y="100" width="84" height="76" rx="28"/>
      </g>
    `,
    '心': `
      <circle cx="120" cy="120" r="94" fill="#FDECEB"/>
      <path d="M120 184 C64 148 44 112 50 82 C56 54 84 46 106 66 C114 74 118 82 120 90 C122 82 126 74 134 66 C156 46 184 54 190 82 C196 112 176 148 120 184 Z" fill="#E5483A"/>
      <circle cx="88" cy="92" r="11" fill="#FF9E96" opacity="0.72"/>
    `,
    '田': `
      <circle cx="120" cy="120" r="94" fill="#E6F5F1"/>
      <path d="M36 164 Q120 110 204 164 L204 196 L36 196 Z" fill="#1E8A72"/>
      <path d="M52 140 Q120 96 188 140 L188 164 Q120 120 52 164 Z" fill="#2A9D8F"/>
      <path d="M72 118 Q120 84 168 118 L168 138 Q120 104 72 138 Z" fill="#63C29F"/>
      <circle cx="164" cy="64" r="18" fill="#F2A93B"/>
    `,
    '力': `
      <circle cx="120" cy="120" r="94" fill="#FEF4E4"/>
      <rect x="44" y="96" width="22" height="48" rx="8" fill="#1E2430"/>
      <rect x="174" y="96" width="22" height="48" rx="8" fill="#1E2430"/>
      <rect x="64" y="106" width="14" height="28" rx="5" fill="#E5483A"/>
      <rect x="162" y="106" width="14" height="28" rx="5" fill="#E5483A"/>
      <rect x="78" y="114" width="84" height="12" rx="6" fill="#7A8694"/>
      <polygon points="120,52 110,82 124,82 116,102 136,72 122,72" fill="#F2A93B"/>
    `,
    '言': `
      <circle cx="120" cy="120" r="94" fill="#E8F2FC"/>
      <rect x="48" y="64" width="144" height="92" rx="26" fill="#2B72C4"/>
      <polygon points="82,152 66,184 114,154" fill="#2B72C4"/>
      <line x1="78" y1="98" x2="162" y2="98" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"/>
      <line x1="78" y1="124" x2="140" y2="124" stroke="#FFE08A" stroke-width="10" stroke-linecap="round"/>
    `,
    '开': `
      <circle cx="120" cy="120" r="94" fill="#FFF4DC"/>
      <rect x="52" y="60" width="136" height="120" rx="14" fill="#FFE08A" stroke="#9E5A35" stroke-width="6"/>
      <polygon points="52,60 98,74 98,166 52,180" fill="#1E8A72"/>
      <polygon points="188,60 142,74 142,166 188,180" fill="#1E8A72"/>
      <circle cx="120" cy="116" r="18" fill="#F2A93B"/>
    `,
    // NUMBERS 1–10 AS PURE COUNTING BEADS/STARS (ZERO HORIZONTAL STROKE SPOILERS!)
    '一': `<circle cx="120" cy="120" r="94" fill="#FDECEB"/><circle cx="120" cy="120" r="34" fill="#E5483A"/><circle cx="110" cy="110" r="9" fill="#FF9E96"/>`,
    '二': `<circle cx="120" cy="120" r="94" fill="#FEF4E4"/><circle cx="82" cy="120" r="28" fill="#F2A93B"/><circle cx="158" cy="120" r="28" fill="#E5483A"/>`,
    '三': `<circle cx="120" cy="120" r="94" fill="#E6F5F1"/><circle cx="120" cy="80" r="24" fill="#E5483A"/><circle cx="82" cy="146" r="24" fill="#1E8A72"/><circle cx="158" cy="146" r="24" fill="#F2A93B"/>`,
    '四': `<circle cx="120" cy="120" r="94" fill="#E8F2FC"/><circle cx="84" cy="84" r="22" fill="#2B72C4"/><circle cx="156" cy="84" r="22" fill="#1E8A72"/><circle cx="84" cy="156" r="22" fill="#F2A93B"/><circle cx="156" cy="156" r="22" fill="#E5483A"/>`,
    '五': `<circle cx="120" cy="120" r="94" fill="#FEF4E4"/><circle cx="76" cy="76" r="19" fill="#E5483A"/><circle cx="164" cy="76" r="19" fill="#F2A93B"/><circle cx="120" cy="120" r="20" fill="#1E8A72"/><circle cx="76" cy="164" r="19" fill="#2B72C4"/><circle cx="164" cy="164" r="19" fill="#E5483A"/>`,
    '六': `<circle cx="120" cy="120" r="94" fill="#E6F5F1"/><g fill="#1E8A72"><circle cx="76" cy="86" r="18"/><circle cx="120" cy="86" r="18"/><circle cx="164" cy="86" r="18"/><circle cx="76" cy="146" r="18" fill="#F2A93B"/><circle cx="120" cy="146" r="18" fill="#F2A93B"/><circle cx="164" cy="146" r="18" fill="#F2A93B"/></g>`,
    '七': `<circle cx="120" cy="120" r="94" fill="#FDECEB"/><g fill="#E5483A"><circle cx="76" cy="76" r="16"/><circle cx="120" cy="76" r="16"/><circle cx="164" cy="76" r="16"/><circle cx="98" cy="120" r="16" fill="#F2A93B"/><circle cx="142" cy="120" r="16" fill="#F2A93B"/><circle cx="98" cy="164" r="16" fill="#2B72C4"/><circle cx="142" cy="164" r="16" fill="#2B72C4"/></g>`,
    '八': `<circle cx="120" cy="120" r="94" fill="#E8F2FC"/><g fill="#2B72C4"><circle cx="64" cy="92" r="15"/><circle cx="101" cy="92" r="15"/><circle cx="139" cy="92" r="15"/><circle cx="176" cy="92" r="15"/><circle cx="64" cy="148" r="15" fill="#1E8A72"/><circle cx="101" cy="148" r="15" fill="#1E8A72"/><circle cx="139" cy="148" r="15" fill="#1E8A72"/><circle cx="176" cy="148" r="15" fill="#1E8A72"/></g>`,
    '九': `<circle cx="120" cy="120" r="94" fill="#FEF4E4"/><g fill="#D98218"><circle cx="74" cy="74" r="15"/><circle cx="120" cy="74" r="15"/><circle cx="166" cy="74" r="15"/><circle cx="74" cy="120" r="15" fill="#E5483A"/><circle cx="120" cy="120" r="15" fill="#E5483A"/><circle cx="166" cy="120" r="15" fill="#E5483A"/><circle cx="74" cy="166" r="15" fill="#1E8A72"/><circle cx="120" cy="166" r="15" fill="#1E8A72"/><circle cx="166" cy="166" r="15" fill="#1E8A72"/></g>`,
    '十': `<circle cx="120" cy="120" r="94" fill="#FDECEB"/><g fill="#E5483A"><circle cx="58" cy="94" r="13"/><circle cx="89" cy="94" r="13"/><circle cx="120" cy="94" r="13"/><circle cx="151" cy="94" r="13"/><circle cx="182" cy="94" r="13"/><circle cx="58" cy="146" r="13" fill="#F2A93B"/><circle cx="89" cy="146" r="13" fill="#F2A93B"/><circle cx="120" cy="146" r="13" fill="#F2A93B"/><circle cx="151" cy="146" r="13" fill="#F2A93B"/><circle cx="182" cy="146" r="13" fill="#F2A93B"/></g>`,
    '今': `
      <circle cx="120" cy="120" r="94" fill="#FEF4E4"/>
      <rect x="56" y="64" width="128" height="122" rx="18" fill="#FFFFFF" stroke="#E0D4C0" stroke-width="5"/>
      <path d="M56 82 Q56 64 74 64 L166 64 Q184 64 184 82 L184 100 L56 100 Z" fill="#E5483A"/>
      <polygon points="120,114 128,134 150,134 132,146 138,168 120,155 102,168 108,146 90,134 112,134" fill="#F2A93B"/>
    `,
    '年': `
      <circle cx="120" cy="120" r="94" fill="#FDECEB"/>
      <ellipse cx="120" cy="116" rx="58" ry="48" fill="#E5483A"/>
      <ellipse cx="120" cy="116" rx="30" ry="46" fill="none" stroke="#F2A93B" stroke-width="5"/>
      <rect x="96" y="58" width="48" height="14" rx="5" fill="#F2A93B"/>
      <rect x="96" y="160" width="48" height="14" rx="5" fill="#F2A93B"/>
      <line x1="120" y1="174" x2="120" y2="202" stroke="#E5483A" stroke-width="8" stroke-linecap="round"/>
      <circle cx="52" cy="64" r="7" fill="#F2A93B"/><circle cx="190" cy="70" r="6" fill="#1E8A72"/>
    `,
    '早': `
      <circle cx="120" cy="120" r="94" fill="#FFF3D6"/>
      <path d="M34 154 L206 154 L206 206 L34 206 Z" fill="#1E8A72" opacity="0.25"/>
      <path d="M62 154 A58 58 0 0 1 178 154 Z" fill="#F2A93B"/>
      <g stroke="#E5483A" stroke-width="8" stroke-linecap="round">
        <line x1="120" y1="54" x2="120" y2="76"/><line x1="62" y1="84" x2="76" y2="98"/><line x1="178" y1="84" x2="164" y2="98"/>
      </g>
      <line x1="36" y1="154" x2="204" y2="154" stroke="#1E8A72" stroke-width="10" stroke-linecap="round"/>
    `,
    '白': `
      <circle cx="120" cy="120" r="94" fill="#DCEAF7"/>
      <path d="M56 142 C68 106 104 82 146 92 C164 76 184 82 184 96 C172 104 166 116 156 132 C136 158 92 162 56 142 Z" fill="#FFFFFF"/>
      <path d="M98 102 C104 68 134 52 148 70 C138 88 124 102 98 102 Z" fill="#FFFFFF"/>
      <circle cx="164" cy="96" r="3.5" fill="#1E2430"/>
      <polygon points="180,94 194,98 180,104" fill="#F2A93B"/>
    `,
    '马': `
      <circle cx="120" cy="120" r="94" fill="#FEF4E4"/>
      <ellipse cx="114" cy="134" rx="48" ry="28" fill="#A95C3A"/>
      <path d="M138 116 L160 68 L184 80 L176 98 L156 96 L148 128 Z" fill="#A95C3A"/>
      <path d="M150 68 Q138 86 142 110" fill="none" stroke="#5E301B" stroke-width="10" stroke-linecap="round"/>
      <path d="M68 128 Q48 138 52 162" fill="none" stroke="#5E301B" stroke-width="10" stroke-linecap="round"/>
      <line x1="84" y1="156" x2="76" y2="190" stroke="#7A4322" stroke-width="11" stroke-linecap="round"/>
      <line x1="142" y1="156" x2="154" y2="190" stroke="#7A4322" stroke-width="11" stroke-linecap="round"/>
      <circle cx="166" cy="80" r="3.5" fill="#1E2430"/>
    `,
    '牛': `
      <circle cx="120" cy="120" r="94" fill="#E6F5F1"/>
      <path d="M72 78 Q50 56 64 44" fill="none" stroke="#F2A93B" stroke-width="12" stroke-linecap="round"/>
      <path d="M168 78 Q190 56 176 44" fill="none" stroke="#F2A93B" stroke-width="12" stroke-linecap="round"/>
      <ellipse cx="120" cy="116" rx="56" ry="52" fill="#FFFFFF" stroke="#DDD2C2" stroke-width="4"/>
      <circle cx="94" cy="96" r="20" fill="#2B3440"/>
      <circle cx="98" cy="108" r="6" fill="#FFFFFF"/><circle cx="142" cy="108" r="6" fill="#1E2430"/>
      <ellipse cx="120" cy="148" rx="44" ry="26" fill="#F29F9B"/>
      <circle cx="104" cy="146" r="5" fill="#8C3330"/><circle cx="136" cy="146" r="5" fill="#8C3330"/>
    `,
    '羊': `
      <circle cx="120" cy="120" r="94" fill="#E6F5F1"/>
      <g fill="#FFFFFF" stroke="#DDD2C2" stroke-width="3">
        <circle cx="88" cy="94" r="26"/><circle cx="152" cy="94" r="26"/>
        <circle cx="120" cy="78" r="28"/><circle cx="82" cy="136" r="26"/>
        <circle cx="158" cy="136" r="26"/><circle cx="120" cy="150" r="28"/>
      </g>
      <ellipse cx="120" cy="122" rx="36" ry="34" fill="#F4DFC8"/>
      <circle cx="106" cy="118" r="5" fill="#1E2430"/><circle cx="134" cy="118" r="5" fill="#1E2430"/>
      <path d="M112 136 Q120 144 128 136" fill="none" stroke="#8C5230" stroke-width="4" stroke-linecap="round"/>
    `,
    '鸟': `
      <circle cx="120" cy="120" r="94" fill="#E3F2FD"/>
      <line x1="42" y1="168" x2="198" y2="152" stroke="#8C5230" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="116" cy="126" rx="46" ry="34" fill="#2B72C4"/>
      <circle cx="148" cy="96" r="24" fill="#2B72C4"/>
      <ellipse cx="108" cy="130" rx="28" ry="18" fill="#4CAEE3"/>
      <polygon points="170,92 192,98 170,106" fill="#F2A93B"/>
      <polygon points="74,124 44,106 54,142" fill="#1E5594"/>
      <circle cx="154" cy="92" r="4.5" fill="#FFFFFF"/><circle cx="155" cy="92" r="2.2" fill="#1E2430"/>
    `,
    '鱼': `
      <circle cx="120" cy="120" r="94" fill="#DDF0FA"/>
      <polygon points="154,120 198,84 198,156" fill="#E5483A"/>
      <ellipse cx="110" cy="120" rx="58" ry="38" fill="#F2A93B"/>
      <path d="M104 82 Q122 120 104 158" fill="none" stroke="#E5483A" stroke-width="12"/>
      <circle cx="78" cy="110" r="6" fill="#1E2430"/><circle cx="76" cy="108" r="2" fill="#FFFFFF"/>
      <circle cx="48" cy="86" r="7" fill="#FFFFFF" opacity="0.8"/><circle cx="58" cy="66" r="5" fill="#FFFFFF" opacity="0.8"/>
    `,
    '虫': `
      <circle cx="120" cy="120" r="94" fill="#E8F5F1"/>
      <circle cx="72" cy="138" r="20" fill="#2A9D8F"/>
      <circle cx="102" cy="128" r="22" fill="#1E8A72"/>
      <circle cx="134" cy="136" r="22" fill="#2A9D8F"/>
      <circle cx="164" cy="116" r="24" fill="#F2A93B"/>
      <line x1="162" y1="92" x2="152" y2="70" stroke="#1E2430" stroke-width="4" stroke-linecap="round"/>
      <line x1="174" y1="92" x2="186" y2="70" stroke="#1E2430" stroke-width="4" stroke-linecap="round"/>
      <circle cx="170" cy="112" r="4.5" fill="#1E2430"/>
    `,
    '雨': `
      <circle cx="120" cy="120" r="94" fill="#E3F0FA"/>
      <path d="M52 118 Q52 84 86 84 Q100 54 136 58 Q170 62 174 90 Q196 96 192 122 Q188 136 164 136 L76 136 Q52 136 52 118 Z" fill="#3B82C4"/>
      <g stroke="#4CAEE3" stroke-width="10" stroke-linecap="round">
        <line x1="82" y1="152" x2="72" y2="184"/><line x1="120" y1="152" x2="110" y2="184"/><line x1="158" y1="152" x2="148" y2="184"/>
      </g>
    `,
    '云': `
      <circle cx="120" cy="120" r="94" fill="#6BB8EC"/>
      <path d="M46 146 Q46 112 80 112 Q94 76 134 80 Q170 84 174 114 Q198 118 194 148 Q190 166 162 166 L74 166 Q46 166 46 146 Z" fill="#FFFFFF"/>
    `,
    '土': `
      <circle cx="120" cy="120" r="94" fill="#FEF4E4"/>
      <path d="M36 176 Q120 110 204 176 Z" fill="#9E5A35"/>
      <path d="M54 176 Q120 134 186 176 Z" fill="#7A4322"/>
      <circle cx="96" cy="154" r="5" fill="#C48B5C"/><circle cx="144" cy="158" r="6" fill="#C48B5C"/>
      <path d="M120 124 L120 76" stroke="#1E8A72" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="98" cy="86" rx="22" ry="12" transform="rotate(-24 98 86)" fill="#2A9D8F"/>
      <ellipse cx="142" cy="86" rx="22" ry="12" transform="rotate(24 142 86)" fill="#1E8A72"/>
    `,
    '石': `
      <circle cx="120" cy="120" r="94" fill="#E8F0F6"/>
      <ellipse cx="120" cy="166" rx="68" ry="26" fill="#6E7887"/>
      <ellipse cx="120" cy="126" rx="48" ry="22" fill="#8D99A8"/>
      <ellipse cx="120" cy="92" rx="30" ry="16" fill="#B2BCC9"/>
    `,
    '竹': `
      <circle cx="120" cy="120" r="94" fill="#E6F5F1"/>
      <rect x="78" y="42" width="22" height="156" rx="9" fill="#1E8A72"/>
      <rect x="136" y="54" width="22" height="144" rx="9" fill="#2A9D8F"/>
      <line x1="74" y1="92" x2="104" y2="92" stroke="#FFE08A" stroke-width="5"/><line x1="74" y1="142" x2="104" y2="142" stroke="#FFE08A" stroke-width="5"/>
      <line x1="132" y1="104" x2="162" y2="104" stroke="#FFE08A" stroke-width="5"/><line x1="132" y1="152" x2="162" y2="152" stroke="#FFE08A" stroke-width="5"/>
      <ellipse cx="56" cy="78" rx="20" ry="8" transform="rotate(-28 56 78)" fill="#1E8A72"/>
      <ellipse cx="180" cy="88" rx="20" ry="8" transform="rotate(24 180 88)" fill="#1E8A72"/>
    `,
    '花': `
      <circle cx="120" cy="120" r="94" fill="#FDECEB"/>
      <line x1="120" y1="120" x2="120" y2="196" stroke="#1E8A72" stroke-width="11" stroke-linecap="round"/>
      <ellipse cx="96" cy="168" rx="20" ry="9" transform="rotate(-24 96 168)" fill="#2A9D8F"/>
      <circle cx="120" cy="72" r="23" fill="#E5483A"/><circle cx="152" cy="96" r="23" fill="#F28B82"/>
      <circle cx="140" cy="134" r="23" fill="#E5483A"/><circle cx="100" cy="134" r="23" fill="#F28B82"/>
      <circle cx="88" cy="96" r="23" fill="#E5483A"/>
      <circle cx="120" cy="106" r="19" fill="#F2A93B"/>
    `,
    '家': `
      <circle cx="120" cy="120" r="94" fill="#FEF4E4"/>
      <polygon points="120,44 38,112 202,112" fill="#E5483A"/>
      <rect x="60" y="108" width="120" height="78" rx="10" fill="#FFFDF8" stroke="#E0D4C0" stroke-width="4"/>
      <rect x="102" y="136" width="36" height="50" rx="6" fill="#1E8A72"/>
      <rect x="70" y="124" width="22" height="22" rx="5" fill="#F2A93B"/>
      <rect x="148" y="124" width="22" height="22" rx="5" fill="#F2A93B"/>
    `,
    '车': `
      <circle cx="120" cy="120" r="94" fill="#E8F5F1"/>
      <path d="M44 146 L56 102 Q66 84 94 84 L148 84 Q174 84 186 108 L198 146 Z" fill="#F2A93B"/>
      <path d="M68 110 L78 92 L114 92 L114 110 Z M124 110 L124 92 L160 92 L170 110 Z" fill="#D5ECF7"/>
      <rect x="38" y="118" width="164" height="36" rx="14" fill="#E5483A"/>
      <circle cx="76" cy="158" r="16" fill="#1E2430"/><circle cx="164" cy="158" r="16" fill="#1E2430"/>
      <circle cx="76" cy="158" r="6" fill="#FFFFFF"/><circle cx="164" cy="158" r="6" fill="#FFFFFF"/>
    `,
    '出': `
      <circle cx="120" cy="120" r="94" fill="#E6F5F1"/>
      <rect x="52" y="54" width="84" height="132" rx="12" fill="#FFFFFF" stroke="#1E8A72" stroke-width="8"/>
      <line x1="104" y1="120" x2="178" y2="120" stroke="#E5483A" stroke-width="14" stroke-linecap="round"/>
      <polygon points="204,120 166,94 166,146" fill="#E5483A"/>
    `,
    '入': `
      <circle cx="120" cy="120" r="94" fill="#E8F2FC"/>
      <rect x="104" y="54" width="84" height="132" rx="12" fill="#FFFFFF" stroke="#2B72C4" stroke-width="8"/>
      <line x1="36" y1="120" x2="116" y2="120" stroke="#1E8A72" stroke-width="14" stroke-linecap="round"/>
      <polygon points="142,120 104,94 104,146" fill="#1E8A72"/>
    `,
    '米': `
      <circle cx="120" cy="120" r="94" fill="#FEF5E4"/>
      <path d="M56 112 Q84 64 120 70 Q156 64 184 112 Z" fill="#FFFFFF" stroke="#E6DCCE" stroke-width="5"/>
      <path d="M44 112 L196 112 Q186 176 120 180 Q54 176 44 112 Z" fill="#2B72C4"/>
      <circle cx="96" cy="90" r="4" fill="#DDD2C2"/><circle cx="120" cy="84" r="4" fill="#DDD2C2"/><circle cx="144" cy="92" r="4" fill="#DDD2C2"/>
    `,
    '果': `
      <circle cx="120" cy="120" r="94" fill="#E6F5F1"/>
      <circle cx="120" cy="130" r="56" fill="#E5483A"/>
      <line x1="120" y1="54" x2="120" y2="82" stroke="#7A4322" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="146" cy="64" rx="22" ry="11" transform="rotate(-24 146 64)" fill="#1E8A72"/>
      <ellipse cx="98" cy="112" rx="10" ry="18" transform="rotate(-18 98 112)" fill="#FF9E96" opacity="0.6"/>
    `,
    '茶': `
      <circle cx="120" cy="120" r="94" fill="#E6F5F1"/>
      <path d="M100 60 Q110 42 100 30 M128 60 Q138 42 128 30" fill="none" stroke="#1E8A72" stroke-width="5" stroke-linecap="round" opacity="0.65"/>
      <ellipse cx="116" cy="134" rx="52" ry="42" fill="#1E8A72"/>
      <path d="M162 114 Q194 104 190 138 Q186 162 156 154 M68 120 Q42 108 36 88" fill="none" stroke="#1E8A72" stroke-width="11" stroke-linecap="round"/>
      <circle cx="116" cy="84" r="9" fill="#F2A93B"/>
    `,
    '吃': `
      <circle cx="120" cy="120" r="94" fill="#FEF4E4"/>
      <path d="M46 120 L194 120 Q186 182 120 186 Q54 182 46 120 Z" fill="#E5483A"/>
      <path d="M64 118 Q94 84 120 98 Q146 84 176 118" fill="#FFE08A"/>
      <line x1="78" y1="64" x2="188" y2="48" stroke="#8C5230" stroke-width="8" stroke-linecap="round"/>
      <line x1="78" y1="76" x2="190" y2="66" stroke="#7A4322" stroke-width="8" stroke-linecap="round"/>
    `,
    '国': `
      <circle cx="120" cy="120" r="94" fill="#E8F2FC"/>
      <circle cx="120" cy="120" r="64" fill="#3B82C4"/>
      <path d="M74 92 Q98 76 116 96 Q104 126 84 124 Z M126 78 Q162 84 170 118 Q148 148 128 134 Z" fill="#1E8A72"/>
      <polygon points="120,62 162,76 120,92" fill="#E5483A"/>
      <line x1="120" y1="60" x2="120" y2="122" stroke="#F2A93B" stroke-width="6" stroke-linecap="round"/>
    `,
    '我': `
      <circle cx="120" cy="120" r="94" fill="#FDECEB"/>
      <circle cx="120" cy="84" r="30" fill="#F7C9AA"/>
      <path d="M72 182 C74 140 96 126 120 126 C144 126 166 140 168 182 Z" fill="#E5483A"/>
      <polygon points="120,136 126,148 140,148 129,156 133,168 120,160 107,168 111,156 100,148 114,148" fill="#FFE08A"/>
    `,
    '你': `
      <circle cx="120" cy="120" r="94" fill="#E8F2FC"/>
      <circle cx="110" cy="84" r="28" fill="#F7C9AA"/>
      <path d="M64 182 C66 140 88 126 110 126 C132 126 152 140 154 182 Z" fill="#2B72C4"/>
      <path d="M150 134 L178 96" stroke="#F7C9AA" stroke-width="18" stroke-linecap="round"/>
      <path d="M174 72 Q190 80 184 96" fill="none" stroke="#F2A93B" stroke-width="6" stroke-linecap="round"/>
    `,
    '爱': `
      <circle cx="120" cy="120" r="94" fill="#FDECEB"/>
      <path d="M120 186 C64 150 42 114 48 82 C54 54 84 44 106 64 C114 72 118 80 120 88 C122 80 126 72 134 64 C156 44 186 54 192 82 C198 114 176 150 120 186 Z" fill="#E5483A"/>
      <polygon points="168,54 172,64 182,64 174,70 177,80 168,74 159,80 162,70 154,64 164,64" fill="#F2A93B"/>
    `,
    '足': `
      <circle cx="120" cy="120" r="94" fill="#E8F2FC"/>
      <path d="M52 152 L176 152 Q196 152 194 134 Q190 118 164 116 L132 90 L76 90 L52 126 Z" fill="#E5483A"/>
      <rect x="48" y="148" width="146" height="16" rx="8" fill="#FFFFFF" stroke="#D5DEE3" stroke-width="3"/>
      <line x1="120" y1="104" x2="142" y2="112" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
    `,
    '走': `
      <circle cx="120" cy="120" r="94" fill="#E6F5F1"/>
      <circle cx="122" cy="56" r="20" fill="#F2A93B"/>
      <path d="M120 82 L112 130 L82 184 M114 128 L152 178 M116 96 L80 120 M118 96 L158 116" fill="none" stroke="#1E8A72" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    '见': `
      <circle cx="120" cy="120" r="94" fill="#FEF4E4"/>
      <circle cx="88" cy="124" r="32" fill="#FFFFFF" stroke="#2B72C4" stroke-width="10"/>
      <circle cx="152" cy="124" r="32" fill="#FFFFFF" stroke="#2B72C4" stroke-width="10"/>
      <line x1="118" y1="112" x2="122" y2="112" stroke="#1E2430" stroke-width="10"/>
      <circle cx="88" cy="124" r="14" fill="#4CAEE3"/><circle cx="152" cy="124" r="14" fill="#4CAEE3"/>
    `,
    '贝': `
      <circle cx="120" cy="120" r="94" fill="#FDECEB"/>
      <path d="M46 138 A74 70 0 0 1 194 138 Q120 176 46 138 Z" fill="#F28B82"/>
      <path d="M120 70 L120 156 M86 78 L108 156 M154 78 L132 156" stroke="#FDECEB" stroke-width="5" stroke-linecap="round"/>
      <circle cx="120" cy="128" r="18" fill="#FFFDF8" stroke="#F2A93B" stroke-width="4"/>
    `,
    '金': `
      <circle cx="120" cy="120" r="94" fill="#FEF4DF"/>
      <path d="M48 124 Q120 152 192 124 L176 172 Q120 188 64 172 Z" fill="#F2A93B" stroke="#D98218" stroke-width="5"/>
      <ellipse cx="120" cy="118" rx="40" ry="26" fill="#FFE08A" stroke="#D98218" stroke-width="4"/>
      <polygon points="74,64 78,74 88,74 80,80 83,90 74,84 65,90 68,80 60,74 70,74" fill="#E5483A"/>
    `,
    '衣': `
      <circle cx="120" cy="120" r="94" fill="#E8F2FC"/>
      <path d="M86 58 L50 86 L68 118 L86 106 L86 184 L154 184 L154 106 L172 118 L190 86 L154 58 Q120 80 86 58 Z" fill="#2B72C4"/>
      <path d="M96 58 Q120 76 144 58" fill="none" stroke="#F2A93B" stroke-width="8" stroke-linecap="round"/>
    `,
    '食': `
      <circle cx="120" cy="120" r="94" fill="#FEF4E4"/>
      <circle cx="120" cy="128" r="56" fill="#FFFFFF" stroke="#E0D4C0" stroke-width="6"/>
      <circle cx="120" cy="128" r="40" fill="#FFE08A"/>
      <circle cx="108" cy="122" r="12" fill="#E5483A"/><circle cx="136" cy="132" r="11" fill="#1E8A72"/>
      <line x1="48" y1="88" x2="48" y2="168" stroke="#7A8694" stroke-width="8" stroke-linecap="round"/>
      <line x1="192" y1="88" x2="192" y2="168" stroke="#7A8694" stroke-width="8" stroke-linecap="round"/>
    `,
    '刀': `
      <circle cx="120" cy="120" r="94" fill="#E8F0F6"/>
      <g transform="rotate(-32 120 120)">
        <path d="M46 104 L144 104 L144 142 Q90 148 46 104 Z" fill="#B2BCC9" stroke="#6E7887" stroke-width="5"/>
        <rect x="142" y="106" width="54" height="22" rx="8" fill="#8C5230"/>
      </g>
    `,
    '弓': `
      <circle cx="120" cy="120" r="94" fill="#FEF4E4"/>
      <path d="M84 52 Q156 120 84 188" fill="none" stroke="#9E5A35" stroke-width="14" stroke-linecap="round"/>
      <line x1="84" y1="54" x2="84" y2="186" stroke="#7A8694" stroke-width="4"/>
      <line x1="68" y1="120" x2="178" y2="120" stroke="#E5483A" stroke-width="8" stroke-linecap="round"/>
      <polygon points="196,120 170,106 170,134" fill="#E5483A"/>
    `,
    '舟': `
      <circle cx="120" cy="120" r="94" fill="#E1F2FC"/>
      <path d="M42 138 L198 138 L178 174 Q120 186 62 174 Z" fill="#9E5A35"/>
      <line x1="118" y1="52" x2="118" y2="136" stroke="#7A4322" stroke-width="7"/>
      <polygon points="122,58 176,128 122,128" fill="#FFFFFF"/><polygon points="114,74 72,128 114,128" fill="#F2A93B"/>
      <path d="M32 180 Q76 168 120 180 Q164 192 208 180" fill="none" stroke="#2B72C4" stroke-width="10" stroke-linecap="round"/>
    `,
    '风': `
      <circle cx="120" cy="120" r="94" fill="#E6F5F1"/>
      <path d="M36 96 L146 96 C168 96 170 68 148 68 C134 68 130 80 138 86" fill="none" stroke="#2B72C4" stroke-width="12" stroke-linecap="round"/>
      <path d="M48 132 L176 132 C198 132 198 164 174 164 C160 164 156 150 166 144" fill="none" stroke="#1E8A72" stroke-width="12" stroke-linecap="round"/>
      <ellipse cx="78" cy="166" rx="18" ry="8" transform="rotate(-18 78 166)" fill="#F2A93B"/>
    `,
    '电': `
      <circle cx="120" cy="120" r="94" fill="#232B3E"/>
      <polygon points="134,36 74,126 118,126 104,204 168,108 124,108" fill="#FFE08A" stroke="#F2A93B" stroke-width="5" stroke-linejoin="round"/>
    `,
    '气': `
      <circle cx="120" cy="120" r="94" fill="#E8F2FC"/>
      <path d="M78 148 Q78 112 120 112 Q162 112 162 148 L156 178 L84 178 Z" fill="#E5483A"/>
      <path d="M96 98 Q84 74 100 54 M120 94 Q108 68 124 46 M144 98 Q132 74 148 54" fill="none" stroke="#4CAEE3" stroke-width="8" stroke-linecap="round"/>
    `,
    '雪': `
      <circle cx="120" cy="120" r="94" fill="#DCEEFB"/>
      <g stroke="#2B72C4" stroke-width="10" stroke-linecap="round">
        <line x1="120" y1="46" x2="120" y2="194"/><line x1="46" y1="120" x2="194" y2="120"/>
        <line x1="68" y1="68" x2="172" y2="172"/><line x1="172" y1="68" x2="68" y2="172"/>
      </g>
      <circle cx="120" cy="120" r="22" fill="#FFFFFF" stroke="#4CAEE3" stroke-width="7"/>
    `,
    '草': `
      <circle cx="120" cy="120" r="94" fill="#E6F5F1"/>
      <path d="M62 182 Q72 104 48 76 Q88 106 94 182 Z" fill="#1E8A72"/>
      <path d="M100 182 Q120 82 120 56 Q132 98 140 182 Z" fill="#2A9D8F"/>
      <path d="M146 182 Q156 108 190 78 Q166 116 176 182 Z" fill="#1E8A72"/>
      <rect x="44" y="176" width="152" height="14" rx="7" fill="#146352"/>
    `,
    '林': `
      <circle cx="120" cy="120" r="94" fill="#E6F5F1"/>
      <polygon points="84,56 44,154 124,154" fill="#1E8A72"/>
      <rect x="76" y="154" width="16" height="32" rx="4" fill="#8C5230"/>
      <polygon points="156,56 116,154 196,154" fill="#2A9D8F"/>
      <rect x="148" y="154" width="16" height="32" rx="4" fill="#8C5230"/>
    `,
    '森': `
      <circle cx="120" cy="120" r="94" fill="#E6F5F1"/>
      <polygon points="74,78 38,162 110,162" fill="#146352"/>
      <polygon points="166,78 130,162 202,162" fill="#146352"/>
      <polygon points="120,42 74,156 166,156" fill="#2A9D8F"/>
      <rect x="112" y="156" width="16" height="32" rx="4" fill="#8C5230"/>
      <rect x="68" y="162" width="12" height="24" rx="3" fill="#8C5230"/>
      <rect x="160" y="162" width="12" height="24" rx="3" fill="#8C5230"/>
    `,
    '明': `
      <circle cx="120" cy="120" r="94" fill="#FEF5E0"/>
      <circle cx="120" cy="100" r="46" fill="#F2A93B"/>
      <circle cx="120" cy="100" r="30" fill="#FFE8A3"/>
      <rect x="98" y="144" width="44" height="24" rx="6" fill="#7A8694"/>
      <rect x="106" y="170" width="28" height="12" rx="6" fill="#1E2430"/>
      <g stroke="#E5483A" stroke-width="7" stroke-linecap="round">
        <line x1="120" y1="26" x2="120" y2="42"/><line x1="56" y1="54" x2="68" y2="66"/><line x1="184" y1="54" x2="172" y2="66"/>
      </g>
    `,
    '休': `
      <circle cx="120" cy="120" r="94" fill="#E6F5F1"/>
      <rect x="148" y="96" width="20" height="86" rx="8" fill="#8C5230"/>
      <circle cx="158" cy="74" r="36" fill="#1E8A72"/>
      <circle cx="96" cy="124" r="18" fill="#F7C9AA"/>
      <path d="M62 178 Q88 144 124 156 L132 178 Z" fill="#E5483A"/>
      <path d="M52 182 L188 182" stroke="#2A9D8F" stroke-width="10" stroke-linecap="round"/>
    `,
    '好': `
      <circle cx="120" cy="120" r="94" fill="#FEF4DF"/>
      <rect x="58" y="108" width="32" height="68" rx="10" fill="#2B72C4"/>
      <path d="M90 112 L114 64 Q124 52 134 62 Q140 72 132 98 L168 98 Q182 98 182 114 L174 162 Q170 176 154 176 L90 176 Z" fill="#F2A93B"/>
    `,
    '男': `
      <circle cx="120" cy="120" r="94" fill="#E8F2FC"/>
      <circle cx="120" cy="86" r="34" fill="#F7C9AA"/>
      <path d="M84 78 Q120 42 156 78 Z" fill="#2B72C4"/>
      <rect x="82" y="72" width="84" height="10" rx="5" fill="#1E5594"/>
      <circle cx="108" cy="90" r="3.8" fill="#1E2430"/><circle cx="132" cy="90" r="3.8" fill="#1E2430"/>
      <path d="M108 104 Q120 112 132 104" fill="none" stroke="#8C5230" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M68 186 C70 140 92 126 120 126 C148 126 170 140 172 186 Z" fill="#2B72C4"/>
    `,
    '看': `
      <circle cx="120" cy="120" r="94" fill="#E8F2FC"/>
      <path d="M40 120 Q120 56 200 120 Q120 184 40 120 Z" fill="#FFFFFF" stroke="#1E8A72" stroke-width="7"/>
      <circle cx="120" cy="120" r="30" fill="#1E8A72"/><circle cx="120" cy="120" r="14" fill="#1E2430"/>
      <line x1="162" y1="162" x2="196" y2="196" stroke="#E5483A" stroke-width="14" stroke-linecap="round"/>
    `,
    '书': `
      <circle cx="120" cy="120" r="94" fill="#E8F2FC"/>
      <path d="M120 74 Q76 58 42 72 L42 166 Q76 152 120 170 Z" fill="#FFFFFF" stroke="#2B72C4" stroke-width="6"/>
      <path d="M120 74 Q164 58 198 72 L198 166 Q164 152 120 170 Z" fill="#FFFFFF" stroke="#1E8A72" stroke-width="6"/>
      <line x1="58" y1="98" x2="104" y2="98" stroke="#E5483A" stroke-width="6" stroke-linecap="round"/>
      <line x1="136" y1="98" x2="182" y2="98" stroke="#1E8A72" stroke-width="6" stroke-linecap="round"/>
    `,
    '学': `
      <circle cx="120" cy="120" r="94" fill="#FEF4E4"/>
      <polygon points="120,58 38,98 120,138 202,98" fill="#1E2430"/>
      <path d="M72 114 L72 156 Q120 180 168 156 L168 114" fill="#2B3440"/>
      <line x1="184" y1="106" x2="184" y2="154" stroke="#F2A93B" stroke-width="7" stroke-linecap="round"/>
      <circle cx="184" cy="160" r="9" fill="#E5483A"/>
    `,
    '写': `
      <circle cx="120" cy="120" r="94" fill="#FEF4E4"/>
      <rect x="52" y="56" width="110" height="134" rx="14" fill="#FFFFFF" stroke="#DDD2C2" stroke-width="5"/>
      <line x1="72" y1="92" x2="136" y2="92" stroke="#A6B4C4" stroke-width="6" stroke-linecap="round"/>
      <line x1="72" y1="118" x2="124" y2="118" stroke="#A6B4C4" stroke-width="6" stroke-linecap="round"/>
      <g transform="translate(154 128) rotate(36)">
        <rect x="-10" y="-54" width="20" height="84" rx="6" fill="#E5483A"/>
        <polygon points="-10,30 10,30 0,52" fill="#F2A93B"/>
      </g>
    `,
    '听': `
      <circle cx="120" cy="120" r="94" fill="#E6F5F1"/>
      <path d="M58 134 A62 62 0 0 1 182 134" fill="none" stroke="#1E2430" stroke-width="14" stroke-linecap="round"/>
      <rect x="44" y="122" width="28" height="52" rx="14" fill="#E5483A"/>
      <rect x="168" y="122" width="28" height="52" rx="14" fill="#E5483A"/>
      <path d="M98 134 Q120 112 142 134 M106 150 Q120 136 134 150" fill="none" stroke="#1E8A72" stroke-width="7" stroke-linecap="round"/>
    `,
    '说': `
      <circle cx="120" cy="120" r="94" fill="#E8F2FC"/>
      <rect x="44" y="62" width="112" height="72" rx="22" fill="#2B72C4"/>
      <polygon points="66,130 54,156 90,134" fill="#2B72C4"/>
      <rect x="88" y="108" width="108" height="66" rx="20" fill="#E5483A"/>
      <polygon points="172,170 186,190 152,172" fill="#E5483A"/>
      <circle cx="118" cy="141" r="6" fill="#FFFFFF"/><circle cx="142" cy="141" r="6" fill="#FFFFFF"/><circle cx="166" cy="141" r="6" fill="#FFFFFF"/>
    `,
    '喝': `
      <circle cx="120" cy="120" r="94" fill="#E1F2FC"/>
      <line x1="138" y1="42" x2="124" y2="108" stroke="#E5483A" stroke-width="10" stroke-linecap="round"/>
      <path d="M74 88 L166 88 L154 182 Q120 192 86 182 Z" fill="#FFFFFF" stroke="#2B72C4" stroke-width="6"/>
      <path d="M80 120 L160 120 L152 178 Q120 186 88 178 Z" fill="#4CAEE3"/>
    `,
    '买': `
      <circle cx="120" cy="120" r="94" fill="#FDECEB"/>
      <path d="M88 86 Q88 48 120 48 Q152 48 152 86" fill="none" stroke="#8C5230" stroke-width="10" stroke-linecap="round"/>
      <rect x="58" y="84" width="124" height="104" rx="16" fill="#E5483A"/>
      <circle cx="120" cy="136" r="24" fill="#F2A93B"/>
    `,
    '卖': `
      <circle cx="120" cy="120" r="94" fill="#FEF4E4"/>
      <path d="M44 94 L58 62 L182 62 L196 94 Z" fill="#E5483A"/>
      <rect x="58" y="94" width="124" height="86" rx="10" fill="#FFFFFF" stroke="#E0D4C0" stroke-width="5"/>
      <circle cx="120" cy="136" r="22" fill="#F2A93B"/>
      <rect x="112" y="128" width="16" height="16" rx="3" fill="#FEF4E4"/>
    `,
    '钱': `
      <circle cx="120" cy="120" r="94" fill="#FEF4DF"/>
      <circle cx="120" cy="120" r="64" fill="#F2A93B" stroke="#D98218" stroke-width="8"/>
      <rect x="98" y="98" width="44" height="44" rx="6" fill="#FEF4DF" stroke="#D98218" stroke-width="6"/>
    `,
    '飞': `
      <circle cx="120" cy="120" r="94" fill="#E3F2FD"/>
      <g transform="translate(120 116) rotate(-22)">
        <ellipse cx="0" cy="0" rx="68" ry="17" fill="#FFFFFF" stroke="#2B72C4" stroke-width="5"/>
        <path d="M-12 -14 L16 -60 L32 -56 L14 -14 Z M-12 14 L16 60 L32 56 L14 14 Z" fill="#E5483A"/>
        <path d="M-52 -8 L-70 -32 L-54 -32 L-38 -10 Z" fill="#F2A93B"/>
      </g>
    `,
    '龙': `
      <circle cx="120" cy="120" r="94" fill="#FEF2DF"/>
      <path d="M56 164 C48 118 82 70 132 76 C168 80 184 106 178 136 C172 162 140 168 124 150" fill="none" stroke="#E5483A" stroke-width="26" stroke-linecap="round"/>
      <circle cx="144" cy="96" r="24" fill="#E5483A"/>
      <path d="M132 74 L124 52 M152 74 L166 54" stroke="#F2A93B" stroke-width="7" stroke-linecap="round"/>
      <circle cx="152" cy="94" r="5" fill="#FFE08A"/><circle cx="88" cy="146" r="10" fill="#F2A93B"/>
    `,
    '星': `
      <circle cx="120" cy="120" r="94" fill="#1E2B44"/>
      <polygon points="120,44 139,96 194,96 149,128 166,182 120,149 74,182 91,128 46,96 101,96" fill="#F2A93B"/>
      <polygon points="120,66 132,100 166,100 138,120 148,154 120,134 92,154 102,120 74,100 108,100" fill="#FFE08A"/>
    `,
    '海': `
      <circle cx="120" cy="120" r="94" fill="#DDF0FA"/>
      <circle cx="164" cy="68" r="22" fill="#F2A93B"/>
      <path d="M26 130 Q70 98 116 130 Q160 160 214 126 L214 214 L26 214 Z" fill="#2B72C4"/>
      <path d="M26 160 Q76 134 120 160 Q166 186 214 156 L214 214 L26 214 Z" fill="#1E8A72"/>
    `,
    '路': `
      <circle cx="120" cy="120" r="94" fill="#E6F5F1"/>
      <path d="M88 52 L152 52 L194 196 L46 196 Z" fill="#5E696A"/>
      <line x1="120" y1="68" x2="120" y2="96" stroke="#FFE08A" stroke-width="8" stroke-linecap="round"/>
      <line x1="120" y1="116" x2="120" y2="146" stroke="#FFE08A" stroke-width="10" stroke-linecap="round"/>
      <line x1="120" y1="166" x2="120" y2="190" stroke="#FFE08A" stroke-width="12" stroke-linecap="round"/>
    `,

    // ---- HIGH-FREQUENCY HSK 1–2 COMPOUND SCENES (SO MID-LEVELS HAVE RICH BESPOKE ART!) ----
    '朋友': `
      <circle cx="120" cy="120" r="94" fill="#FEF4E4"/>
      <circle cx="88" cy="86" r="24" fill="#F7C9AA"/><circle cx="152" cy="86" r="24" fill="#F7C9AA"/>
      <path d="M52 178 C54 134 74 120 94 120 C114 120 124 134 124 178 Z" fill="#E5483A"/>
      <path d="M116 178 C116 134 126 120 146 120 C166 120 186 134 188 178 Z" fill="#1E8A72"/>
      <path d="M120 62 C110 50 96 54 98 66 C100 76 120 86 120 86 C120 86 140 76 142 66 C144 54 130 50 120 62 Z" fill="#E5483A"/>
    `,
    '学生': `
      <circle cx="120" cy="120" r="94" fill="#E8F2FC"/>
      <circle cx="120" cy="84" r="28" fill="#F7C9AA"/>
      <path d="M74 184 C76 136 96 122 120 122 C144 122 164 136 166 184 Z" fill="#2B72C4"/>
      <rect x="86" y="138" width="68" height="44" rx="10" fill="#F2A93B"/>
      <line x1="88" y1="126" x2="88" y2="178" stroke="#E5483A" stroke-width="8"/><line x1="152" y1="126" x2="152" y2="178" stroke="#E5483A" stroke-width="8"/>
    `,
    '老师': `
      <circle cx="120" cy="120" r="94" fill="#E6F5F1"/>
      <rect x="44" y="54" width="152" height="92" rx="12" fill="#146352" stroke="#8C5230" stroke-width="8"/>
      <line x1="64" y1="86" x2="128" y2="86" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
      <line x1="64" y1="108" x2="110" y2="108" stroke="#FFE08A" stroke-width="6" stroke-linecap="round"/>
      <circle cx="152" cy="134" r="20" fill="#F7C9AA"/>
      <path d="M122 192 C124 162 138 156 152 156 C166 156 180 162 182 192 Z" fill="#E5483A"/>
    `,
    '医生': `
      <circle cx="120" cy="120" r="94" fill="#FDECEB"/>
      <circle cx="120" cy="82" r="28" fill="#F7C9AA"/>
      <path d="M70 184 C72 136 94 122 120 122 C146 122 168 136 170 184 Z" fill="#FFFFFF" stroke="#D5DEE3" stroke-width="4"/>
      <rect x="114" y="140" width="12" height="28" rx="3" fill="#E5483A"/><rect x="106" y="148" width="28" height="12" rx="3" fill="#E5483A"/>
      <path d="M98 124 Q120 150 142 124" fill="none" stroke="#1E8A72" stroke-width="6"/>
    `,
    '明天': `
      <circle cx="120" cy="120" r="94" fill="#FFF3D6"/>
      <path d="M62 152 A58 58 0 0 1 178 152 Z" fill="#F2A93B"/>
      <line x1="38" y1="152" x2="202" y2="152" stroke="#1E8A72" stroke-width="10" stroke-linecap="round"/>
      <line x1="78" y1="74" x2="156" y2="74" stroke="#E5483A" stroke-width="12" stroke-linecap="round"/>
      <polygon points="180,74 148,54 148,94" fill="#E5483A"/>
    `,
    '今天': `
      <circle cx="120" cy="120" r="94" fill="#FEF4E4"/>
      <rect x="54" y="58" width="132" height="128" rx="18" fill="#FFFFFF" stroke="#E0D4C0" stroke-width="5"/>
      <path d="M54 76 Q54 58 72 58 L168 58 Q186 58 186 76 L186 98 L54 98 Z" fill="#1E8A72"/>
      <circle cx="120" cy="140" r="24" fill="#E5483A"/>
      <polyline points="108,140 117,149 134,130" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    '昨天': `
      <circle cx="120" cy="120" r="94" fill="#E8F2FC"/>
      <circle cx="120" cy="120" r="56" fill="#FFFFFF" stroke="#2B72C4" stroke-width="10"/>
      <path d="M120 76 A44 44 0 1 1 82 142" fill="none" stroke="#E5483A" stroke-width="9" stroke-linecap="round"/>
      <polygon points="72,126 98,136 80,158" fill="#E5483A"/>
    `
  };

  global.ZileConceptArt = C;
})(window);
