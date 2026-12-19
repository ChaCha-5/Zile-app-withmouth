// ZìLè v2.0 Expanded Pictographs (+200 bespoke flat-gouache SVG illustrations)
(function (global) {
  'use strict';

  const EXTRA = {
    // =========================================================================
    // GROUP 1: ANIMALS & ZODIAC (17)
    // =========================================================================
    '猫': `
      <circle cx="120" cy="126" r="84" fill="#FEF5E4"/>
      <polygon points="58,108 50,42 104,76" fill="#F2A93B"/>
      <polygon points="64,96 60,56 94,78" fill="#F28B82"/>
      <polygon points="182,108 190,42 136,76" fill="#F2A93B"/>
      <polygon points="176,96 180,56 146,78" fill="#F28B82"/>
      <ellipse cx="120" cy="134" rx="68" ry="56" fill="#F2A93B"/>
      <path d="M108 80 L114 98 M120 78 L120 100 M132 80 L126 98" stroke="#C97C10" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="120" cy="150" rx="34" ry="24" fill="#FFF8F0"/>
      <circle cx="94" cy="126" r="8" fill="#1E2430"/>
      <circle cx="146" cy="126" r="8" fill="#1E2430"/>
      <circle cx="91" cy="123" r="2.8" fill="#FFF8F0"/>
      <circle cx="143" cy="123" r="2.8" fill="#FFF8F0"/>
      <polygon points="113,138 127,138 120,147" fill="#E5483A"/>
      <path d="M120 147 Q112 158 104 152 M120 147 Q128 158 136 152" fill="none" stroke="#1E2430" stroke-width="4" stroke-linecap="round"/>
      <path d="M34 134 L72 138 M32 148 L72 148 M38 162 L74 156" stroke="#1E2430" stroke-width="4" stroke-linecap="round"/>
      <path d="M206 134 L168 138 M208 148 L168 148 M202 162 L166 156" stroke="#1E2430" stroke-width="4" stroke-linecap="round"/>
    `,
    '狗': `
      <circle cx="120" cy="126" r="84" fill="#E6F5F1"/>
      <ellipse cx="60" cy="124" rx="22" ry="44" transform="rotate(14 60 124)" fill="#7A4322"/>
      <ellipse cx="180" cy="124" rx="22" ry="44" transform="rotate(-14 180 124)" fill="#7A4322"/>
      <ellipse cx="120" cy="128" rx="58" ry="56" fill="#C48B5C"/>
      <ellipse cx="96" cy="116" rx="20" ry="22" fill="#9E5A35"/>
      <ellipse cx="120" cy="150" rx="34" ry="26" fill="#FFF8F0"/>
      <circle cx="96" cy="118" r="7.5" fill="#1E2430"/>
      <circle cx="144" cy="118" r="7.5" fill="#1E2430"/>
      <circle cx="94" cy="115" r="2.5" fill="#FFF8F0"/>
      <circle cx="142" cy="115" r="2.5" fill="#FFF8F0"/>
      <ellipse cx="120" cy="140" rx="14" ry="10" fill="#1E2430"/>
      <path d="M120 150 L120 158 Q110 164 102 156 M120 158 Q130 164 138 156" fill="none" stroke="#1E2430" stroke-width="4" stroke-linecap="round"/>
      <path d="M111 160 Q120 182 129 160 Z" fill="#E5483A"/>
      <rect x="86" y="182" width="68" height="14" rx="7" fill="#E5483A"/>
      <circle cx="120" cy="196" r="8" fill="#F2A93B"/>
    `,
    '猪': `
      <circle cx="120" cy="126" r="84" fill="#FEF5E4"/>
      <ellipse cx="68" cy="78" rx="24" ry="18" transform="rotate(-32 68 78)" fill="#F28B82"/>
      <ellipse cx="172" cy="78" rx="24" ry="18" transform="rotate(32 172 78)" fill="#F28B82"/>
      <circle cx="120" cy="130" r="64" fill="#F9C6C2"/>
      <circle cx="78" cy="144" r="11" fill="#F28B82" opacity="0.55"/>
      <circle cx="162" cy="144" r="11" fill="#F28B82" opacity="0.55"/>
      <circle cx="94" cy="112" r="7.5" fill="#1E2430"/>
      <circle cx="146" cy="112" r="7.5" fill="#1E2430"/>
      <circle cx="92" cy="109" r="2.5" fill="#FFF8F0"/>
      <circle cx="144" cy="109" r="2.5" fill="#FFF8F0"/>
      <ellipse cx="120" cy="142" rx="30" ry="21" fill="#F28B82"/>
      <ellipse cx="109" cy="142" rx="6" ry="9" fill="#C23228"/>
      <ellipse cx="131" cy="142" rx="6" ry="9" fill="#C23228"/>
      <path d="M106 170 Q120 180 134 170" fill="none" stroke="#C23228" stroke-width="4.5" stroke-linecap="round"/>
    `,
    '虎': `
      <circle cx="120" cy="126" r="84" fill="#FDECEB"/>
      <circle cx="64" cy="74" r="20" fill="#F2A93B"/>
      <circle cx="64" cy="74" r="10" fill="#1E2430"/>
      <circle cx="176" cy="74" r="20" fill="#F2A93B"/>
      <circle cx="176" cy="74" r="10" fill="#1E2430"/>
      <ellipse cx="120" cy="132" rx="68" ry="60" fill="#F2A93B"/>
      <path d="M98 86 L142 86 M102 98 L138 98 M120 76 L120 108" stroke="#1E2430" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M54 118 L76 122 M52 136 L74 136 M186 118 L164 122 M188 136 L166 136" stroke="#1E2430" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="120" cy="154" rx="38" ry="28" fill="#FFF8F0"/>
      <circle cx="94" cy="124" r="7.5" fill="#1E2430"/>
      <circle cx="146" cy="124" r="7.5" fill="#1E2430"/>
      <polygon points="111,140 129,140 120,151" fill="#E5483A"/>
      <path d="M120 151 L120 160 M106 162 Q120 172 134 162" fill="none" stroke="#1E2430" stroke-width="4.5" stroke-linecap="round"/>
    `,
    '熊': `
      <circle cx="120" cy="126" r="84" fill="#E6F5F1"/>
      <circle cx="64" cy="72" r="22" fill="#1E2430"/>
      <circle cx="176" cy="72" r="22" fill="#1E2430"/>
      <ellipse cx="120" cy="130" rx="68" ry="58" fill="#FFF8F0" stroke="#E3E8EE" stroke-width="4"/>
      <ellipse cx="90" cy="124" rx="20" ry="24" transform="rotate(-18 90 124)" fill="#1E2430"/>
      <ellipse cx="150" cy="124" rx="20" ry="24" transform="rotate(18 150 124)" fill="#1E2430"/>
      <circle cx="93" cy="120" r="6" fill="#FFF8F0"/>
      <circle cx="147" cy="120" r="6" fill="#FFF8F0"/>
      <circle cx="94" cy="120" r="3" fill="#1E2430"/>
      <circle cx="146" cy="120" r="3" fill="#1E2430"/>
      <ellipse cx="120" cy="146" rx="13" ry="9" fill="#1E2430"/>
      <path d="M108 162 Q120 172 132 162" fill="none" stroke="#1E2430" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M174 176 L202 146" stroke="#1E8A72" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="194" cy="144" rx="12" ry="6" transform="rotate(-25 194 144)" fill="#2A9D8F"/>
    `,
    '象': `
      <circle cx="120" cy="126" r="84" fill="#E8F2FC"/>
      <ellipse cx="58" cy="116" rx="34" ry="48" fill="#9AA5B4"/>
      <ellipse cx="62" cy="118" rx="22" ry="34" fill="#F28B82" opacity="0.5"/>
      <ellipse cx="182" cy="116" rx="34" ry="48" fill="#9AA5B4"/>
      <ellipse cx="178" cy="118" rx="22" ry="34" fill="#F28B82" opacity="0.5"/>
      <circle cx="120" cy="112" r="52" fill="#9AA5B4"/>
      <circle cx="98" cy="106" r="6.5" fill="#1E2430"/>
      <circle cx="142" cy="106" r="6.5" fill="#1E2430"/>
      <path d="M88 134 Q78 156 96 164" fill="none" stroke="#FFF8F0" stroke-width="11" stroke-linecap="round"/>
      <path d="M152 134 Q162 156 144 164" fill="none" stroke="#FFF8F0" stroke-width="11" stroke-linecap="round"/>
      <path d="M120 120 Q120 178 148 192 Q166 196 164 178" fill="none" stroke="#6E7887" stroke-width="22" stroke-linecap="round"/>
      <path d="M120 120 Q120 178 148 192 Q166 196 164 178" fill="none" stroke="#9AA5B4" stroke-width="16" stroke-linecap="round"/>
      <circle cx="176" cy="166" r="6" fill="#4CAEE3"/>
    `,
    '兔': `
      <circle cx="120" cy="136" r="78" fill="#FDECEB"/>
      <ellipse cx="94" cy="70" rx="16" ry="46" transform="rotate(-12 94 70)" fill="#FFF8F0" stroke="#DDD2C2" stroke-width="4"/>
      <ellipse cx="94" cy="72" rx="8" ry="32" transform="rotate(-12 94 72)" fill="#F28B82"/>
      <ellipse cx="146" cy="70" rx="16" ry="46" transform="rotate(12 146 70)" fill="#FFF8F0" stroke="#DDD2C2" stroke-width="4"/>
      <ellipse cx="146" cy="72" rx="8" ry="32" transform="rotate(12 146 72)" fill="#F28B82"/>
      <ellipse cx="120" cy="148" rx="56" ry="48" fill="#FFF8F0" stroke="#DDD2C2" stroke-width="4"/>
      <circle cx="96" cy="140" r="7" fill="#E5483A"/>
      <circle cx="144" cy="140" r="7" fill="#E5483A"/>
      <circle cx="94" cy="138" r="2.5" fill="#FFF8F0"/>
      <circle cx="142" cy="138" r="2.5" fill="#FFF8F0"/>
      <circle cx="80" cy="156" r="10" fill="#F28B82" opacity="0.45"/>
      <circle cx="160" cy="156" r="10" fill="#F28B82" opacity="0.45"/>
      <polygon points="113,154 127,154 120,162" fill="#F28B82"/>
      <path d="M120 162 Q112 172 104 166 M120 162 Q128 172 136 166" fill="none" stroke="#1E2430" stroke-width="3.5" stroke-linecap="round"/>
    `,
    '鼠': `
      <circle cx="120" cy="128" r="82" fill="#FEF5E4"/>
      <circle cx="66" cy="84" r="30" fill="#9AA5B4"/>
      <circle cx="66" cy="84" r="18" fill="#F28B82"/>
      <circle cx="174" cy="84" r="30" fill="#9AA5B4"/>
      <circle cx="174" cy="84" r="18" fill="#F28B82"/>
      <path d="M64 134 C64 92 176 92 176 134 C176 168 140 184 120 188 C100 184 64 168 64 134 Z" fill="#9AA5B4"/>
      <circle cx="96" cy="130" r="7" fill="#1E2430"/>
      <circle cx="144" cy="130" r="7" fill="#1E2430"/>
      <circle cx="94" cy="128" r="2.5" fill="#FFF8F0"/>
      <circle cx="142" cy="128" r="2.5" fill="#FFF8F0"/>
      <circle cx="120" cy="166" r="10" fill="#E5483A"/>
      <path d="M44 150 L82 156 M46 166 L82 166 M196 150 L158 156 M194 166 L158 166" stroke="#1E2430" stroke-width="3.5" stroke-linecap="round"/>
    `,
    '蛇': `
      <ellipse cx="120" cy="198" rx="74" ry="14" fill="#E6F5F1"/>
      <path d="M62 184 C44 156 176 154 178 182 C180 202 68 202 62 184 Z" fill="#1E8A72"/>
      <path d="M72 154 C58 128 168 126 168 152 C168 172 80 172 72 154 Z" fill="#2A9D8F"/>
      <path d="M126 140 C128 106 106 82 120 56" fill="none" stroke="#1E8A72" stroke-width="24" stroke-linecap="round"/>
      <ellipse cx="128" cy="58" rx="28" ry="20" fill="#2A9D8F"/>
      <circle cx="118" cy="54" r="5" fill="#F2A93B"/>
      <circle cx="138" cy="54" r="5" fill="#F2A93B"/>
      <circle cx="118" cy="54" r="2.5" fill="#1E2430"/>
      <circle cx="138" cy="54" r="2.5" fill="#1E2430"/>
      <path d="M156 60 L176 60 L186 52 M176 60 L186 68" fill="none" stroke="#E5483A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="96" cy="150" r="6" fill="#F2A93B"/>
      <circle cx="144" cy="150" r="6" fill="#F2A93B"/>
      <circle cx="120" cy="182" r="7" fill="#F2A93B"/>
    `,
    '猴': `
      <circle cx="120" cy="126" r="84" fill="#FEF5E4"/>
      <circle cx="54" cy="118" r="22" fill="#9E5A35"/>
      <circle cx="56" cy="118" r="12" fill="#F7C797"/>
      <circle cx="186" cy="118" r="22" fill="#9E5A35"/>
      <circle cx="184" cy="118" r="12" fill="#F7C797"/>
      <circle cx="120" cy="122" r="58" fill="#9E5A35"/>
      <circle cx="100" cy="110" r="24" fill="#F7C797"/>
      <circle cx="140" cy="110" r="24" fill="#F7C797"/>
      <ellipse cx="120" cy="148" rx="44" ry="30" fill="#F7C797"/>
      <circle cx="100" cy="112" r="7" fill="#1E2430"/>
      <circle cx="140" cy="112" r="7" fill="#1E2430"/>
      <circle cx="98" cy="109" r="2.5" fill="#FFF8F0"/>
      <circle cx="138" cy="109" r="2.5" fill="#FFF8F0"/>
      <circle cx="114" cy="136" r="3.5" fill="#7A4322"/>
      <circle cx="126" cy="136" r="3.5" fill="#7A4322"/>
      <path d="M98 152 Q120 170 142 152" fill="none" stroke="#7A4322" stroke-width="5" stroke-linecap="round"/>
      <path d="M112 66 Q120 44 134 62" fill="none" stroke="#9E5A35" stroke-width="8" stroke-linecap="round"/>
    `,
    '鸡': `
      <ellipse cx="120" cy="198" rx="68" ry="12" fill="#EFE4D2"/>
      <circle cx="92" cy="54" r="12" fill="#E5483A"/>
      <circle cx="108" cy="48" r="14" fill="#E5483A"/>
      <circle cx="124" cy="56" r="11" fill="#E5483A"/>
      <path d="M148 118 Q186 84 198 122 Q196 154 166 156 Z" fill="#1E8A72"/>
      <path d="M74 128 C74 80 140 78 164 122 C178 150 156 184 118 184 C82 184 68 158 74 128 Z" fill="#FFF8F0" stroke="#EFE4D2" stroke-width="4"/>
      <circle cx="98" cy="90" r="28" fill="#FFF8F0"/>
      <polygon points="74,90 48,100 76,106" fill="#F2A93B"/>
      <ellipse cx="78" cy="112" rx="7" ry="10" fill="#E5483A"/>
      <circle cx="92" cy="88" r="6" fill="#1E2430"/>
      <path d="M108 134 Q136 128 148 152 Q124 164 104 150 Z" fill="#F2A93B"/>
      <path d="M104 182 L104 202 M132 182 L132 202" stroke="#E59819" stroke-width="7" stroke-linecap="round"/>
    `,
    '鸭': `
      <ellipse cx="120" cy="186" rx="84" ry="22" fill="#D5ECF7"/>
      <path d="M62 140 C64 114 140 116 178 130 C190 134 194 148 182 162 C164 180 86 182 68 164 Z" fill="#F2A93B"/>
      <circle cx="92" cy="86" r="30" fill="#1E8A72"/>
      <path d="M78 112 L106 112" stroke="#FFF8F0" stroke-width="7" stroke-linecap="round"/>
      <path d="M66 86 Q40 86 38 96 Q42 106 70 100 Z" fill="#F2A93B"/>
      <circle cx="84" cy="82" r="5.5" fill="#1E2430"/>
      <circle cx="82" cy="80" r="2" fill="#FFF8F0"/>
      <path d="M102 142 Q136 134 154 152 Q128 166 100 156 Z" fill="#E59819"/>
      <path d="M46 186 Q82 174 120 186 Q158 198 194 186" fill="none" stroke="#3B82C4" stroke-width="6" stroke-linecap="round"/>
    `,
    '鹿': `
      <circle cx="120" cy="134" r="78" fill="#E6F5F1"/>
      <path d="M96 90 L76 46 M82 62 L58 58 M88 74 L102 52" fill="none" stroke="#7A4322" stroke-width="8" stroke-linecap="round"/>
      <path d="M144 90 L164 46 M158 62 L182 58 M152 74 L138 52" fill="none" stroke="#7A4322" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="68" cy="108" rx="20" ry="10" transform="rotate(-24 68 108)" fill="#C48B5C"/>
      <ellipse cx="172" cy="108" rx="20" ry="10" transform="rotate(24 172 108)" fill="#C48B5C"/>
      <path d="M78 104 C78 82 162 82 162 104 L148 170 C144 188 96 188 92 170 Z" fill="#C48B5C"/>
      <ellipse cx="120" cy="166" rx="24" ry="20" fill="#FFF8F0"/>
      <circle cx="96" cy="126" r="7" fill="#1E2430"/>
      <circle cx="144" cy="126" r="7" fill="#1E2430"/>
      <ellipse cx="120" cy="160" rx="12" ry="9" fill="#1E2430"/>
      <circle cx="98" cy="96" r="5" fill="#FFF8F0" opacity="0.8"/>
      <circle cx="142" cy="96" r="5" fill="#FFF8F0" opacity="0.8"/>
    `,
    '龟': `
      <ellipse cx="120" cy="186" rx="86" ry="16" fill="#D5ECF7"/>
      <ellipse cx="76" cy="168" rx="16" ry="12" fill="#2A9D8F"/>
      <ellipse cx="152" cy="168" rx="16" ry="12" fill="#2A9D8F"/>
      <path d="M168 142 Q204 128 206 110 Q206 94 190 96 Q172 98 164 124 Z" fill="#2A9D8F"/>
      <circle cx="192" cy="108" r="4.5" fill="#1E2430"/>
      <path d="M54 156 L36 164 L56 168 Z" fill="#2A9D8F"/>
      <path d="M52 158 C52 84 174 84 174 158 Z" fill="#1E8A72"/>
      <polygon points="113,98 134,112 128,136 98,136 92,112" fill="#F2A93B" opacity="0.7"/>
      <polygon points="72,126 90,116 94,142 66,148" fill="#146352"/>
      <polygon points="154,126 136,116 132,142 160,148" fill="#146352"/>
      <rect x="46" y="152" width="134" height="16" rx="8" fill="#F2A93B"/>
    `,
    '蝶': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <path d="M120 116 C94 56 32 48 36 96 C38 124 72 134 114 128 Z" fill="#E5483A"/>
      <path d="M120 116 C146 56 208 48 204 96 C202 124 168 134 126 128 Z" fill="#E5483A"/>
      <path d="M116 130 C76 132 48 166 72 188 C94 204 116 176 118 144 Z" fill="#F2A93B"/>
      <path d="M124 130 C164 132 192 166 168 188 C146 204 124 176 122 144 Z" fill="#F2A93B"/>
      <circle cx="72" cy="92" r="14" fill="#FFE08A"/>
      <circle cx="168" cy="92" r="14" fill="#FFE08A"/>
      <circle cx="84" cy="164" r="9" fill="#FFF8F0"/>
      <circle cx="156" cy="164" r="9" fill="#FFF8F0"/>
      <rect x="112" y="84" width="16" height="84" rx="8" fill="#1E2430"/>
      <path d="M116 86 Q104 54 90 50 M124 86 Q136 54 150 50" fill="none" stroke="#1E2430" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="90" cy="50" r="5" fill="#E5483A"/>
      <circle cx="150" cy="50" r="5" fill="#E5483A"/>
    `,
    '蜂': `
      <circle cx="120" cy="126" r="82" fill="#FEF5E4"/>
      <ellipse cx="98" cy="78" rx="22" ry="34" transform="rotate(-24 98 78)" fill="#D5ECF7" stroke="#4CAEE3" stroke-width="5"/>
      <ellipse cx="144" cy="78" rx="22" ry="34" transform="rotate(24 144 78)" fill="#D5ECF7" stroke="#4CAEE3" stroke-width="5"/>
      <ellipse cx="122" cy="134" rx="58" ry="40" fill="#F2A93B"/>
      <rect x="98" y="96" width="16" height="76" rx="6" fill="#1E2430"/>
      <rect x="128" y="96" width="16" height="76" rx="6" fill="#1E2430"/>
      <polygon points="178,124 202,134 178,144" fill="#1E2430"/>
      <circle cx="80" cy="126" r="6" fill="#1E2430"/>
      <path d="M74 102 Q58 76 46 80 M86 98 Q78 72 68 70" fill="none" stroke="#1E2430" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="46" cy="80" r="4.5" fill="#1E2430"/>
      <circle cx="68" cy="70" r="4.5" fill="#1E2430"/>
    `,
    '狼': `
      <circle cx="120" cy="126" r="84" fill="#E8F2FC"/>
      <circle cx="176" cy="64" r="22" fill="#FFE08A"/>
      <polygon points="68,108 62,42 106,82" fill="#6E7887"/>
      <polygon points="74,94 70,58 96,82" fill="#E3E8EE"/>
      <polygon points="172,108 178,42 134,82" fill="#6E7887"/>
      <polygon points="166,94 170,58 144,82" fill="#E3E8EE"/>
      <polygon points="62,118 120,74 178,118 158,176 120,196 82,176" fill="#6E7887"/>
      <polygon points="74,132 120,120 166,132 148,176 120,192 92,176" fill="#E3E8EE"/>
      <polygon points="88,112 108,118 92,126" fill="#F2A93B"/>
      <polygon points="152,112 132,118 148,126" fill="#F2A93B"/>
      <polygon points="108,158 132,158 120,174" fill="#1E2430"/>
      <path d="M106 180 L120 174 L134 180" fill="none" stroke="#1E2430" stroke-width="4" stroke-linecap="round"/>
    `,

    // =========================================================================
    // GROUP 2: TRANSPORT, TOOLS & EVERYDAY OBJECTS (34)
    // =========================================================================
    '机': `
      <circle cx="120" cy="120" r="86" fill="#D5ECF7"/>
      <path d="M46 168 Q94 156 128 170 Q168 182 198 164" fill="none" stroke="#FFF8F0" stroke-width="10" stroke-linecap="round"/>
      <path d="M52 132 L182 64 Q198 56 196 72 L186 86 L68 150 Z" fill="#FFF8F0" stroke="#3B82C4" stroke-width="6" stroke-linejoin="round"/>
      <polygon points="108,104 64,66 86,58 140,86" fill="#E5483A"/>
      <polygon points="122,124 148,176 170,164 150,108" fill="#E5483A"/>
      <polygon points="56,136 42,108 58,104 72,128" fill="#3B82C4"/>
      <circle cx="152" cy="88" r="5" fill="#3B82C4"/>
      <circle cx="136" cy="96" r="5" fill="#3B82C4"/>
      <circle cx="120" cy="105" r="5" fill="#3B82C4"/>
    `,
    '航': `
      <circle cx="120" cy="120" r="86" fill="#E8F2FC"/>
      <circle cx="120" cy="120" r="66" fill="none" stroke="#3B82C4" stroke-width="6" stroke-dasharray="10 10"/>
      <polygon points="120,42 138,104 198,120 138,136 120,198 102,136 42,120 102,104" fill="#FFF8F0" stroke="#3B82C4" stroke-width="6" stroke-linejoin="round"/>
      <polygon points="120,42 138,104 120,120" fill="#E5483A"/>
      <polygon points="120,42 102,104 120,120" fill="#F2A93B"/>
      <polygon points="120,198 138,136 120,120" fill="#1E8A72"/>
      <polygon points="120,198 102,136 120,120" fill="#3B82C4"/>
      <circle cx="120" cy="120" r="14" fill="#F2A93B" stroke="#FFF8F0" stroke-width="4"/>
    `,
    '船': `
      <circle cx="120" cy="120" r="86" fill="#E8F2FC"/>
      <line x1="120" y1="42" x2="120" y2="152" stroke="#7A4322" stroke-width="9" stroke-linecap="round"/>
      <path d="M124 48 L184 134 L124 134 Z" fill="#E5483A"/>
      <path d="M114 60 L64 134 L114 134 Z" fill="#FFF8F0" stroke="#F2A93B" stroke-width="5" stroke-linejoin="round"/>
      <path d="M46 146 L194 146 L174 182 Q120 192 66 182 Z" fill="#9E5A35"/>
      <rect x="66" y="146" width="108" height="12" fill="#F2A93B"/>
      <path d="M36 188 Q78 174 120 188 Q162 202 204 188" fill="none" stroke="#3B82C4" stroke-width="10" stroke-linecap="round"/>
      <path d="M54 204 Q88 194 120 204 Q152 214 186 204" fill="none" stroke="#4CAEE3" stroke-width="7" stroke-linecap="round"/>
    `,
    '伞': `
      <circle cx="120" cy="120" r="84" fill="#E8F2FC"/>
      <line x1="120" y1="42" x2="120" y2="184" stroke="#7A4322" stroke-width="10" stroke-linecap="round"/>
      <path d="M120 184 Q120 206 102 206 Q88 206 88 190" fill="none" stroke="#9E5A35" stroke-width="10" stroke-linecap="round"/>
      <path d="M36 126 C42 62 198 62 204 126 Q178 112 162 126 Q142 112 120 126 Q98 112 78 126 Q62 112 36 126 Z" fill="#E5483A"/>
      <path d="M82 122 C88 74 152 74 158 122 Q138 112 120 124 Q102 112 82 122 Z" fill="#F2A93B"/>
      <circle cx="52" cy="54" r="6" fill="#4CAEE3"/>
      <circle cx="190" cy="58" r="6" fill="#4CAEE3"/>
      <circle cx="174" cy="40" r="5" fill="#3B82C4"/>
    `,
    '页': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <path d="M62 42 L144 42 L182 80 L182 198 L62 198 Z" fill="#FFF8F0" stroke="#9E5A35" stroke-width="7" stroke-linejoin="round"/>
      <polygon points="144,42 144,80 182,80" fill="#F2A93B"/>
      <line x1="84" y1="88" x2="132" y2="88" stroke="#E5483A" stroke-width="9" stroke-linecap="round"/>
      <line x1="84" y1="116" x2="158" y2="116" stroke="#1E8A72" stroke-width="8" stroke-linecap="round"/>
      <line x1="84" y1="142" x2="158" y2="142" stroke="#3B82C4" stroke-width="8" stroke-linecap="round"/>
      <line x1="84" y1="168" x2="138" y2="168" stroke="#9AA5B4" stroke-width="8" stroke-linecap="round"/>
    `,
    '典': `
      <ellipse cx="120" cy="196" rx="76" ry="12" fill="#EFE4D2"/>
      <rect x="48" y="48" width="144" height="140" rx="14" fill="#E5483A"/>
      <rect x="48" y="48" width="26" height="140" rx="10" fill="#C23228"/>
      <rect x="92" y="72" width="76" height="92" rx="10" fill="#FFF8F0"/>
      <rect x="104" y="86" width="52" height="12" rx="5" fill="#F2A93B"/>
      <rect x="104" y="108" width="52" height="10" rx="5" fill="#1E8A72"/>
      <rect x="104" y="128" width="38" height="10" rx="5" fill="#3B82C4"/>
      <polygon points="154,188 154,216 166,204 178,216 178,188" fill="#F2A93B"/>
    `,
    '灯': `
      <circle cx="120" cy="112" r="82" fill="#FEF5E4"/>
      <circle cx="120" cy="108" r="56" fill="#FFE08A" opacity="0.7"/>
      <line x1="120" y1="24" x2="120" y2="54" stroke="#7A4322" stroke-width="8" stroke-linecap="round"/>
      <rect x="92" y="52" width="56" height="16" rx="6" fill="#1E2430"/>
      <ellipse cx="120" cy="114" rx="54" ry="48" fill="#E5483A"/>
      <ellipse cx="120" cy="114" rx="28" ry="48" fill="#F2A93B" opacity="0.88"/>
      <line x1="120" y1="66" x2="120" y2="162" stroke="#E5483A" stroke-width="6"/>
      <rect x="94" y="158" width="52" height="16" rx="6" fill="#1E2430"/>
      <line x1="120" y1="174" x2="120" y2="212" stroke="#F2A93B" stroke-width="9" stroke-linecap="round"/>
      <line x1="108" y1="184" x2="104" y2="208" stroke="#E5483A" stroke-width="5" stroke-linecap="round"/>
      <line x1="132" y1="184" x2="136" y2="208" stroke="#E5483A" stroke-width="5" stroke-linecap="round"/>
    `,
    '窗': `
      <rect x="46" y="44" width="148" height="152" rx="18" fill="#9E5A35"/>
      <rect x="60" y="58" width="120" height="124" rx="10" fill="#D5ECF7"/>
      <circle cx="148" cy="86" r="14" fill="#F2A93B"/>
      <path d="M62 162 L94 128 L124 156 L152 134 L178 162 L178 180 L62 180 Z" fill="#1E8A72" opacity="0.7"/>
      <line x1="120" y1="56" x2="120" y2="184" stroke="#9E5A35" stroke-width="11"/>
      <line x1="58" y1="120" x2="182" y2="120" stroke="#9E5A35" stroke-width="11"/>
      <rect x="38" y="190" width="164" height="16" rx="8" fill="#7A4322"/>
    `,
    '杯': `
      <ellipse cx="114" cy="198" rx="64" ry="12" fill="#EFE4D2"/>
      <path d="M160 100 C196 100 198 158 158 158" fill="none" stroke="#1E8A72" stroke-width="15" stroke-linecap="round"/>
      <path d="M64 88 L164 88 L154 176 Q150 194 114 194 Q78 194 74 176 Z" fill="#1E8A72"/>
      <rect x="74" y="114" width="80" height="22" rx="8" fill="#F2A93B"/>
      <ellipse cx="114" cy="88" rx="50" ry="11" fill="#FFF8F0" stroke="#146352" stroke-width="4"/>
      <path d="M94 68 Q86 52 96 40 M116 64 Q108 46 118 34 M136 68 Q128 52 138 40" fill="none" stroke="#F28B82" stroke-width="5.5" stroke-linecap="round"/>
    `,
    '酒': `
      <ellipse cx="120" cy="200" rx="74" ry="12" fill="#EFE4D2"/>
      <rect x="86" y="42" width="48" height="18" rx="7" fill="#E5483A"/>
      <rect x="94" y="60" width="32" height="24" fill="#9E5A35"/>
      <path d="M64 118 C64 82 156 82 156 118 C156 172 142 194 110 194 C78 194 64 172 64 118 Z" fill="#C48B5C"/>
      <polygon points="110,104 134,128 110,152 86,128" fill="#E5483A"/>
      <circle cx="110" cy="128" r="9" fill="#F2A93B"/>
      <path d="M156 156 L196 156 L190 192 Q176 198 162 192 Z" fill="#FFF8F0" stroke="#3B82C4" stroke-width="5"/>
      <ellipse cx="176" cy="156" rx="20" ry="6" fill="#FFE08A"/>
    `,
    '床': `
      <ellipse cx="120" cy="196" rx="88" ry="12" fill="#EFE4D2"/>
      <rect x="38" y="84" width="18" height="106" rx="8" fill="#7A4322"/>
      <rect x="184" y="122" width="18" height="68" rx="8" fill="#7A4322"/>
      <rect x="46" y="148" width="148" height="24" rx="8" fill="#9E5A35"/>
      <rect x="56" y="124" width="128" height="28" rx="10" fill="#FFF8F0"/>
      <rect x="62" y="106" width="44" height="24" rx="11" fill="#F2A93B"/>
      <path d="M102 122 L182 122 Q190 122 190 134 L190 164 L96 164 L96 132 Q96 122 102 122 Z" fill="#3B82C4"/>
      <line x1="112" y1="142" x2="174" y2="142" stroke="#A6CCE8" stroke-width="7" stroke-linecap="round"/>
    `,
    '桌': `
      <ellipse cx="120" cy="198" rx="86" ry="12" fill="#EFE4D2"/>
      <rect x="56" y="104" width="18" height="90" rx="7" fill="#7A4322"/>
      <rect x="166" y="104" width="18" height="90" rx="7" fill="#7A4322"/>
      <rect x="64" y="114" width="112" height="18" rx="6" fill="#9E5A35"/>
      <polygon points="34,102 58,72 182,72 206,102" fill="#C48B5C"/>
      <rect x="34" y="96" width="172" height="18" rx="7" fill="#9E5A35"/>
      <circle cx="152" cy="76" r="14" fill="#1E8A72"/>
      <rect x="142" y="76" width="20" height="16" rx="4" fill="#E5483A"/>
    `,
    '椅': `
      <ellipse cx="120" cy="202" rx="66" ry="11" fill="#EFE4D2"/>
      <rect x="74" y="44" width="16" height="154" rx="7" fill="#7A4322"/>
      <rect x="150" y="44" width="16" height="84" rx="7" fill="#7A4322"/>
      <rect x="82" y="54" width="76" height="20" rx="7" fill="#C48B5C"/>
      <rect x="82" y="84" width="76" height="18" rx="7" fill="#C48B5C"/>
      <rect x="64" y="122" width="112" height="22" rx="9" fill="#E5483A"/>
      <rect x="152" y="142" width="16" height="56" rx="7" fill="#7A4322"/>
      <rect x="86" y="168" width="70" height="10" rx="5" fill="#9E5A35"/>
    `,
    '镜': `
      <circle cx="120" cy="116" r="84" fill="#FDECEB"/>
      <rect x="108" y="156" width="24" height="56" rx="12" fill="#F2A93B"/>
      <circle cx="120" cy="102" r="64" fill="#F2A93B"/>
      <circle cx="120" cy="102" r="50" fill="#D5ECF7"/>
      <path d="M88 86 L112 62 M94 114 L138 70 M116 128 L144 100" stroke="#FFF8F0" stroke-width="8" stroke-linecap="round" opacity="0.9"/>
      <circle cx="120" cy="192" r="6" fill="#E5483A"/>
    `,
    '帽': `
      <circle cx="120" cy="126" r="82" fill="#FEF5E4"/>
      <ellipse cx="120" cy="154" rx="90" ry="26" fill="#F2A93B"/>
      <path d="M62 148 C62 72 178 72 178 148 Z" fill="#F2A93B"/>
      <path d="M64 134 Q120 150 176 134 L178 148 Q120 164 62 148 Z" fill="#E5483A"/>
      <circle cx="164" cy="136" r="12" fill="#FFF8F0"/>
      <circle cx="164" cy="136" r="6" fill="#F2A93B"/>
    `,
    '鞋': `
      <ellipse cx="120" cy="186" rx="88" ry="14" fill="#EFE4D2"/>
      <path d="M44 148 L56 84 L96 84 L126 120 L182 130 C200 134 202 158 192 168 L44 168 Z" fill="#E5483A"/>
      <path d="M154 130 L186 134 C200 138 202 158 192 166 L154 166 Z" fill="#FFF8F0"/>
      <rect x="40" y="160" width="160" height="20" rx="10" fill="#FFF8F0" stroke="#1E2430" stroke-width="4"/>
      <line x1="100" y1="102" x2="120" y2="96" stroke="#FFF8F0" stroke-width="6" stroke-linecap="round"/>
      <line x1="112" y1="114" x2="132" y2="108" stroke="#FFF8F0" stroke-width="6" stroke-linecap="round"/>
      <circle cx="76" cy="136" r="10" fill="#F2A93B"/>
    `,
    '包': `
      <ellipse cx="120" cy="200" rx="72" ry="12" fill="#EFE4D2"/>
      <path d="M90 66 C90 36 150 36 150 66" fill="none" stroke="#7A4322" stroke-width="12" stroke-linecap="round"/>
      <rect x="54" y="64" width="132" height="128" rx="28" fill="#1E8A72"/>
      <path d="M54 96 Q120 124 186 96 L186 84 Q186 64 164 64 L76 64 Q54 64 54 84 Z" fill="#2A9D8F"/>
      <rect x="74" y="132" width="92" height="44" rx="14" fill="#146352"/>
      <rect x="108" y="96" width="24" height="28" rx="8" fill="#F2A93B"/>
      <circle cx="120" cy="110" r="5" fill="#7A4322"/>
    `,
    '表': `
      <circle cx="120" cy="120" r="84" fill="#E8F2FC"/>
      <rect x="94" y="28" width="52" height="48" rx="12" fill="#9E5A35"/>
      <rect x="94" y="164" width="52" height="48" rx="12" fill="#9E5A35"/>
      <rect x="172" y="108" width="14" height="24" rx="6" fill="#E59819"/>
      <circle cx="120" cy="120" r="56" fill="#F2A93B"/>
      <circle cx="120" cy="120" r="44" fill="#FFF8F0"/>
      <circle cx="120" cy="84" r="4" fill="#1E2430"/>
      <circle cx="156" cy="120" r="4" fill="#1E2430"/>
      <circle cx="120" cy="156" r="4" fill="#1E2430"/>
      <circle cx="84" cy="120" r="4" fill="#1E2430"/>
      <line x1="120" y1="120" x2="120" y2="92" stroke="#1E2430" stroke-width="7" stroke-linecap="round"/>
      <line x1="120" y1="120" x2="144" y2="128" stroke="#E5483A" stroke-width="6" stroke-linecap="round"/>
      <circle cx="120" cy="120" r="6" fill="#E5483A"/>
    `,
    '钟': `
      <ellipse cx="120" cy="200" rx="74" ry="12" fill="#EFE4D2"/>
      <circle cx="120" cy="48" r="16" fill="#C97C10"/>
      <path d="M120 56 C78 56 62 94 56 146 L42 174 L198 174 L184 146 C178 94 162 56 120 56 Z" fill="#F2A93B"/>
      <rect x="58" y="138" width="124" height="14" rx="7" fill="#E5483A"/>
      <circle cx="120" cy="184" r="16" fill="#7A4322"/>
      <path d="M36 92 Q24 114 36 136 M204 92 Q216 114 204 136" fill="none" stroke="#3B82C4" stroke-width="6" stroke-linecap="round"/>
    `,
    '笔': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <path d="M54 190 Q98 178 144 192 Q178 200 198 184" fill="none" stroke="#1E2430" stroke-width="10" stroke-linecap="round"/>
      <g transform="rotate(36 120 116)">
        <rect x="108" y="28" width="24" height="114" rx="10" fill="#9E5A35"/>
        <rect x="108" y="54" width="24" height="12" fill="#F2A93B"/>
        <rect x="106" y="132" width="28" height="18" rx="4" fill="#1E8A72"/>
        <path d="M108 150 L132 150 L120 194 Z" fill="#1E2430"/>
      </g>
    `,
    '纸': `
      <circle cx="120" cy="120" r="84" fill="#E6F5F1"/>
      <rect x="60" y="56" width="120" height="128" rx="8" fill="#FFF8F0" stroke="#DDD2C2" stroke-width="5"/>
      <rect x="44" y="44" width="152" height="22" rx="11" fill="#F2A93B"/>
      <rect x="44" y="174" width="152" height="22" rx="11" fill="#F2A93B"/>
      <circle cx="44" cy="55" r="8" fill="#E5483A"/>
      <circle cx="196" cy="55" r="8" fill="#E5483A"/>
      <circle cx="44" cy="185" r="8" fill="#E5483A"/>
      <circle cx="196" cy="185" r="8" fill="#E5483A"/>
      <path d="M84 96 Q104 84 120 96 Q136 108 156 96 M84 124 L156 124 M84 148 L136 148" fill="none" stroke="#9AA5B4" stroke-width="6" stroke-linecap="round"/>
    `,
    '碗': `
      <ellipse cx="120" cy="188" rx="70" ry="12" fill="#EFE4D2"/>
      <line x1="126" y1="42" x2="194" y2="96" stroke="#9E5A35" stroke-width="9" stroke-linecap="round"/>
      <line x1="112" y1="54" x2="196" y2="112" stroke="#7A4322" stroke-width="9" stroke-linecap="round"/>
      <path d="M42 104 L198 104 C194 162 162 184 120 184 C78 184 46 162 42 104 Z" fill="#FFF8F0" stroke="#3B82C4" stroke-width="7"/>
      <path d="M56 128 Q88 140 120 128 Q152 116 184 128" fill="none" stroke="#3B82C4" stroke-width="7" stroke-linecap="round"/>
      <rect x="92" y="178" width="56" height="14" rx="6" fill="#3B82C4"/>
      <ellipse cx="120" cy="104" rx="78" ry="14" fill="#E8F2FC" stroke="#3B82C4" stroke-width="5"/>
    `,
    '盘': `
      <circle cx="120" cy="120" r="86" fill="#FEF5E4"/>
      <circle cx="120" cy="120" r="76" fill="#FFF8F0" stroke="#3B82C4" stroke-width="8"/>
      <circle cx="120" cy="120" r="56" fill="none" stroke="#3B82C4" stroke-width="4" stroke-dasharray="10 8"/>
      <circle cx="120" cy="120" r="42" fill="#E8F2FC"/>
      <circle cx="106" cy="110" r="12" fill="#E5483A"/>
      <circle cx="134" cy="114" r="11" fill="#F2A93B"/>
      <ellipse cx="120" cy="134" rx="18" ry="9" fill="#1E8A72"/>
    `,
    '筷': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <polygon points="44,158 190,62 198,74 52,168" fill="#9E5A35"/>
      <polygon points="44,180 194,108 200,120 50,190" fill="#7A4322"/>
      <line x1="168" y1="76" x2="180" y2="86" stroke="#F2A93B" stroke-width="6"/>
      <line x1="172" y1="118" x2="182" y2="128" stroke="#F2A93B" stroke-width="6"/>
      <path d="M98 158 Q120 144 142 158 L142 184 L98 184 Z" fill="#E5483A"/>
      <circle cx="70" cy="100" r="18" fill="#FFF8F0" stroke="#DDD2C2" stroke-width="4"/>
      <circle cx="70" cy="100" r="7" fill="#E5483A"/>
    `,
    '锅': `
      <ellipse cx="120" cy="198" rx="76" ry="12" fill="#EFE4D2"/>
      <rect x="28" y="108" width="28" height="14" rx="7" fill="#1E2430"/>
      <rect x="184" y="108" width="28" height="14" rx="7" fill="#1E2430"/>
      <path d="M50 112 L190 112 L180 176 Q176 194 120 194 Q64 194 60 176 Z" fill="#E5483A"/>
      <path d="M52 108 C58 76 182 76 188 108 Z" fill="#C23228"/>
      <circle cx="120" cy="76" r="12" fill="#F2A93B"/>
      <rect x="74" y="138" width="92" height="14" rx="7" fill="#F2A93B"/>
      <path d="M92 64 Q86 48 96 36 M148 64 Q142 48 152 36" fill="none" stroke="#9AA5B4" stroke-width="6" stroke-linecap="round"/>
    `,
    '瓶': `
      <ellipse cx="120" cy="202" rx="64" ry="11" fill="#EFE4D2"/>
      <rect x="94" y="42" width="52" height="14" rx="7" fill="#1E8A72"/>
      <path d="M102 56 L138 56 L134 90 C168 104 172 154 152 194 L88 194 C68 154 72 104 106 90 Z" fill="#2A9D8F"/>
      <path d="M78 134 Q120 150 162 134" fill="none" stroke="#FFF8F0" stroke-width="8" stroke-linecap="round"/>
      <circle cx="120" cy="156" r="14" fill="#F2A93B"/>
      <path d="M120 42 Q126 24 144 26 Q138 42 120 42 Z" fill="#E5483A"/>
    `,
    '箱': `
      <ellipse cx="120" cy="198" rx="82" ry="12" fill="#EFE4D2"/>
      <path d="M94 64 L94 46 Q94 38 104 38 L136 38 Q146 38 146 46 L146 64" fill="none" stroke="#7A4322" stroke-width="11" stroke-linecap="round"/>
      <rect x="44" y="64" width="152" height="122" rx="18" fill="#9E5A35"/>
      <rect x="56" y="76" width="128" height="98" rx="10" fill="#C48B5C"/>
      <rect x="76" y="64" width="18" height="122" fill="#F2A93B"/>
      <rect x="146" y="64" width="18" height="122" fill="#F2A93B"/>
      <rect x="44" y="114" width="152" height="12" fill="#7A4322"/>
      <rect x="108" y="106" width="24" height="28" rx="6" fill="#E5483A"/>
      <circle cx="120" cy="120" r="4" fill="#FFF8F0"/>
    `,
    '钥': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <g transform="rotate(-35 120 120)">
        <circle cx="82" cy="120" r="36" fill="#F2A93B"/>
        <circle cx="82" cy="120" r="16" fill="#FEF5E4"/>
        <rect x="114" y="110" width="90" height="20" rx="9" fill="#E59819"/>
        <rect x="156" y="128" width="14" height="24" rx="5" fill="#E59819"/>
        <rect x="180" y="128" width="14" height="32" rx="5" fill="#E59819"/>
        <circle cx="82" cy="84" r="6" fill="#E5483A"/>
      </g>
    `,
    '锁': `
      <circle cx="120" cy="124" r="84" fill="#E8F2FC"/>
      <path d="M84 106 L84 74 C84 42 156 42 156 74 L156 106" fill="none" stroke="#6E7887" stroke-width="18" stroke-linecap="round"/>
      <rect x="56" y="100" width="128" height="96" rx="22" fill="#F2A93B"/>
      <rect x="68" y="112" width="104" height="72" rx="14" fill="#E59819"/>
      <circle cx="120" cy="138" r="13" fill="#1E2430"/>
      <polygon points="113,146 127,146 131,172 109,172" fill="#1E2430"/>
    `,
    '剪': `
      <circle cx="120" cy="120" r="84" fill="#FDECEB"/>
      <polygon points="114,122 52,48 74,40 132,114" fill="#9AA5B4"/>
      <polygon points="126,122 188,48 166,40 108,114" fill="#6E7887"/>
      <circle cx="120" cy="116" r="10" fill="#F2A93B"/>
      <circle cx="84" cy="168" r="28" fill="none" stroke="#E5483A" stroke-width="14"/>
      <circle cx="156" cy="168" r="28" fill="none" stroke="#E5483A" stroke-width="14"/>
      <line x1="100" y1="146" x2="116" y2="122" stroke="#E5483A" stroke-width="12" stroke-linecap="round"/>
      <line x1="140" y1="146" x2="124" y2="122" stroke="#E5483A" stroke-width="12" stroke-linecap="round"/>
    `,
    '扇': `
      <circle cx="120" cy="132" r="82" fill="#FEF5E4"/>
      <path d="M120 182 L36 106 A106 106 0 0 1 204 106 Z" fill="#FFF8F0" stroke="#E5483A" stroke-width="8" stroke-linejoin="round"/>
      <path d="M120 182 L56 124 A80 80 0 0 1 184 124 Z" fill="#FDECEB"/>
      <path d="M68 118 L96 86 L120 112 L148 80 L176 118" fill="none" stroke="#1E8A72" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="120" cy="84" r="11" fill="#E5483A"/>
      <line x1="120" y1="182" x2="72" y2="86" stroke="#9E5A35" stroke-width="4" opacity="0.5"/>
      <line x1="120" y1="182" x2="120" y2="68" stroke="#9E5A35" stroke-width="4" opacity="0.5"/>
      <line x1="120" y1="182" x2="168" y2="86" stroke="#9E5A35" stroke-width="4" opacity="0.5"/>
      <circle cx="120" cy="182" r="12" fill="#F2A93B"/>
    `,
    '球': `
      <ellipse cx="120" cy="202" rx="64" ry="11" fill="#EFE4D2"/>
      <circle cx="120" cy="116" r="76" fill="#E5483A"/>
      <path d="M46 116 L194 116" stroke="#1E2430" stroke-width="6"/>
      <path d="M120 40 L120 192" stroke="#1E2430" stroke-width="6"/>
      <path d="M74 54 Q108 116 74 178" fill="none" stroke="#1E2430" stroke-width="6"/>
      <path d="M166 54 Q132 116 166 178" fill="none" stroke="#1E2430" stroke-width="6"/>
      <circle cx="94" cy="82" r="16" fill="#F2A93B" opacity="0.45"/>
    `,
    '网': `
      <rect x="44" y="44" width="152" height="152" rx="22" fill="#E8F2FC" stroke="#3B82C4" stroke-width="12"/>
      <line x1="82" y1="46" x2="82" y2="194" stroke="#3B82C4" stroke-width="8"/>
      <line x1="120" y1="46" x2="120" y2="194" stroke="#3B82C4" stroke-width="8"/>
      <line x1="158" y1="46" x2="158" y2="194" stroke="#3B82C4" stroke-width="8"/>
      <line x1="46" y1="82" x2="194" y2="82" stroke="#1E8A72" stroke-width="8"/>
      <line x1="46" y1="120" x2="194" y2="120" stroke="#1E8A72" stroke-width="8"/>
      <line x1="46" y1="158" x2="194" y2="158" stroke="#1E8A72" stroke-width="8"/>
      <circle cx="82" cy="82" r="7" fill="#F2A93B"/>
      <circle cx="158" cy="82" r="7" fill="#F2A93B"/>
      <circle cx="120" cy="120" r="8" fill="#E5483A"/>
      <circle cx="82" cy="158" r="7" fill="#F2A93B"/>
      <circle cx="158" cy="158" r="7" fill="#F2A93B"/>
    `,
    '信': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <rect x="40" y="66" width="160" height="108" rx="16" fill="#FFF8F0" stroke="#3B82C4" stroke-width="8"/>
      <polyline points="44,72 120,130 196,72" fill="none" stroke="#3B82C4" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="48" y1="168" x2="94" y2="122" stroke="#A6CCE8" stroke-width="6" stroke-linecap="round"/>
      <line x1="192" y1="168" x2="146" y2="122" stroke="#A6CCE8" stroke-width="6" stroke-linecap="round"/>
      <circle cx="120" cy="126" r="18" fill="#E5483A"/>
      <circle cx="120" cy="126" r="8" fill="#F2A93B"/>
    `,

    // =========================================================================
    // GROUP 3: FOOD, DRINK & FLAVORS (20)
    // =========================================================================
    '饭': `
      <ellipse cx="120" cy="198" rx="72" ry="12" fill="#EFE4D2"/>
      <path d="M96 66 Q88 48 98 34 M120 60 Q112 42 122 28 M144 66 Q136 48 146 34" fill="none" stroke="#9AA5B4" stroke-width="6" stroke-linecap="round"/>
      <path d="M54 114 C56 68 184 68 186 114 Z" fill="#FFF8F0" stroke="#EFE4D2" stroke-width="4"/>
      <circle cx="96" cy="96" r="5" fill="#EFE4D2"/>
      <circle cx="120" cy="86" r="5" fill="#EFE4D2"/>
      <circle cx="144" cy="98" r="5" fill="#EFE4D2"/>
      <path d="M44 112 L196 112 C192 164 162 186 120 186 C78 186 48 164 44 112 Z" fill="#E5483A"/>
      <rect x="64" y="132" width="112" height="14" rx="7" fill="#F2A93B"/>
      <rect x="92" y="182" width="56" height="14" rx="6" fill="#C23228"/>
    `,
    '瓜': `
      <circle cx="120" cy="126" r="82" fill="#E6F5F1"/>
      <path d="M38 110 A82 82 0 0 0 202 110 Z" fill="#1E8A72"/>
      <path d="M50 110 A70 70 0 0 0 190 110 Z" fill="#FFF8F0"/>
      <path d="M60 110 A60 60 0 0 0 180 110 Z" fill="#E5483A"/>
      <ellipse cx="94" cy="130" rx="5" ry="9" transform="rotate(20 94 130)" fill="#1E2430"/>
      <ellipse cx="120" cy="144" rx="5" ry="9" fill="#1E2430"/>
      <ellipse cx="146" cy="130" rx="5" ry="9" transform="rotate(-20 146 130)" fill="#1E2430"/>
      <ellipse cx="106" cy="122" rx="4" ry="7" fill="#1E2430"/>
      <ellipse cx="134" cy="122" rx="4" ry="7" fill="#1E2430"/>
    `,
    '蛋': `
      <ellipse cx="120" cy="198" rx="64" ry="12" fill="#EFE4D2"/>
      <path d="M120 40 C162 40 182 104 176 146 C172 180 148 194 120 194 C92 194 68 180 64 146 C58 104 78 40 120 40 Z" fill="#FFF8F0" stroke="#EFE4D2" stroke-width="6"/>
      <circle cx="120" cy="134" r="34" fill="#F2A93B"/>
      <circle cx="108" cy="122" r="10" fill="#FFE08A"/>
      <path d="M74 110 L92 120 L108 106 L126 118 L144 106 L166 116" fill="none" stroke="#E8D8C3" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    '奶': `
      <circle cx="120" cy="124" r="84" fill="#E8F2FC"/>
      <rect x="92" y="42" width="56" height="18" rx="7" fill="#E5483A"/>
      <path d="M98 60 L142 60 L144 86 L162 110 L162 184 Q162 196 148 196 L92 196 Q78 196 78 184 L78 110 L96 86 Z" fill="#FFF8F0" stroke="#3B82C4" stroke-width="7" stroke-linejoin="round"/>
      <rect x="82" y="122" width="76" height="44" fill="#4CAEE3"/>
      <circle cx="120" cy="144" r="14" fill="#FFF8F0"/>
      <circle cx="182" cy="76" r="10" fill="#FFF8F0" stroke="#4CAEE3" stroke-width="4"/>
      <circle cx="192" cy="100" r="6" fill="#4CAEE3"/>
    `,
    '糖': `
      <circle cx="120" cy="120" r="84" fill="#FDECEB"/>
      <g transform="rotate(-24 120 120)">
        <polygon points="36,92 78,120 36,148 48,120" fill="#E5483A"/>
        <polygon points="204,92 162,120 204,148 192,120" fill="#E5483A"/>
        <rect x="72" y="84" width="96" height="72" rx="32" fill="#F2A93B"/>
        <path d="M96 86 Q110 120 96 154" fill="none" stroke="#E5483A" stroke-width="10"/>
        <path d="M126 86 Q140 120 126 154" fill="none" stroke="#FFF8F0" stroke-width="10"/>
        <path d="M150 92 Q160 120 150 148" fill="none" stroke="#E5483A" stroke-width="8"/>
      </g>
    `,
    '菜': `
      <circle cx="120" cy="124" r="84" fill="#FEF5E4"/>
      <path d="M120 192 C72 178 52 128 66 76 C84 56 106 72 114 94 Z" fill="#1E8A72"/>
      <path d="M120 192 C168 178 188 128 174 76 C156 56 134 72 126 94 Z" fill="#1E8A72"/>
      <path d="M120 196 C88 164 84 96 120 44 C156 96 152 164 120 196 Z" fill="#2A9D8F"/>
      <path d="M120 196 C100 186 96 144 120 112 C144 144 140 186 120 196 Z" fill="#FFF8F0"/>
      <path d="M120 74 L120 186 M120 118 L94 96 M120 118 L146 96" stroke="#77C68E" stroke-width="6" stroke-linecap="round"/>
    `,
    '肉': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <path d="M52 134 C46 82 96 52 152 62 C194 70 202 120 184 156 C166 190 60 186 52 134 Z" fill="#9E5A35"/>
      <path d="M64 132 C60 92 100 68 148 76 C182 82 188 120 172 150 C158 176 72 174 64 132 Z" fill="#E5483A"/>
      <circle cx="144" cy="112" r="22" fill="#FFF8F0"/>
      <circle cx="144" cy="112" r="10" fill="#EFE4D2"/>
      <path d="M78 118 Q104 108 114 134 M88 148 Q116 142 138 158" fill="none" stroke="#FDECEB" stroke-width="7" stroke-linecap="round"/>
    `,
    '面': `
      <ellipse cx="120" cy="198" rx="70" ry="12" fill="#EFE4D2"/>
      <line x1="76" y1="48" x2="194" y2="54" stroke="#7A4322" stroke-width="9" stroke-linecap="round"/>
      <line x1="76" y1="64" x2="194" y2="70" stroke="#9E5A35" stroke-width="9" stroke-linecap="round"/>
      <path d="M92 60 L92 122 M110 60 L110 122 M128 60 L128 122 M146 62 L146 122" stroke="#F2A93B" stroke-width="8" stroke-linecap="round"/>
      <path d="M44 116 L196 116 C192 168 162 188 120 188 C78 188 48 168 44 116 Z" fill="#3B82C4"/>
      <path d="M58 136 Q90 148 120 136 Q150 124 182 136" fill="none" stroke="#FFF8F0" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="164" cy="110" rx="18" ry="10" fill="#1E8A72"/>
      <circle cx="76" cy="110" r="12" fill="#FFF8F0"/>
      <circle cx="76" cy="110" r="6" fill="#E5483A"/>
    `,
    '汤': `
      <ellipse cx="120" cy="198" rx="74" ry="12" fill="#EFE4D2"/>
      <path d="M88 64 Q80 46 92 34 M120 58 Q112 40 124 28 M152 64 Q144 46 156 34" fill="none" stroke="#F28B82" stroke-width="6" stroke-linecap="round"/>
      <path d="M44 106 L196 106 C190 166 162 188 120 188 C78 188 50 166 44 106 Z" fill="#1E8A72"/>
      <ellipse cx="120" cy="106" rx="76" ry="18" fill="#F2A93B"/>
      <circle cx="92" cy="106" r="10" fill="#E5483A"/>
      <circle cx="136" cy="102" r="9" fill="#77C68E"/>
      <circle cx="116" cy="112" r="8" fill="#FFF8F0"/>
      <path d="M150 96 L186 52" stroke="#FFF8F0" stroke-width="11" stroke-linecap="round"/>
      <rect x="88" y="182" width="64" height="14" rx="6" fill="#146352"/>
    `,
    '苹': `
      <ellipse cx="120" cy="202" rx="60" ry="11" fill="#EFE4D2"/>
      <path d="M120 74 Q120 44 134 36" fill="none" stroke="#7A4322" stroke-width="9" stroke-linecap="round"/>
      <path d="M126 56 Q158 34 166 64 Q140 76 126 56 Z" fill="#1E8A72"/>
      <path d="M120 78 C84 58 46 86 52 134 C58 178 92 198 120 188 C148 198 182 178 188 134 C194 86 156 58 120 78 Z" fill="#E5483A"/>
      <path d="M78 104 Q74 128 84 146" fill="none" stroke="#FDECEB" stroke-width="9" stroke-linecap="round" opacity="0.8"/>
    `,
    '桃': `
      <ellipse cx="120" cy="202" rx="60" ry="11" fill="#EFE4D2"/>
      <path d="M120 192 C70 176 48 124 68 82 C84 52 120 68 120 44 C120 68 156 52 172 82 C192 124 170 176 120 192 Z" fill="#F28B82"/>
      <path d="M120 192 C146 176 176 138 168 90 C158 64 130 70 120 50" fill="#E5483A" opacity="0.35"/>
      <path d="M120 74 Q102 128 120 186" fill="none" stroke="#FFF8F0" stroke-width="5" stroke-linecap="round" opacity="0.6"/>
      <path d="M120 182 Q76 198 52 172 Q84 154 120 182 Z" fill="#1E8A72"/>
      <path d="M120 182 Q164 198 188 172 Q156 154 120 182 Z" fill="#2A9D8F"/>
    `,
    '蕉': `
      <circle cx="120" cy="120" r="84" fill="#E6F5F1"/>
      <path d="M142 46 C158 98 124 156 54 168 C94 188 168 170 178 96 C180 74 164 52 142 46 Z" fill="#E59819"/>
      <path d="M134 54 C146 106 112 162 46 160 C82 192 164 178 172 104 C174 82 158 58 134 54 Z" fill="#F2A93B"/>
      <path d="M126 62 C134 108 100 152 44 148 C76 176 150 162 158 102 C160 84 146 66 126 62 Z" fill="#FFE08A"/>
      <rect x="130" y="34" width="16" height="24" rx="6" transform="rotate(14 138 46)" fill="#7A4322"/>
      <circle cx="46" cy="154" r="6" fill="#7A4322"/>
    `,
    '甜': `
      <circle cx="120" cy="120" r="84" fill="#FDECEB"/>
      <line x1="120" y1="138" x2="120" y2="206" stroke="#FFF8F0" stroke-width="14" stroke-linecap="round"/>
      <line x1="120" y1="138" x2="120" y2="206" stroke="#DDD2C2" stroke-width="6" stroke-linecap="round"/>
      <circle cx="120" cy="96" r="54" fill="#E5483A"/>
      <path d="M120 96 C120 82 138 82 138 96 C138 118 96 122 96 96 C96 64 154 62 156 96 C158 136 82 140 80 96" fill="none" stroke="#FFF8F0" stroke-width="9" stroke-linecap="round"/>
      <circle cx="62" cy="54" r="7" fill="#F2A93B"/>
      <circle cx="182" cy="64" r="6" fill="#F2A93B"/>
      <circle cx="172" cy="144" r="8" fill="#FFE08A"/>
    `,
    '辣': `
      <circle cx="120" cy="124" r="84" fill="#FEF5E4"/>
      <path d="M150 56 Q168 38 184 52" fill="none" stroke="#1E8A72" stroke-width="10" stroke-linecap="round"/>
      <path d="M132 66 Q154 54 166 78 L142 88 Z" fill="#1E8A72"/>
      <path d="M158 76 C176 116 142 184 54 184 C44 184 44 172 56 168 C108 152 126 114 134 74 Z" fill="#E5483A"/>
      <path d="M136 96 C132 122 114 148 82 162" fill="none" stroke="#FDECEB" stroke-width="7" stroke-linecap="round" opacity="0.7"/>
      <path d="M62 84 C72 64 88 74 80 96 C92 84 102 98 90 112 C74 114 58 102 62 84 Z" fill="#F2A93B"/>
    `,
    '酸': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <path d="M50 120 C50 68 190 68 190 120 C190 172 50 172 50 120 Z" fill="#F2A93B"/>
      <circle cx="48" cy="120" r="10" fill="#F2A93B"/>
      <circle cx="192" cy="120" r="10" fill="#F2A93B"/>
      <circle cx="120" cy="120" r="46" fill="#FFF8F0"/>
      <circle cx="120" cy="120" r="38" fill="#FFE08A"/>
      <line x1="120" y1="82" x2="120" y2="158" stroke="#FFF8F0" stroke-width="5"/>
      <line x1="82" y1="120" x2="158" y2="120" stroke="#FFF8F0" stroke-width="5"/>
      <line x1="93" y1="93" x2="147" y2="147" stroke="#FFF8F0" stroke-width="5"/>
      <line x1="147" y1="93" x2="93" y2="147" stroke="#FFF8F0" stroke-width="5"/>
      <circle cx="182" cy="176" r="8" fill="#4CAEE3"/>
      <circle cx="164" cy="190" r="5" fill="#4CAEE3"/>
    `,
    '咸': `
      <circle cx="120" cy="120" r="84" fill="#E8F2FC"/>
      <g transform="rotate(-140 120 108)">
        <rect x="86" y="70" width="68" height="84" rx="16" fill="#FFF8F0" stroke="#3B82C4" stroke-width="7"/>
        <path d="M90 70 C90 44 150 44 150 70 Z" fill="#9AA5B4"/>
        <circle cx="106" cy="54" r="3" fill="#1E2430"/>
        <circle cx="120" cy="50" r="3" fill="#1E2430"/>
        <circle cx="134" cy="54" r="3" fill="#1E2430"/>
      </g>
      <rect x="136" y="156" width="10" height="10" rx="2" transform="rotate(20 141 161)" fill="#FFF8F0" stroke="#3B82C4" stroke-width="2.5"/>
      <rect x="158" y="172" width="10" height="10" rx="2" transform="rotate(-15 163 177)" fill="#FFF8F0" stroke="#3B82C4" stroke-width="2.5"/>
      <rect x="122" y="178" width="10" height="10" rx="2" transform="rotate(35 127 183)" fill="#FFF8F0" stroke="#3B82C4" stroke-width="2.5"/>
      <rect x="148" y="192" width="9" height="9" rx="2" fill="#FFF8F0" stroke="#3B82C4" stroke-width="2.5"/>
    `,
    '苦': `
      <circle cx="120" cy="120" r="84" fill="#E6F5F1"/>
      <g transform="rotate(-32 120 120)">
        <ellipse cx="120" cy="120" rx="38" ry="74" fill="#1E8A72"/>
        <circle cx="100" cy="86" r="10" fill="#146352"/>
        <circle cx="138" cy="96" r="10" fill="#146352"/>
        <circle cx="96" cy="122" r="11" fill="#146352"/>
        <circle cx="140" cy="134" r="10" fill="#146352"/>
        <circle cx="114" cy="154" r="10" fill="#146352"/>
        <circle cx="120" cy="108" r="9" fill="#2A9D8F"/>
        <circle cx="118" cy="136" r="9" fill="#2A9D8F"/>
      </g>
      <path d="M72 64 Q56 42 74 36" fill="none" stroke="#146352" stroke-width="8" stroke-linecap="round"/>
    `,
    '香': `
      <circle cx="120" cy="124" r="84" fill="#FEF5E4"/>
      <path d="M96 122 Q80 96 102 74 Q120 56 102 36" fill="none" stroke="#F2A93B" stroke-width="7" stroke-linecap="round"/>
      <path d="M120 116 Q138 90 116 66 Q102 50 124 30" fill="none" stroke="#E5483A" stroke-width="7" stroke-linecap="round"/>
      <path d="M144 122 Q160 96 138 74 Q126 58 144 40" fill="none" stroke="#2A9D8F" stroke-width="7" stroke-linecap="round"/>
      <path d="M62 132 L178 132 C174 176 152 192 120 192 C88 192 66 176 62 132 Z" fill="#9E5A35"/>
      <ellipse cx="120" cy="132" rx="58" ry="12" fill="#C48B5C"/>
      <rect x="86" y="188" width="16" height="16" rx="5" fill="#7A4322"/>
      <rect x="138" y="188" width="16" height="16" rx="5" fill="#7A4322"/>
    `,
    '饿': `
      <circle cx="120" cy="124" r="84" fill="#FDECEB"/>
      <path d="M46 122 L194 122 C188 172 160 190 120 190 C80 190 52 172 46 122 Z" fill="#9AA5B4"/>
      <ellipse cx="120" cy="122" rx="74" ry="16" fill="#E3E8EE" stroke="#6E7887" stroke-width="5"/>
      <path d="M84 84 C74 68 96 54 106 68 C114 78 96 90 92 80" fill="none" stroke="#E5483A" stroke-width="6" stroke-linecap="round"/>
      <path d="M132 76 C122 58 148 44 158 60 C166 72 146 86 142 74" fill="none" stroke="#E5483A" stroke-width="6" stroke-linecap="round"/>
      <line x1="76" y1="154" x2="164" y2="154" stroke="#FFF8F0" stroke-width="6" stroke-dasharray="10 10" stroke-linecap="round"/>
    `,
    '饱': `
      <circle cx="120" cy="124" r="84" fill="#FEF5E4"/>
      <path d="M54 124 C56 62 184 62 186 124 Z" fill="#FFF8F0" stroke="#F2A93B" stroke-width="5"/>
      <circle cx="120" cy="76" r="14" fill="#E5483A"/>
      <circle cx="88" cy="96" r="11" fill="#1E8A72"/>
      <circle cx="152" cy="96" r="11" fill="#F2A93B"/>
      <path d="M44 122 L196 122 C192 174 162 194 120 194 C78 194 48 174 44 122 Z" fill="#E5483A"/>
      <path d="M98 152 Q120 170 142 152" fill="none" stroke="#FFE08A" stroke-width="8" stroke-linecap="round"/>
      <circle cx="60" cy="58" r="7" fill="#F2A93B"/>
      <circle cx="184" cy="64" r="7" fill="#F2A93B"/>
    `,

    // =========================================================================
    // GROUP 4: NATURE, PLANTS & GEOGRAPHY (24)
    // =========================================================================
    '树': `
      <ellipse cx="120" cy="204" rx="76" ry="12" fill="#E8DEC8"/>
      <rect x="104" y="114" width="32" height="90" rx="10" fill="#9E5A35"/>
      <path d="M108 148 L74 122 M132 140 L166 116" stroke="#7A4322" stroke-width="11" stroke-linecap="round"/>
      <circle cx="120" cy="76" r="46" fill="#1E8A72"/>
      <circle cx="78" cy="102" r="36" fill="#2A9D8F"/>
      <circle cx="162" cy="102" r="36" fill="#2A9D8F"/>
      <circle cx="120" cy="96" r="38" fill="#77C68E"/>
      <circle cx="96" cy="84" r="8" fill="#E5483A"/>
      <circle cx="144" cy="94" r="8" fill="#E5483A"/>
      <circle cx="120" cy="62" r="7" fill="#F2A93B"/>
    `,
    '叶': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <path d="M56 184 C52 104 106 46 188 52 C192 134 136 188 56 184 Z" fill="#1E8A72"/>
      <path d="M56 184 C106 168 164 114 188 52 C136 62 72 110 56 184 Z" fill="#2A9D8F"/>
      <path d="M40 200 L170 70" stroke="#146352" stroke-width="8" stroke-linecap="round"/>
      <path d="M96 144 L92 108 M96 144 L132 140 M132 108 L128 82 M132 108 L158 106" stroke="#77C68E" stroke-width="5.5" stroke-linecap="round"/>
    `,
    '根': `
      <rect x="30" y="114" width="180" height="88" rx="22" fill="#EFE4D2"/>
      <rect x="30" y="106" width="180" height="18" rx="9" fill="#77C68E"/>
      <rect x="98" y="34" width="44" height="82" rx="10" fill="#9E5A35"/>
      <path d="M110 110 Q96 154 52 184 M118 112 Q112 162 94 196 M124 112 Q132 162 150 196 M132 110 Q148 152 190 182" fill="none" stroke="#7A4322" stroke-width="12" stroke-linecap="round"/>
      <path d="M84 156 L66 154 M156 156 L176 152" stroke="#9E5A35" stroke-width="7" stroke-linecap="round"/>
    `,
    '枝': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <path d="M38 178 Q106 142 196 66" fill="none" stroke="#9E5A35" stroke-width="16" stroke-linecap="round"/>
      <path d="M96 148 Q84 102 68 74" fill="none" stroke="#7A4322" stroke-width="11" stroke-linecap="round"/>
      <path d="M142 114 Q168 122 192 138" fill="none" stroke="#7A4322" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="66" cy="64" rx="18" ry="11" transform="rotate(-35 66 64)" fill="#2A9D8F"/>
      <ellipse cx="144" cy="76" rx="20" ry="11" transform="rotate(-24 144 76)" fill="#1E8A72"/>
      <ellipse cx="192" cy="56" rx="16" ry="10" transform="rotate(-15 192 56)" fill="#77C68E"/>
      <ellipse cx="192" cy="142" rx="18" ry="10" transform="rotate(24 192 142)" fill="#2A9D8F"/>
      <circle cx="114" cy="108" r="10" fill="#E5483A"/>
    `,
    '荷': `
      <ellipse cx="120" cy="172" rx="88" ry="30" fill="#D5ECF7"/>
      <path d="M44 166 A76 26 0 1 0 196 166 L120 166 Z" fill="#1E8A72"/>
      <ellipse cx="120" cy="158" rx="72" ry="20" fill="#2A9D8F"/>
      <path d="M120 156 C86 152 60 116 68 86 C94 94 114 122 120 156 Z" fill="#F28B82"/>
      <path d="M120 156 C154 152 180 116 172 86 C146 94 126 122 120 156 Z" fill="#F28B82"/>
      <path d="M120 156 C94 134 86 86 102 64 C118 82 122 118 120 156 Z" fill="#E5483A"/>
      <path d="M120 156 C146 134 154 86 138 64 C122 82 118 118 120 156 Z" fill="#E5483A"/>
      <path d="M120 156 C104 122 104 72 120 46 C136 72 136 122 120 156 Z" fill="#FDECEB"/>
      <circle cx="120" cy="134" r="11" fill="#F2A93B"/>
    `,
    '松': `
      <ellipse cx="120" cy="204" rx="74" ry="12" fill="#EFE4D2"/>
      <rect x="108" y="154" width="24" height="50" rx="6" fill="#7A4322"/>
      <polygon points="120,92 48,166 192,166" fill="#146352"/>
      <polygon points="120,60 60,126 180,126" fill="#1E8A72"/>
      <polygon points="120,30 74,88 166,88" fill="#2A9D8F"/>
      <circle cx="96" cy="146" r="6" fill="#C48B5C"/>
      <circle cx="144" cy="112" r="6" fill="#C48B5C"/>
    `,
    '梅': `
      <circle cx="120" cy="120" r="84" fill="#FDECEB"/>
      <path d="M40 192 Q96 144 188 76" fill="none" stroke="#7A4322" stroke-width="11" stroke-linecap="round"/>
      <path d="M104 140 Q124 158 158 168" fill="none" stroke="#7A4322" stroke-width="8" stroke-linecap="round"/>
      <g transform="translate(108,104)">
        <circle cx="0" cy="-18" r="14" fill="#E5483A"/>
        <circle cx="17" cy="-6" r="14" fill="#E5483A"/>
        <circle cx="11" cy="15" r="14" fill="#E5483A"/>
        <circle cx="-11" cy="15" r="14" fill="#E5483A"/>
        <circle cx="-17" cy="-6" r="14" fill="#E5483A"/>
        <circle cx="0" cy="0" r="10" fill="#F2A93B"/>
      </g>
      <g transform="translate(162,72) scale(0.7)">
        <circle cx="0" cy="-18" r="14" fill="#F28B82"/>
        <circle cx="17" cy="-6" r="14" fill="#F28B82"/>
        <circle cx="11" cy="15" r="14" fill="#F28B82"/>
        <circle cx="-11" cy="15" r="14" fill="#F28B82"/>
        <circle cx="-17" cy="-6" r="14" fill="#F28B82"/>
        <circle cx="0" cy="0" r="9" fill="#FFE08A"/>
      </g>
      <circle cx="158" cy="164" r="10" fill="#E5483A"/>
    `,
    '生': `
      <circle cx="120" cy="124" r="84" fill="#FEF5E4"/>
      <path d="M46 184 Q120 144 194 184 Z" fill="#9E5A35"/>
      <path d="M120 170 L120 82" stroke="#1E8A72" stroke-width="14" stroke-linecap="round"/>
      <path d="M120 112 C72 110 54 68 78 52 C104 42 120 78 120 112 Z" fill="#2A9D8F"/>
      <path d="M120 100 C168 98 186 58 162 42 C136 32 120 68 120 100 Z" fill="#77C68E"/>
      <circle cx="120" cy="184" r="9" fill="#7A4322"/>
    `,
    '桥': `
      <circle cx="120" cy="120" r="84" fill="#E8F2FC"/>
      <path d="M36 144 Q120 68 204 144 L204 166 L166 166 A46 46 0 0 0 74 166 L36 166 Z" fill="#C48B5C"/>
      <path d="M38 134 Q120 60 202 134" fill="none" stroke="#E5483A" stroke-width="10" stroke-linecap="round"/>
      <line x1="72" y1="106" x2="72" y2="124" stroke="#E5483A" stroke-width="6"/>
      <line x1="120" y1="88" x2="120" y2="108" stroke="#E5483A" stroke-width="6"/>
      <line x1="168" y1="106" x2="168" y2="124" stroke="#E5483A" stroke-width="6"/>
      <path d="M34 176 Q76 162 120 176 Q164 190 206 176" fill="none" stroke="#3B82C4" stroke-width="12" stroke-linecap="round"/>
      <path d="M52 194 Q88 184 120 194 Q152 204 188 194" fill="none" stroke="#4CAEE3" stroke-width="8" stroke-linecap="round"/>
    `,
    '河': `
      <circle cx="120" cy="120" r="86" fill="#E6F5F1"/>
      <path d="M52 164 L82 96 L112 138 L142 74 L188 164 Z" fill="#1E8A72" opacity="0.4"/>
      <path d="M98 40 C138 66 76 106 138 142 C178 166 144 192 92 204 L164 204 C194 182 198 146 156 122 C110 96 160 66 128 40 Z" fill="#3B82C4"/>
      <path d="M114 48 C142 70 96 108 144 138 C170 156 154 180 124 196" fill="none" stroke="#D5ECF7" stroke-width="6" stroke-linecap="round" stroke-dasharray="12 12"/>
      <circle cx="62" cy="122" r="16" fill="#2A9D8F"/>
      <circle cx="182" cy="96" r="14" fill="#1E8A72"/>
    `,
    '江': `
      <circle cx="120" cy="120" r="86" fill="#D5ECF7"/>
      <circle cx="120" cy="64" r="22" fill="#F2A93B"/>
      <polygon points="34,132 76,66 104,132" fill="#146352"/>
      <polygon points="136,132 164,66 206,132" fill="#1E8A72"/>
      <path d="M40 132 L200 132 C192 178 160 202 120 202 C80 202 48 178 40 132 Z" fill="#3B82C4"/>
      <path d="M56 152 Q88 140 120 152 Q152 164 184 152" fill="none" stroke="#FFF8F0" stroke-width="7" stroke-linecap="round"/>
      <path d="M72 176 Q104 166 136 176 Q158 184 174 176" fill="none" stroke="#A6CCE8" stroke-width="6" stroke-linecap="round"/>
    `,
    '湖': `
      <circle cx="120" cy="120" r="86" fill="#FEF5E4"/>
      <path d="M42 126 L84 62 L120 104 L158 56 L198 126 Z" fill="#1E8A72"/>
      <path d="M158 56 L146 78 L158 72 L170 78 Z" fill="#FFF8F0"/>
      <ellipse cx="120" cy="154" rx="82" ry="42" fill="#4CAEE3"/>
      <ellipse cx="120" cy="152" rx="64" ry="26" fill="#3B82C4" opacity="0.55"/>
      <line x1="74" y1="146" x2="112" y2="146" stroke="#FFF8F0" stroke-width="5" stroke-linecap="round"/>
      <line x1="126" y1="164" x2="168" y2="164" stroke="#D5ECF7" stroke-width="5" stroke-linecap="round"/>
      <circle cx="66" cy="54" r="14" fill="#F2A93B"/>
    `,
    '岛': `
      <circle cx="120" cy="120" r="86" fill="#D5ECF7"/>
      <path d="M46 160 Q120 104 194 160 Z" fill="#F2A93B"/>
      <path d="M126 132 Q116 94 134 64" fill="none" stroke="#9E5A35" stroke-width="11" stroke-linecap="round"/>
      <path d="M134 66 Q102 52 84 74 M134 66 Q164 48 182 70 M134 66 Q110 74 96 96 M134 66 Q158 72 174 94" fill="none" stroke="#1E8A72" stroke-width="9" stroke-linecap="round"/>
      <path d="M34 166 Q76 154 120 166 Q164 178 206 166" fill="none" stroke="#3B82C4" stroke-width="12" stroke-linecap="round"/>
      <path d="M52 186 Q88 176 120 186 Q152 196 188 186" fill="none" stroke="#4CAEE3" stroke-width="8" stroke-linecap="round"/>
      <circle cx="64" cy="64" r="14" fill="#F2A93B"/>
    `,
    '城': `
      <ellipse cx="120" cy="198" rx="86" ry="12" fill="#EFE4D2"/>
      <rect x="44" y="100" width="152" height="92" rx="6" fill="#C48B5C"/>
      <rect x="44" y="84" width="24" height="24" rx="4" fill="#9E5A35"/>
      <rect x="82" y="84" width="24" height="24" rx="4" fill="#9E5A35"/>
      <rect x="134" y="84" width="24" height="24" rx="4" fill="#9E5A35"/>
      <rect x="172" y="84" width="24" height="24" rx="4" fill="#9E5A35"/>
      <polygon points="74,86 120,44 166,86" fill="#E5483A"/>
      <rect x="86" y="78" width="68" height="24" fill="#FFF8F0"/>
      <path d="M96 192 L96 146 A24 24 0 0 1 144 146 L144 192 Z" fill="#7A4322"/>
      <circle cx="110" cy="168" r="4" fill="#F2A93B"/>
      <circle cx="130" cy="168" r="4" fill="#F2A93B"/>
    `,
    '市': `
      <ellipse cx="120" cy="198" rx="86" ry="12" fill="#EFE4D2"/>
      <rect x="46" y="114" width="148" height="78" rx="8" fill="#FFF8F0" stroke="#9E5A35" stroke-width="6"/>
      <path d="M36 96 L56 62 L184 62 L204 96 Z" fill="#E5483A"/>
      <rect x="64" y="62" width="26" height="34" fill="#FFF8F0"/>
      <rect x="116" y="62" width="26" height="34" fill="#FFF8F0"/>
      <rect x="164" y="62" width="20" height="34" fill="#FFF8F0"/>
      <rect x="36" y="94" width="168" height="16" rx="8" fill="#F2A93B"/>
      <circle cx="80" cy="150" r="14" fill="#1E8A72"/>
      <circle cx="120" cy="150" r="14" fill="#F2A93B"/>
      <circle cx="160" cy="150" r="14" fill="#E5483A"/>
      <rect x="46" y="164" width="148" height="28" rx="6" fill="#C48B5C"/>
    `,
    '房': `
      <ellipse cx="120" cy="198" rx="82" ry="12" fill="#EFE4D2"/>
      <rect x="150" y="54" width="22" height="44" rx="4" fill="#9E5A35"/>
      <rect x="54" y="106" width="132" height="86" rx="10" fill="#FFF8F0" stroke="#9E5A35" stroke-width="6"/>
      <polygon points="36,112 120,44 204,112" fill="#E5483A"/>
      <rect x="100" y="138" width="40" height="54" rx="6" fill="#9E5A35"/>
      <circle cx="130" cy="166" r="4.5" fill="#F2A93B"/>
      <rect x="66" y="130" width="24" height="26" rx="5" fill="#4CAEE3"/>
      <rect x="150" y="130" width="24" height="26" rx="5" fill="#4CAEE3"/>
    `,
    '楼': `
      <ellipse cx="120" cy="202" rx="76" ry="11" fill="#EFE4D2"/>
      <rect x="62" y="42" width="116" height="156" rx="12" fill="#3B82C4"/>
      <rect x="76" y="60" width="24" height="24" rx="5" fill="#FFE08A"/>
      <rect x="108" y="60" width="24" height="24" rx="5" fill="#D5ECF7"/>
      <rect x="140" y="60" width="24" height="24" rx="5" fill="#FFE08A"/>
      <rect x="76" y="96" width="24" height="24" rx="5" fill="#D5ECF7"/>
      <rect x="108" y="96" width="24" height="24" rx="5" fill="#FFE08A"/>
      <rect x="140" y="96" width="24" height="24" rx="5" fill="#D5ECF7"/>
      <rect x="76" y="132" width="24" height="24" rx="5" fill="#FFE08A"/>
      <rect x="108" y="132" width="24" height="24" rx="5" fill="#D5ECF7"/>
      <rect x="140" y="132" width="24" height="24" rx="5" fill="#FFE08A"/>
      <rect x="104" y="166" width="32" height="32" rx="6" fill="#E5483A"/>
      <rect x="52" y="34" width="136" height="14" rx="7" fill="#234B7A"/>
    `,
    '店': `
      <ellipse cx="120" cy="198" rx="84" ry="12" fill="#EFE4D2"/>
      <rect x="48" y="96" width="144" height="96" rx="10" fill="#FEF5E4" stroke="#9E5A35" stroke-width="6"/>
      <path d="M38 96 L52 58 L188 58 L202 96 Z" fill="#1E8A72"/>
      <circle cx="56" cy="96" r="14" fill="#E5483A"/>
      <circle cx="88" cy="96" r="14" fill="#FFF8F0"/>
      <circle cx="120" cy="96" r="14" fill="#E5483A"/>
      <circle cx="152" cy="96" r="14" fill="#FFF8F0"/>
      <circle cx="184" cy="96" r="14" fill="#E5483A"/>
      <rect x="64" y="126" width="56" height="44" rx="8" fill="#D5ECF7" stroke="#3B82C4" stroke-width="5"/>
      <rect x="134" y="126" width="42" height="66" rx="6" fill="#9E5A35"/>
      <circle cx="166" cy="160" r="4" fill="#F2A93B"/>
    `,
    '园': `
      <rect x="40" y="42" width="160" height="156" rx="28" fill="#E6F5F1" stroke="#1E8A72" stroke-width="10"/>
      <path d="M120 194 Q104 162 128 136 Q146 116 124 98" fill="none" stroke="#EFE4D2" stroke-width="24" stroke-linecap="round"/>
      <rect x="74" y="106" width="14" height="42" rx="5" fill="#9E5A35"/>
      <circle cx="81" cy="86" r="28" fill="#2A9D8F"/>
      <rect x="156" y="124" width="12" height="34" rx="5" fill="#9E5A35"/>
      <circle cx="162" cy="108" r="22" fill="#77C68E"/>
      <circle cx="88" cy="82" r="6" fill="#E5483A"/>
      <circle cx="70" cy="94" r="6" fill="#F2A93B"/>
      <circle cx="164" cy="106" r="6" fill="#E5483A"/>
    `,
    '塔': `
      <ellipse cx="120" cy="206" rx="74" ry="11" fill="#EFE4D2"/>
      <line x1="120" y1="22" x2="120" y2="52" stroke="#F2A93B" stroke-width="7" stroke-linecap="round"/>
      <polygon points="120,42 84,72 156,72" fill="#E5483A"/>
      <rect x="96" y="72" width="48" height="24" fill="#FFF8F0" stroke="#9E5A35" stroke-width="4"/>
      <polygon points="120,86 72,116 168,116" fill="#E5483A"/>
      <rect x="86" y="116" width="68" height="28" fill="#FFF8F0" stroke="#9E5A35" stroke-width="4"/>
      <polygon points="120,132 58,162 182,162" fill="#E5483A"/>
      <rect x="74" y="162" width="92" height="38" fill="#FFF8F0" stroke="#9E5A35" stroke-width="4"/>
      <path d="M108 200 L108 176 A12 12 0 0 1 132 176 L132 200 Z" fill="#7A4322"/>
      <circle cx="120" cy="130" r="6" fill="#F2A93B"/>
    `,
    '井': `
      <ellipse cx="120" cy="200" rx="78" ry="12" fill="#EFE4D2"/>
      <rect x="64" y="70" width="12" height="72" rx="5" fill="#7A4322"/>
      <rect x="164" y="70" width="12" height="72" rx="5" fill="#7A4322"/>
      <polygon points="44,78 120,38 196,78" fill="#E5483A"/>
      <line x1="68" y1="96" x2="172" y2="96" stroke="#9E5A35" stroke-width="8" stroke-linecap="round"/>
      <line x1="120" y1="96" x2="120" y2="124" stroke="#F2A93B" stroke-width="5"/>
      <path d="M104 118 L136 118 L132 142 L108 142 Z" fill="#C48B5C"/>
      <rect x="52" y="138" width="136" height="58" rx="12" fill="#9AA5B4"/>
      <line x1="56" y1="166" x2="184" y2="166" stroke="#6E7887" stroke-width="5"/>
      <line x1="98" y1="138" x2="98" y2="166" stroke="#6E7887" stroke-width="5"/>
      <line x1="142" y1="138" x2="142" y2="166" stroke="#6E7887" stroke-width="5"/>
      <line x1="120" y1="166" x2="120" y2="196" stroke="#6E7887" stroke-width="5"/>
    `,
    '泉': `
      <circle cx="120" cy="120" r="84" fill="#E8F2FC"/>
      <path d="M40 166 C48 118 88 94 120 116 C152 94 192 118 200 166 Z" fill="#9AA5B4"/>
      <ellipse cx="120" cy="176" rx="82" ry="26" fill="#4CAEE3"/>
      <path d="M120 170 L120 72" stroke="#3B82C4" stroke-width="14" stroke-linecap="round"/>
      <path d="M120 80 Q86 52 72 96 M120 80 Q154 52 168 96" fill="none" stroke="#4CAEE3" stroke-width="11" stroke-linecap="round"/>
      <circle cx="88" cy="56" r="8" fill="#4CAEE3"/>
      <circle cx="152" cy="56" r="8" fill="#4CAEE3"/>
      <circle cx="120" cy="46" r="9" fill="#3B82C4"/>
    `,
    '浪': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <path d="M36 178 C46 110 104 46 168 62 C196 70 198 106 172 118 C148 128 134 108 148 94 C132 82 104 102 108 134 C112 160 156 166 204 152 L204 188 L36 188 Z" fill="#3B82C4"/>
      <path d="M46 188 Q82 168 120 184 Q158 198 198 180" fill="none" stroke="#FFF8F0" stroke-width="8" stroke-linecap="round"/>
      <circle cx="182" cy="56" r="9" fill="#FFF8F0"/>
      <circle cx="198" cy="78" r="7" fill="#D5ECF7"/>
      <circle cx="154" cy="44" r="6" fill="#4CAEE3"/>
    `,
    '地': `
      <circle cx="120" cy="120" r="84" fill="#D5ECF7"/>
      <circle cx="120" cy="120" r="72" fill="#3B82C4"/>
      <path d="M74 72 C94 64 118 82 112 108 C106 128 74 132 62 112 C54 96 60 78 74 72 Z" fill="#1E8A72"/>
      <path d="M132 76 C158 72 184 96 178 126 C172 148 142 156 130 138 C122 124 118 82 132 76 Z" fill="#2A9D8F"/>
      <path d="M84 148 C104 140 132 152 128 176 C116 188 86 184 78 168 Z" fill="#77C68E"/>
      <circle cx="120" cy="120" r="72" fill="none" stroke="#FFF8F0" stroke-width="6"/>
    `,

    // =========================================================================
    // GROUP 5: SEASONS, SKY, WEATHER & SOUND (17)
    // =========================================================================
    '春': `
      <circle cx="120" cy="120" r="84" fill="#FDECEB"/>
      <path d="M48 186 Q120 156 192 186" fill="none" stroke="#1E8A72" stroke-width="14" stroke-linecap="round"/>
      <path d="M120 172 L120 108" stroke="#1E8A72" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="96" cy="144" rx="22" ry="11" transform="rotate(-28 96 144)" fill="#2A9D8F"/>
      <ellipse cx="144" cy="144" rx="22" ry="11" transform="rotate(28 144 144)" fill="#77C68E"/>
      <g transform="translate(120,88)">
        <circle cx="0" cy="-24" r="20" fill="#F28B82"/>
        <circle cx="23" cy="-8" r="20" fill="#F28B82"/>
        <circle cx="14" cy="19" r="20" fill="#F28B82"/>
        <circle cx="-14" cy="19" r="20" fill="#F28B82"/>
        <circle cx="-23" cy="-8" r="20" fill="#F28B82"/>
        <circle cx="0" cy="0" r="14" fill="#F2A93B"/>
      </g>
    `,
    '夏': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <g stroke="#F2A93B" stroke-width="9" stroke-linecap="round">
        <line x1="120" y1="24" x2="120" y2="44"/>
        <line x1="48" y1="54" x2="64" y2="68"/>
        <line x1="192" y1="54" x2="176" y2="68"/>
        <line x1="30" y1="108" x2="50" y2="108"/>
        <line x1="190" y1="108" x2="210" y2="108"/>
      </g>
      <circle cx="120" cy="108" r="46" fill="#E5483A"/>
      <circle cx="120" cy="108" r="32" fill="#F2A93B"/>
      <path d="M36 168 Q78 148 120 168 Q162 188 204 168" fill="none" stroke="#3B82C4" stroke-width="14" stroke-linecap="round"/>
      <path d="M52 192 Q86 178 120 192 Q154 206 188 192" fill="none" stroke="#4CAEE3" stroke-width="10" stroke-linecap="round"/>
    `,
    '秋': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <path d="M120 34 L136 80 L176 62 L156 106 L196 122 L150 144 L162 174 L120 156 L78 174 L90 144 L44 122 L84 106 L64 62 L104 80 Z" fill="#E5483A"/>
      <path d="M120 56 L130 88 L158 76 L144 108 L172 120 L140 136 L120 144 L100 136 L68 120 L96 108 L82 76 L110 88 Z" fill="#F2A93B" opacity="0.65"/>
      <path d="M120 82 L120 206" stroke="#7A4322" stroke-width="9" stroke-linecap="round"/>
      <path d="M120 124 L86 112 M120 124 L154 112" stroke="#7A4322" stroke-width="5" stroke-linecap="round"/>
    `,
    '冬': `
      <circle cx="120" cy="120" r="84" fill="#E8F2FC"/>
      <g stroke="#3B82C4" stroke-width="10" stroke-linecap="round">
        <line x1="120" y1="36" x2="120" y2="204"/>
        <line x1="47" y1="78" x2="193" y2="162"/>
        <line x1="193" y1="78" x2="47" y2="162"/>
      </g>
      <g fill="none" stroke="#4CAEE3" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="100,56 120,74 140,56"/>
        <polyline points="100,184 120,166 140,184"/>
        <polyline points="60,104 82,98 76,76"/>
        <polyline points="180,104 158,98 164,76"/>
        <polyline points="60,136 82,142 76,164"/>
        <polyline points="180,136 158,142 164,164"/>
      </g>
      <circle cx="120" cy="120" r="18" fill="#FFF8F0" stroke="#3B82C4" stroke-width="6"/>
    `,
    '夜': `
      <circle cx="120" cy="120" r="84" fill="#1E2430"/>
      <path d="M140 52 C92 54 62 94 74 140 C86 184 138 198 172 170 C134 176 104 148 106 112 C108 82 122 64 140 52 Z" fill="#F2A93B"/>
      <polygon points="154,68 159,82 174,82 162,90 166,104 154,96 142,104 146,90 134,82 149,82" fill="#FFE08A"/>
      <circle cx="176" cy="124" r="6" fill="#FFF8F0"/>
      <circle cx="88" cy="64" r="5" fill="#FFE08A"/>
      <circle cx="64" cy="108" r="4" fill="#FFF8F0"/>
      <circle cx="136" cy="134" r="4.5" fill="#FFE08A"/>
    `,
    '光': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <g stroke="#F2A93B" stroke-width="11" stroke-linecap="round">
        <line x1="120" y1="26" x2="120" y2="62"/>
        <line x1="120" y1="178" x2="120" y2="214"/>
        <line x1="26" y1="120" x2="62" y2="120"/>
        <line x1="178" y1="120" x2="214" y2="120"/>
        <line x1="54" y1="54" x2="78" y2="78"/>
        <line x1="162" y1="162" x2="186" y2="186"/>
        <line x1="186" y1="54" x2="162" y2="78"/>
        <line x1="78" y1="162" x2="54" y2="186"/>
      </g>
      <circle cx="120" cy="120" r="44" fill="#FFE08A"/>
      <polygon points="120,82 132,108 158,120 132,132 120,158 108,132 82,120 108,108" fill="#E5483A"/>
      <circle cx="120" cy="120" r="12" fill="#FFF8F0"/>
    `,
    '声': `
      <circle cx="120" cy="120" r="84" fill="#E6F5F1"/>
      <polygon points="44,100 84,100 124,62 124,178 84,140 44,140" fill="#E5483A"/>
      <rect x="44" y="100" width="24" height="40" rx="6" fill="#C23228"/>
      <path d="M144 96 Q162 120 144 144" fill="none" stroke="#1E8A72" stroke-width="10" stroke-linecap="round"/>
      <path d="M164 78 Q192 120 164 162" fill="none" stroke="#F2A93B" stroke-width="10" stroke-linecap="round"/>
      <path d="M184 60 Q218 120 184 180" fill="none" stroke="#3B82C4" stroke-width="9" stroke-linecap="round"/>
    `,
    '音': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <path d="M94 156 L94 64 L172 48 L172 138" fill="none" stroke="#1E2430" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="94" y1="86" x2="172" y2="70" stroke="#E5483A" stroke-width="12"/>
      <ellipse cx="76" cy="160" rx="22" ry="16" transform="rotate(-18 76 160)" fill="#E5483A"/>
      <ellipse cx="154" cy="144" rx="22" ry="16" transform="rotate(-18 154 144)" fill="#1E8A72"/>
      <circle cx="62" cy="76" r="9" fill="#F2A93B"/>
      <circle cx="188" cy="176" r="8" fill="#3B82C4"/>
    `,
    '雷': `
      <circle cx="120" cy="120" r="84" fill="#E8F2FC"/>
      <path d="M48 112 Q44 74 82 70 Q98 40 138 46 Q172 50 176 80 Q204 86 198 114 Q194 134 166 134 L72 134 Q48 134 48 112 Z" fill="#6E7887"/>
      <polygon points="128,116 94,162 122,162 106,208 158,148 128,148 148,116" fill="#F2A93B" stroke="#E59819" stroke-width="4" stroke-linejoin="round"/>
      <line x1="72" y1="152" x2="62" y2="178" stroke="#4CAEE3" stroke-width="7" stroke-linecap="round"/>
      <line x1="176" y1="152" x2="166" y2="178" stroke="#4CAEE3" stroke-width="7" stroke-linecap="round"/>
    `,
    '冰': `
      <circle cx="120" cy="120" r="84" fill="#E8F2FC"/>
      <polygon points="62,78 120,46 178,78 178,154 120,188 62,154" fill="#4CAEE3"/>
      <polygon points="62,78 120,46 178,78 120,110" fill="#D5ECF7"/>
      <polygon points="120,110 178,78 178,154 120,188" fill="#3B82C4"/>
      <line x1="84" y1="106" x2="104" y2="126" stroke="#FFF8F0" stroke-width="7" stroke-linecap="round"/>
      <line x1="78" y1="126" x2="94" y2="142" stroke="#FFF8F0" stroke-width="6" stroke-linecap="round"/>
      <polygon points="184,54 190,66 202,72 190,78 184,90 178,78 166,72 178,66" fill="#FFF8F0"/>
    `,
    '雾': `
      <circle cx="120" cy="120" r="84" fill="#E8F2FC"/>
      <path d="M52 138 L94 64 L130 112 L160 72 L192 138 Z" fill="#9AA5B4" opacity="0.65"/>
      <rect x="34" y="102" width="144" height="18" rx="9" fill="#FFF8F0" opacity="0.9"/>
      <rect x="64" y="132" width="142" height="18" rx="9" fill="#FFF8F0" opacity="0.92"/>
      <rect x="42" y="162" width="156" height="18" rx="9" fill="#D5ECF7"/>
      <circle cx="176" cy="64" r="14" fill="#FFE08A" opacity="0.65"/>
    `,
    '晴': `
      <circle cx="120" cy="120" r="84" fill="#D5ECF7"/>
      <g stroke="#F2A93B" stroke-width="9" stroke-linecap="round">
        <line x1="120" y1="36" x2="120" y2="54"/>
        <line x1="120" y1="186" x2="120" y2="204"/>
        <line x1="36" y1="120" x2="54" y2="120"/>
        <line x1="186" y1="120" x2="204" y2="120"/>
        <line x1="60" y1="60" x2="74" y2="74"/>
        <line x1="166" y1="166" x2="180" y2="180"/>
        <line x1="180" y1="60" x2="166" y2="74"/>
        <line x1="74" y1="166" x2="60" y2="180"/>
      </g>
      <circle cx="120" cy="120" r="46" fill="#F2A93B"/>
      <circle cx="120" cy="120" r="34" fill="#FFE08A"/>
      <path d="M126 164 Q126 146 144 146 Q152 134 168 138 Q186 140 186 156 Q198 160 194 174 L138 174 Q126 174 126 164 Z" fill="#FFF8F0"/>
    `,
    '阴': `
      <circle cx="120" cy="120" r="84" fill="#E3E8EE"/>
      <circle cx="152" cy="84" r="30" fill="#F2A93B" opacity="0.75"/>
      <path d="M56 122 Q56 90 88 90 Q100 66 132 70 Q160 74 164 98 Q186 102 184 124 Q182 142 156 142 L78 142 Q56 142 56 122 Z" fill="#9AA5B4"/>
      <path d="M42 158 Q42 126 76 126 Q90 100 128 104 Q162 108 166 134 Q194 138 192 162 Q190 182 160 182 L68 182 Q42 182 42 158 Z" fill="#6E7887"/>
    `,
    '虹': `
      <circle cx="120" cy="120" r="84" fill="#E8F2FC"/>
      <path d="M40 162 A80 80 0 0 1 200 162" fill="none" stroke="#E5483A" stroke-width="15" stroke-linecap="round"/>
      <path d="M54 162 A66 66 0 0 1 186 162" fill="none" stroke="#F2A93B" stroke-width="15" stroke-linecap="round"/>
      <path d="M68 162 A52 52 0 0 1 172 162" fill="none" stroke="#2A9D8F" stroke-width="15" stroke-linecap="round"/>
      <path d="M82 162 A38 38 0 0 1 158 162" fill="none" stroke="#3B82C4" stroke-width="14" stroke-linecap="round"/>
      <circle cx="54" cy="166" r="22" fill="#FFF8F0"/>
      <circle cx="74" cy="172" r="18" fill="#FFF8F0"/>
      <circle cx="186" cy="166" r="22" fill="#FFF8F0"/>
      <circle cx="166" cy="172" r="18" fill="#FFF8F0"/>
    `,
    '霜': `
      <circle cx="120" cy="120" r="84" fill="#D5ECF7"/>
      <path d="M52 184 Q108 134 182 62" fill="none" stroke="#3B82C4" stroke-width="9" stroke-linecap="round"/>
      <path d="M86 152 L72 114 M86 152 L124 162 M118 122 L106 84 M118 122 L156 130 M150 92 L142 62 M150 92 L180 96" stroke="#FFF8F0" stroke-width="8" stroke-linecap="round"/>
      <circle cx="72" cy="114" r="6" fill="#4CAEE3"/>
      <circle cx="106" cy="84" r="6" fill="#4CAEE3"/>
      <circle cx="156" cy="130" r="6" fill="#4CAEE3"/>
      <circle cx="182" cy="62" r="8" fill="#FFF8F0"/>
    `,
    '阳': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <g stroke="#F2A93B" stroke-width="9" stroke-linecap="round">
        <line x1="120" y1="30" x2="120" y2="52"/>
        <line x1="58" y1="54" x2="72" y2="70"/>
        <line x1="182" y1="54" x2="168" y2="70"/>
        <line x1="36" y1="112" x2="58" y2="112"/>
        <line x1="182" y1="112" x2="204" y2="112"/>
      </g>
      <circle cx="120" cy="124" r="52" fill="#F2A93B"/>
      <circle cx="120" cy="124" r="36" fill="#E5483A"/>
      <path d="M34 166 Q80 132 124 156 Q164 134 206 166 L206 188 Q120 212 34 188 Z" fill="#1E8A72"/>
    `,
    '空': `
      <circle cx="120" cy="120" r="84" fill="#4CAEE3"/>
      <path d="M44 106 Q44 82 70 82 Q82 62 110 66 Q134 70 136 90 Q154 94 152 112 L62 112 Q44 112 44 106 Z" fill="#FFF8F0"/>
      <path d="M108 164 Q108 144 130 144 Q142 128 168 132 Q190 136 192 154 Q204 158 202 172 L122 172 Q108 172 108 164 Z" fill="#D5ECF7"/>
      <path d="M144 86 Q156 72 168 84 Q180 72 192 86" fill="none" stroke="#1E2430" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M56 146 Q66 134 76 144 Q86 134 96 146" fill="none" stroke="#1E2430" stroke-width="5" stroke-linecap="round"/>
    `,

    // =========================================================================
    // GROUP 6: EXPRESSIONS, BODY & DAILY STATES (18)
    // =========================================================================
    '笑': `
      <circle cx="120" cy="120" r="82" fill="#F2A93B"/>
      <circle cx="120" cy="120" r="72" fill="#FFE08A"/>
      <path d="M74 102 Q90 82 106 102" fill="none" stroke="#1E2430" stroke-width="8" stroke-linecap="round"/>
      <path d="M134 102 Q150 82 166 102" fill="none" stroke="#1E2430" stroke-width="8" stroke-linecap="round"/>
      <circle cx="72" cy="126" r="13" fill="#F28B82" opacity="0.65"/>
      <circle cx="168" cy="126" r="13" fill="#F28B82" opacity="0.65"/>
      <path d="M78 134 Q120 184 162 134 Z" fill="#E5483A"/>
      <path d="M88 136 L152 136 L146 148 L94 148 Z" fill="#FFF8F0"/>
    `,
    '哭': `
      <circle cx="120" cy="120" r="82" fill="#E8F2FC"/>
      <circle cx="120" cy="120" r="68" fill="#FFE08A"/>
      <path d="M76 96 L104 108 M164 96 L136 108" stroke="#1E2430" stroke-width="8" stroke-linecap="round"/>
      <path d="M84 114 L84 176" stroke="#4CAEE3" stroke-width="14" stroke-linecap="round"/>
      <path d="M156 114 L156 176" stroke="#4CAEE3" stroke-width="14" stroke-linecap="round"/>
      <circle cx="84" cy="190" r="9" fill="#3B82C4"/>
      <circle cx="156" cy="190" r="9" fill="#3B82C4"/>
      <path d="M96 154 Q120 134 144 154" fill="none" stroke="#E5483A" stroke-width="8" stroke-linecap="round"/>
    `,
    '睡': `
      <circle cx="120" cy="120" r="84" fill="#1E2430"/>
      <rect x="44" y="130" width="152" height="52" rx="22" fill="#FFF8F0"/>
      <circle cx="106" cy="120" r="44" fill="#FFE08A"/>
      <path d="M84 120 Q92 130 100 120" fill="none" stroke="#1E2430" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M112 120 Q120 130 128 120" fill="none" stroke="#1E2430" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="106" cy="138" r="5" fill="#E5483A"/>
      <path d="M168 52 C142 54 128 76 138 98 C148 118 176 122 190 104 C170 106 154 92 156 74 C158 62 162 56 168 52 Z" fill="#F2A93B"/>
      <circle cx="150" cy="144" r="6" fill="#4CAEE3"/>
      <circle cx="168" cy="130" r="8" fill="#A6CCE8"/>
    `,
    '梦': `
      <circle cx="120" cy="120" r="84" fill="#234B7A"/>
      <path d="M56 130 Q52 94 86 92 Q100 62 138 66 Q172 70 176 100 Q202 106 196 134 Q192 156 160 156 L82 156 Q56 156 56 130 Z" fill="#FFF8F0"/>
      <circle cx="88" cy="176" r="10" fill="#FFF8F0"/>
      <circle cx="66" cy="194" r="6" fill="#D5ECF7"/>
      <polygon points="122,82 129,102 150,102 133,114 139,134 122,122 105,134 111,114 94,102 115,102" fill="#F2A93B"/>
      <circle cx="164" cy="126" r="8" fill="#E5483A"/>
      <circle cx="84" cy="126" r="7" fill="#4CAEE3"/>
    `,
    '脸': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <circle cx="56" cy="122" r="14" fill="#F7C797"/>
      <circle cx="184" cy="122" r="14" fill="#F7C797"/>
      <circle cx="120" cy="124" r="64" fill="#F7C797"/>
      <path d="M58 112 C58 58 182 58 182 112 C164 88 140 82 120 90 C100 82 76 88 58 112 Z" fill="#1E2430"/>
      <circle cx="96" cy="120" r="7" fill="#1E2430"/>
      <circle cx="144" cy="120" r="7" fill="#1E2430"/>
      <circle cx="80" cy="138" r="11" fill="#F28B82" opacity="0.6"/>
      <circle cx="160" cy="138" r="11" fill="#F28B82" opacity="0.6"/>
      <path d="M104 150 Q120 164 136 150" fill="none" stroke="#E5483A" stroke-width="6" stroke-linecap="round"/>
    `,
    '脚': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <path d="M88 102 C74 102 74 134 86 154 C96 172 90 198 118 198 C144 198 146 174 140 152 C134 132 148 112 132 98 C118 86 98 94 88 102 Z" fill="#F2A93B"/>
      <circle cx="82" cy="70" r="14" fill="#E5483A"/>
      <circle cx="106" cy="62" r="10" fill="#E5483A"/>
      <circle cx="126" cy="66" r="9" fill="#E5483A"/>
      <circle cx="144" cy="76" r="8" fill="#E5483A"/>
      <circle cx="158" cy="90" r="7" fill="#E5483A"/>
    `,
    '腿': `
      <ellipse cx="120" cy="202" rx="74" ry="11" fill="#EFE4D2"/>
      <rect x="76" y="42" width="88" height="34" rx="12" fill="#3B82C4"/>
      <path d="M96 72 L82 140 L60 188" fill="none" stroke="#F7C797" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M142 72 L152 138 L178 186" fill="none" stroke="#F7C797" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M46 188 L76 188" stroke="#E5483A" stroke-width="18" stroke-linecap="round"/>
      <path d="M168 186 L196 186" stroke="#E5483A" stroke-width="18" stroke-linecap="round"/>
    `,
    '牙': `
      <circle cx="120" cy="120" r="84" fill="#E8F2FC"/>
      <path d="M74 62 C52 68 50 112 68 140 L82 188 C86 198 102 198 106 184 L114 156 L126 156 L134 184 C138 198 154 198 158 188 L172 140 C190 112 188 68 166 62 C148 56 132 70 120 70 C108 70 92 56 74 62 Z" fill="#FFF8F0" stroke="#3B82C4" stroke-width="7" stroke-linejoin="round"/>
      <polygon points="168,46 173,58 186,62 173,66 168,78 163,66 150,62 163,58" fill="#F2A93B"/>
      <path d="M84 88 Q80 108 88 122" fill="none" stroke="#D5ECF7" stroke-width="7" stroke-linecap="round"/>
    `,
    '脑': `
      <circle cx="120" cy="120" r="84" fill="#FDECEB"/>
      <path d="M116 66 C82 54 52 80 56 112 C42 126 52 158 76 160 C84 180 112 182 118 164 Z" fill="#F28B82"/>
      <path d="M124 66 C158 54 188 80 184 112 C198 126 188 158 164 160 C156 180 128 182 122 164 Z" fill="#E5483A"/>
      <path d="M74 100 Q92 92 98 112 M70 132 Q90 126 98 144 M166 100 Q148 92 142 112 M170 132 Q150 126 142 144" fill="none" stroke="#FFF8F0" stroke-width="6" stroke-linecap="round"/>
      <line x1="120" y1="68" x2="120" y2="170" stroke="#C23228" stroke-width="5"/>
      <polygon points="120,24 126,40 142,46 126,52 120,66 114,52 98,46 114,40" fill="#F2A93B"/>
    `,
    '老': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <circle cx="106" cy="96" r="46" fill="#F7C797"/>
      <path d="M62 88 C66 44 146 44 150 88 C134 72 118 68 106 72 C94 68 78 72 62 88 Z" fill="#E3E8EE"/>
      <path d="M66 116 C68 162 94 184 106 188 C118 184 144 162 146 116 C132 132 118 134 106 134 C94 134 80 132 66 116 Z" fill="#FFF8F0" stroke="#DDD2C2" stroke-width="4"/>
      <circle cx="90" cy="98" r="11" fill="none" stroke="#3B82C4" stroke-width="4"/>
      <circle cx="122" cy="98" r="11" fill="none" stroke="#3B82C4" stroke-width="4"/>
      <line x1="101" y1="98" x2="111" y2="98" stroke="#3B82C4" stroke-width="4"/>
      <path d="M168 198 L168 92 Q168 70 186 70 Q198 70 198 84" fill="none" stroke="#9E5A35" stroke-width="11" stroke-linecap="round"/>
    `,
    '累': `
      <circle cx="120" cy="120" r="84" fill="#E8F2FC"/>
      <rect x="44" y="84" width="138" height="72" rx="14" fill="#FFF8F0" stroke="#6E7887" stroke-width="8"/>
      <rect x="182" y="104" width="16" height="32" rx="6" fill="#6E7887"/>
      <rect x="58" y="98" width="26" height="44" rx="6" fill="#E5483A"/>
      <path d="M156 44 C166 58 170 68 156 76 C142 68 146 58 156 44 Z" fill="#4CAEE3"/>
      <path d="M108 120 L158 120" stroke="#DDD2C2" stroke-width="8" stroke-dasharray="10 10" stroke-linecap="round"/>
    `,
    '忙': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <circle cx="120" cy="120" r="56" fill="#FFF8F0" stroke="#E5483A" stroke-width="10"/>
      <line x1="120" y1="120" x2="120" y2="82" stroke="#1E2430" stroke-width="8" stroke-linecap="round"/>
      <line x1="120" y1="120" x2="152" y2="108" stroke="#E5483A" stroke-width="7" stroke-linecap="round"/>
      <circle cx="120" cy="120" r="7" fill="#F2A93B"/>
      <path d="M188 74 A76 76 0 0 1 190 162" fill="none" stroke="#3B82C4" stroke-width="8" stroke-linecap="round"/>
      <polygon points="184,168 198,148 206,166" fill="#3B82C4"/>
      <path d="M52 166 A76 76 0 0 1 50 78" fill="none" stroke="#1E8A72" stroke-width="8" stroke-linecap="round"/>
      <polygon points="56,72 42,92 34,74" fill="#1E8A72"/>
    `,
    '困': `
      <circle cx="120" cy="120" r="84" fill="#E8F2FC"/>
      <circle cx="120" cy="124" r="66" fill="#FFE08A"/>
      <path d="M74 108 L106 108 M76 108 A16 14 0 0 0 104 108 Z" fill="#F2A93B" stroke="#1E2430" stroke-width="5" stroke-linecap="round"/>
      <path d="M134 108 L166 108 M136 108 A16 14 0 0 0 164 108 Z" fill="#F2A93B" stroke="#1E2430" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="120" cy="152" rx="16" ry="20" fill="#E5483A"/>
      <ellipse cx="120" cy="154" rx="9" ry="12" fill="#C23228"/>
      <path d="M174 44 C154 46 144 62 152 78 C160 92 180 94 190 80 C176 82 164 72 166 60 Z" fill="#3B82C4"/>
    `,
    '醒': `
      <circle cx="120" cy="124" r="84" fill="#FEF5E4"/>
      <circle cx="72" cy="64" r="22" fill="#F2A93B"/>
      <circle cx="168" cy="64" r="22" fill="#F2A93B"/>
      <circle cx="120" cy="126" r="60" fill="#E5483A"/>
      <circle cx="120" cy="126" r="46" fill="#FFF8F0"/>
      <line x1="120" y1="126" x2="120" y2="96" stroke="#1E2430" stroke-width="7" stroke-linecap="round"/>
      <line x1="120" y1="126" x2="144" y2="112" stroke="#E5483A" stroke-width="6" stroke-linecap="round"/>
      <line x1="84" y1="176" x2="72" y2="196" stroke="#1E2430" stroke-width="9" stroke-linecap="round"/>
      <line x1="156" y1="176" x2="168" y2="196" stroke="#1E2430" stroke-width="9" stroke-linecap="round"/>
      <path d="M44 54 Q34 68 42 82 M196 54 Q206 68 198 82" fill="none" stroke="#F2A93B" stroke-width="6" stroke-linecap="round"/>
    `,
    '渴': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <path d="M120 34 C146 74 160 98 152 126 C146 148 94 148 88 126 C80 98 94 74 120 34 Z" fill="#4CAEE3"/>
      <path d="M106 102 Q104 118 114 126" fill="none" stroke="#FFF8F0" stroke-width="6" stroke-linecap="round"/>
      <path d="M72 152 L168 152 L156 196 L84 196 Z" fill="#FFF8F0" stroke="#3B82C4" stroke-width="7" stroke-linejoin="round"/>
      <path d="M84 176 Q102 168 120 176 Q138 184 156 176" fill="none" stroke="#4CAEE3" stroke-width="6" stroke-linecap="round"/>
    `,
    '病': `
      <circle cx="120" cy="120" r="84" fill="#FDECEB"/>
      <g transform="rotate(-38 120 120)">
        <rect x="104" y="34" width="32" height="142" rx="16" fill="#FFF8F0" stroke="#3B82C4" stroke-width="7"/>
        <circle cx="120" cy="176" r="24" fill="#E5483A" stroke="#3B82C4" stroke-width="6"/>
        <rect x="114" y="72" width="12" height="96" rx="6" fill="#E5483A"/>
        <line x1="138" y1="74" x2="150" y2="74" stroke="#6E7887" stroke-width="5" stroke-linecap="round"/>
        <line x1="138" y1="98" x2="150" y2="98" stroke="#6E7887" stroke-width="5" stroke-linecap="round"/>
        <line x1="138" y1="122" x2="150" y2="122" stroke="#6E7887" stroke-width="5" stroke-linecap="round"/>
      </g>
      <rect x="46" y="48" width="44" height="16" rx="5" fill="#E5483A"/>
      <rect x="60" y="34" width="16" height="44" rx="5" fill="#E5483A"/>
    `,
    '想': `
      <circle cx="120" cy="120" r="84" fill="#E8F2FC"/>
      <path d="M52 114 Q48 76 84 74 Q98 44 136 48 Q172 52 176 84 Q202 90 196 120 Q192 142 158 142 L78 142 Q52 142 52 114 Z" fill="#FFF8F0" stroke="#3B82C4" stroke-width="6"/>
      <path d="M120 124 C96 108 86 90 92 78 C98 66 112 68 120 80 C128 68 142 66 148 78 C154 90 144 108 120 124 Z" fill="#E5483A"/>
      <circle cx="88" cy="164" r="12" fill="#FFF8F0" stroke="#3B82C4" stroke-width="5"/>
      <circle cx="66" cy="188" r="8" fill="#FFF8F0" stroke="#3B82C4" stroke-width="4"/>
    `,
    '画': `
      <rect x="40" y="46" width="160" height="136" rx="14" fill="#9E5A35"/>
      <rect x="54" y="60" width="132" height="108" rx="6" fill="#D5ECF7"/>
      <circle cx="152" cy="86" r="14" fill="#F2A93B"/>
      <polygon points="56,166 96,104 130,146 154,116 184,166" fill="#1E8A72"/>
      <polygon points="56,166 96,104 114,166" fill="#2A9D8F"/>
      <g transform="rotate(-32 162 178)">
        <rect x="148" y="136" width="16" height="72" rx="6" fill="#E5483A"/>
        <polygon points="148,136 164,136 156,112" fill="#1E2430"/>
      </g>
    `,

    // =========================================================================
    // GROUP 7: COLORS & PRECIOUS MATERIALS (9)
    // =========================================================================
    '色': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <path d="M120 44 C172 44 202 82 196 128 C190 168 158 192 126 190 C106 188 106 168 120 158 C130 150 126 138 112 138 C82 138 46 156 44 116 C42 74 78 44 120 44 Z" fill="#C48B5C" stroke="#9E5A35" stroke-width="6"/>
      <circle cx="88" cy="86" r="15" fill="#E5483A"/>
      <circle cx="128" cy="74" r="15" fill="#F2A93B"/>
      <circle cx="164" cy="96" r="15" fill="#1E8A72"/>
      <circle cx="164" cy="136" r="15" fill="#3B82C4"/>
      <circle cx="76" cy="122" r="12" fill="#FFF8F0"/>
    `,
    '红': `
      <circle cx="120" cy="120" r="84" fill="#FDECEB"/>
      <path d="M120 40 C160 66 192 98 184 144 C176 184 146 198 120 198 C94 198 64 184 56 144 C48 98 80 66 120 40 Z" fill="#E5483A"/>
      <circle cx="62" cy="70" r="14" fill="#E5483A"/>
      <circle cx="182" cy="64" r="10" fill="#F28B82"/>
      <circle cx="188" cy="168" r="12" fill="#E5483A"/>
      <path d="M90 122 Q86 150 104 166" fill="none" stroke="#FDECEB" stroke-width="10" stroke-linecap="round" opacity="0.8"/>
    `,
    '黄': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <circle cx="120" cy="120" r="68" fill="#F2A93B"/>
      <circle cx="120" cy="120" r="46" fill="#FFE08A"/>
      <polygon points="120,32 132,62 162,50 150,80 182,92 152,106 164,136 134,124 120,154 106,124 76,136 88,106 58,92 90,80 78,50 108,62" fill="#F2A93B" opacity="0.5"/>
      <circle cx="120" cy="120" r="24" fill="#E59819"/>
      <circle cx="112" cy="112" r="7" fill="#FFF8F0" opacity="0.7"/>
    `,
    '蓝': `
      <circle cx="120" cy="120" r="84" fill="#D5ECF7"/>
      <path d="M120 38 C162 82 184 114 176 154 C168 188 144 198 120 198 C96 198 72 188 64 154 C56 114 78 82 120 38 Z" fill="#3B82C4"/>
      <path d="M120 68 C148 102 162 124 156 152 C152 174 136 182 120 182 C104 182 88 174 84 152 C78 124 92 102 120 68 Z" fill="#4CAEE3"/>
      <path d="M96 134 Q94 154 108 164" fill="none" stroke="#FFF8F0" stroke-width="8" stroke-linecap="round"/>
      <circle cx="176" cy="70" r="10" fill="#4CAEE3"/>
      <circle cx="62" cy="82" r="8" fill="#3B82C4"/>
    `,
    '绿': `
      <circle cx="120" cy="120" r="84" fill="#E6F5F1"/>
      <path d="M120 186 C64 174 44 120 68 74 C98 84 118 126 120 186 Z" fill="#1E8A72"/>
      <path d="M120 186 C176 174 196 120 172 74 C142 84 122 126 120 186 Z" fill="#2A9D8F"/>
      <path d="M120 188 C92 146 92 84 120 42 C148 84 148 146 120 188 Z" fill="#77C68E"/>
      <line x1="120" y1="68" x2="120" y2="188" stroke="#146352" stroke-width="6" stroke-linecap="round"/>
    `,
    '黑': `
      <circle cx="120" cy="120" r="84" fill="#E3E8EE"/>
      <ellipse cx="120" cy="130" rx="76" ry="52" fill="#1E2430"/>
      <ellipse cx="120" cy="122" rx="60" ry="38" fill="#323C4E"/>
      <ellipse cx="120" cy="126" rx="44" ry="26" fill="#1E2430"/>
      <path d="M92 120 Q114 108 140 116" fill="none" stroke="#6E7887" stroke-width="6" stroke-linecap="round"/>
      <circle cx="64" cy="64" r="14" fill="#1E2430"/>
      <circle cx="174" cy="58" r="10" fill="#1E2430"/>
      <circle cx="186" cy="80" r="6" fill="#1E2430"/>
    `,
    '银': `
      <ellipse cx="120" cy="192" rx="82" ry="14" fill="#E3E8EE"/>
      <path d="M38 110 Q120 144 202 110 L182 172 Q120 194 58 172 Z" fill="#9AA5B4"/>
      <path d="M54 114 Q120 142 186 114 L172 162 Q120 180 68 162 Z" fill="#E3E8EE"/>
      <ellipse cx="120" cy="106" rx="42" ry="26" fill="#FFF8F0" stroke="#9AA5B4" stroke-width="6"/>
      <polygon points="172,48 178,64 194,70 178,76 172,92 166,76 150,70 166,64" fill="#4CAEE3"/>
      <polygon points="64,58 68,68 78,72 68,76 64,86 60,76 50,72 60,68" fill="#9AA5B4"/>
    `,
    '玉': `
      <circle cx="120" cy="120" r="84" fill="#E6F5F1"/>
      <line x1="120" y1="22" x2="120" y2="54" stroke="#E5483A" stroke-width="8" stroke-linecap="round"/>
      <circle cx="120" cy="116" r="62" fill="#1E8A72"/>
      <circle cx="120" cy="116" r="48" fill="#2A9D8F"/>
      <circle cx="120" cy="116" r="24" fill="#E6F5F1"/>
      <path d="M84 84 A48 48 0 0 1 138 72" fill="none" stroke="#77C68E" stroke-width="10" stroke-linecap="round"/>
      <circle cx="120" cy="182" r="9" fill="#E5483A"/>
      <line x1="120" y1="190" x2="120" y2="218" stroke="#E5483A" stroke-width="8" stroke-linecap="round"/>
      <line x1="110" y1="192" x2="106" y2="216" stroke="#F2A93B" stroke-width="5" stroke-linecap="round"/>
      <line x1="130" y1="192" x2="134" y2="216" stroke="#F2A93B" stroke-width="5" stroke-linecap="round"/>
    `,
    '铁': `
      <ellipse cx="120" cy="196" rx="86" ry="13" fill="#E3E8EE"/>
      <path d="M36 96 L168 96 L204 114 L168 134 L152 134 L164 176 L180 188 L64 188 L80 176 L92 134 L62 134 Q40 128 36 96 Z" fill="#6E7887"/>
      <rect x="64" y="96" width="104" height="16" rx="4" fill="#9AA5B4"/>
      <rect x="74" y="176" width="96" height="14" rx="5" fill="#1E2430"/>
      <path d="M108 58 L146 38 L158 60 L120 80 Z" fill="#1E2430"/>
      <line x1="138" y1="68" x2="174" y2="92" stroke="#9E5A35" stroke-width="10" stroke-linecap="round"/>
      <circle cx="96" cy="76" r="6" fill="#F2A93B"/>
      <circle cx="80" cy="64" r="4.5" fill="#E5483A"/>
    `,

    // =========================================================================
    // GROUP 8: CULTURE, WEAPONS, MUSIC & BADGES (15)
    // =========================================================================
    '剑': `
      <circle cx="120" cy="120" r="84" fill="#E8F2FC"/>
      <g transform="rotate(45 120 120)">
        <polygon points="120,24 136,56 132,150 108,150 104,56" fill="#E3E8EE" stroke="#6E7887" stroke-width="4" stroke-linejoin="round"/>
        <line x1="120" y1="36" x2="120" y2="148" stroke="#9AA5B4" stroke-width="5"/>
        <rect x="86" y="146" width="68" height="16" rx="8" fill="#F2A93B"/>
        <rect x="111" y="162" width="18" height="36" rx="6" fill="#1E8A72"/>
        <circle cx="120" cy="204" r="11" fill="#E5483A"/>
      </g>
    `,
    '箭': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <circle cx="136" cy="126" r="62" fill="#E5483A"/>
      <circle cx="136" cy="126" r="44" fill="#FFF8F0"/>
      <circle cx="136" cy="126" r="26" fill="#E5483A"/>
      <circle cx="136" cy="126" r="10" fill="#F2A93B"/>
      <line x1="42" y1="54" x2="132" y2="122" stroke="#7A4322" stroke-width="9" stroke-linecap="round"/>
      <polygon points="138,126 116,120 128,104" fill="#1E2430"/>
      <polygon points="44,56 28,46 44,36 58,48" fill="#1E8A72"/>
      <polygon points="44,56 36,72 52,70 58,56" fill="#1E8A72"/>
    `,
    '旗': `
      <ellipse cx="114" cy="204" rx="68" ry="11" fill="#EFE4D2"/>
      <line x1="68" y1="36" x2="68" y2="202" stroke="#7A4322" stroke-width="12" stroke-linecap="round"/>
      <circle cx="68" cy="34" r="12" fill="#F2A93B"/>
      <path d="M74 52 Q114 38 144 54 Q174 68 198 52 L198 130 Q174 146 144 132 Q114 116 74 130 Z" fill="#E5483A"/>
      <polygon points="122,70 128,86 144,86 131,96 136,112 122,102 108,112 113,96 100,86 116,86" fill="#F2A93B"/>
    `,
    '鼓': `
      <ellipse cx="120" cy="198" rx="76" ry="12" fill="#EFE4D2"/>
      <line x1="76" y1="42" x2="112" y2="96" stroke="#9E5A35" stroke-width="9" stroke-linecap="round"/>
      <circle cx="114" cy="98" r="10" fill="#F2A93B"/>
      <line x1="164" y1="42" x2="128" y2="96" stroke="#9E5A35" stroke-width="9" stroke-linecap="round"/>
      <circle cx="126" cy="98" r="10" fill="#F2A93B"/>
      <path d="M52 102 L188 102 C202 134 202 162 188 186 L52 186 C38 162 38 134 52 102 Z" fill="#E5483A"/>
      <ellipse cx="120" cy="102" rx="68" ry="20" fill="#FFF8F0" stroke="#F2A93B" stroke-width="7"/>
      <circle cx="72" cy="130" r="6" fill="#F2A93B"/>
      <circle cx="104" cy="136" r="6" fill="#F2A93B"/>
      <circle cx="136" cy="136" r="6" fill="#F2A93B"/>
      <circle cx="168" cy="130" r="6" fill="#F2A93B"/>
      <path d="M52 162 Q120 176 188 162" fill="none" stroke="#F2A93B" stroke-width="7"/>
    `,
    '礼': `
      <ellipse cx="120" cy="200" rx="76" ry="12" fill="#EFE4D2"/>
      <rect x="54" y="96" width="132" height="96" rx="14" fill="#E5483A"/>
      <rect x="44" y="76" width="152" height="32" rx="10" fill="#C23228"/>
      <rect x="108" y="76" width="24" height="116" fill="#F2A93B"/>
      <rect x="54" y="132" width="132" height="22" fill="#F2A93B"/>
      <path d="M120 76 C94 40 62 48 76 74 C86 84 112 78 120 76 Z" fill="#F2A93B"/>
      <path d="M120 76 C146 40 178 48 164 74 C154 84 128 78 120 76 Z" fill="#F2A93B"/>
      <circle cx="120" cy="76" r="10" fill="#FFE08A"/>
    `,
    '福': `
      <circle cx="120" cy="120" r="86" fill="#FEF5E4"/>
      <rect x="64" y="64" width="112" height="112" rx="14" transform="rotate(45 120 120)" fill="#E5483A" stroke="#F2A93B" stroke-width="8"/>
      <rect x="82" y="82" width="76" height="76" rx="8" transform="rotate(45 120 120)" fill="none" stroke="#FFE08A" stroke-width="4"/>
      <circle cx="120" cy="120" r="24" fill="#F2A93B"/>
      <circle cx="120" cy="96" r="12" fill="#F2A93B"/>
      <circle cx="120" cy="144" r="12" fill="#F2A93B"/>
      <circle cx="96" cy="120" r="12" fill="#F2A93B"/>
      <circle cx="144" cy="120" r="12" fill="#F2A93B"/>
      <circle cx="120" cy="120" r="10" fill="#E5483A"/>
    `,
    '喜': `
      <circle cx="120" cy="120" r="86" fill="#FDECEB"/>
      <ellipse cx="84" cy="116" rx="34" ry="42" fill="#E5483A"/>
      <ellipse cx="156" cy="116" rx="34" ry="42" fill="#E5483A"/>
      <rect x="68" y="66" width="32" height="12" rx="5" fill="#F2A93B"/>
      <rect x="140" y="66" width="32" height="12" rx="5" fill="#F2A93B"/>
      <rect x="68" y="154" width="32" height="12" rx="5" fill="#F2A93B"/>
      <rect x="140" y="154" width="32" height="12" rx="5" fill="#F2A93B"/>
      <line x1="84" y1="166" x2="84" y2="196" stroke="#F2A93B" stroke-width="7" stroke-linecap="round"/>
      <line x1="156" y1="166" x2="156" y2="196" stroke="#F2A93B" stroke-width="7" stroke-linecap="round"/>
      <polygon points="120,38 125,52 140,52 128,60 132,74 120,66 108,74 112,60 100,52 115,52" fill="#F2A93B"/>
    `,
    '乐': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <path d="M56 184 Q120 156 184 184" fill="none" stroke="#1E8A72" stroke-width="10" stroke-linecap="round"/>
      <path d="M84 148 L84 68 L164 52 L164 134" fill="none" stroke="#E5483A" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="70" cy="150" rx="20" ry="15" transform="rotate(-16 70 150)" fill="#F2A93B"/>
      <ellipse cx="150" cy="136" rx="20" ry="15" transform="rotate(-16 150 136)" fill="#F2A93B"/>
      <polygon points="62,48 67,60 80,60 70,68 74,80 62,72 50,80 54,68 44,60 57,60" fill="#F2A93B"/>
      <polygon points="184,78 188,88 198,88 190,94 193,104 184,98 175,104 178,94 170,88 180,88" fill="#1E8A72"/>
    `,
    '琴': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <g transform="rotate(36 120 120)">
        <rect x="112" y="28" width="16" height="84" rx="6" fill="#7A4322"/>
        <ellipse cx="120" cy="148" rx="44" ry="54" fill="#C48B5C" stroke="#9E5A35" stroke-width="6"/>
        <circle cx="120" cy="138" r="16" fill="#7A4322"/>
        <rect x="102" y="170" width="36" height="10" rx="4" fill="#1E2430"/>
        <line x1="114" y1="40" x2="114" y2="174" stroke="#FFF8F0" stroke-width="2.5"/>
        <line x1="120" y1="40" x2="120" y2="174" stroke="#FFF8F0" stroke-width="2.5"/>
        <line x1="126" y1="40" x2="126" y2="174" stroke="#FFF8F0" stroke-width="2.5"/>
        <circle cx="104" cy="42" r="5" fill="#F2A93B"/>
        <circle cx="136" cy="42" r="5" fill="#F2A93B"/>
      </g>
    `,
    '笛': `
      <circle cx="120" cy="120" r="84" fill="#E6F5F1"/>
      <g transform="rotate(-32 120 120)">
        <rect x="28" y="106" width="184" height="28" rx="14" fill="#1E8A72"/>
        <rect x="74" y="106" width="10" height="28" fill="#F2A93B"/>
        <rect x="156" y="106" width="10" height="28" fill="#F2A93B"/>
        <circle cx="56" cy="120" r="6" fill="#1E2430"/>
        <circle cx="102" cy="120" r="5.5" fill="#1E2430"/>
        <circle cx="120" cy="120" r="5.5" fill="#1E2430"/>
        <circle cx="138" cy="120" r="5.5" fill="#1E2430"/>
        <circle cx="182" cy="120" r="5.5" fill="#1E2430"/>
      </g>
      <path d="M58 158 L58 198 M50 166 L46 196 M66 166 L70 196" stroke="#E5483A" stroke-width="6" stroke-linecap="round"/>
      <circle cx="58" cy="158" r="8" fill="#F2A93B"/>
    `,
    '棋': `
      <rect x="42" y="42" width="156" height="156" rx="18" fill="#F2A93B"/>
      <rect x="54" y="54" width="132" height="132" rx="8" fill="#FFE08A"/>
      <g stroke="#9E5A35" stroke-width="4">
        <line x1="80" y1="56" x2="80" y2="184"/>
        <line x1="120" y1="56" x2="120" y2="184"/>
        <line x1="160" y1="56" x2="160" y2="184"/>
        <line x1="56" y1="80" x2="184" y2="80"/>
        <line x1="56" y1="120" x2="184" y2="120"/>
        <line x1="56" y1="160" x2="184" y2="160"/>
      </g>
      <circle cx="80" cy="80" r="15" fill="#1E2430"/>
      <circle cx="120" cy="120" r="15" fill="#1E2430"/>
      <circle cx="160" cy="160" r="15" fill="#1E2430"/>
      <circle cx="160" cy="80" r="15" fill="#FFF8F0" stroke="#9AA5B4" stroke-width="3"/>
      <circle cx="80" cy="160" r="15" fill="#FFF8F0" stroke="#9AA5B4" stroke-width="3"/>
    `,
    '歌': `
      <circle cx="120" cy="120" r="84" fill="#FDECEB"/>
      <rect x="94" y="48" width="52" height="78" rx="26" fill="#3B82C4"/>
      <line x1="98" y1="74" x2="142" y2="74" stroke="#A6CCE8" stroke-width="5"/>
      <line x1="98" y1="92" x2="142" y2="92" stroke="#A6CCE8" stroke-width="5"/>
      <path d="M76 106 A44 44 0 0 0 164 106" fill="none" stroke="#1E2430" stroke-width="10" stroke-linecap="round"/>
      <line x1="120" y1="150" x2="120" y2="186" stroke="#1E2430" stroke-width="10" stroke-linecap="round"/>
      <line x1="88" y1="186" x2="152" y2="186" stroke="#1E2430" stroke-width="10" stroke-linecap="round"/>
      <circle cx="56" cy="76" r="10" fill="#E5483A"/>
      <path d="M64 76 L64 46 L82 42" fill="none" stroke="#E5483A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="182" cy="88" r="10" fill="#F2A93B"/>
      <path d="M190 88 L190 58 L206 54" fill="none" stroke="#F2A93B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    '舞': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <path d="M44 104 Q74 52 120 74 Q166 96 196 48" fill="none" stroke="#F28B82" stroke-width="11" stroke-linecap="round"/>
      <circle cx="120" cy="58" r="18" fill="#F2A93B"/>
      <path d="M120 78 L92 146 L148 146 Z" fill="#E5483A"/>
      <path d="M120 88 Q84 96 62 72 M120 88 Q158 94 178 68" fill="none" stroke="#E5483A" stroke-width="11" stroke-linecap="round"/>
      <path d="M108 146 L94 196 M132 146 L154 188" fill="none" stroke="#1E8A72" stroke-width="12" stroke-linecap="round"/>
      <path d="M42 152 Q80 186 122 174 Q164 162 198 186" fill="none" stroke="#F2A93B" stroke-width="8" stroke-linecap="round"/>
    `,
    '对': `
      <circle cx="120" cy="120" r="84" fill="#E6F5F1"/>
      <circle cx="120" cy="120" r="68" fill="#1E8A72"/>
      <polyline points="82,122 110,150 162,90" fill="none" stroke="#FFF8F0" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    '错': `
      <circle cx="120" cy="120" r="84" fill="#FDECEB"/>
      <circle cx="120" cy="120" r="68" fill="#E5483A"/>
      <line x1="86" y1="86" x2="154" y2="154" stroke="#FFF8F0" stroke-width="20" stroke-linecap="round"/>
      <line x1="154" y1="86" x2="86" y2="154" stroke="#FFF8F0" stroke-width="20" stroke-linecap="round"/>
    `,

    // =========================================================================
    // GROUP 9: DIRECTIONS, CONTRASTS & SPACE (18)
    // =========================================================================
    '东': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <circle cx="132" cy="108" r="44" fill="#F2A93B"/>
      <rect x="112" y="114" width="16" height="82" rx="6" fill="#9E5A35"/>
      <path d="M120 132 L80 170 M120 132 L160 170" stroke="#9E5A35" stroke-width="10" stroke-linecap="round"/>
      <circle cx="120" cy="106" r="24" fill="#1E8A72" opacity="0.88"/>
      <polygon points="204,120 174,98 174,142" fill="#E5483A"/>
      <line x1="42" y1="120" x2="180" y2="120" stroke="#E5483A" stroke-width="10" stroke-linecap="round" opacity="0.75"/>
    `,
    '西': `
      <circle cx="120" cy="120" r="84" fill="#FDECEB"/>
      <path d="M58 144 A62 62 0 0 1 182 144 Z" fill="#E5483A"/>
      <path d="M76 144 A44 44 0 0 1 164 144 Z" fill="#F2A93B"/>
      <rect x="34" y="142" width="172" height="14" rx="7" fill="#3B82C4"/>
      <polygon points="36,92 68,68 68,116" fill="#3B82C4"/>
      <line x1="62" y1="92" x2="196" y2="92" stroke="#3B82C4" stroke-width="14" stroke-linecap="round"/>
      <line x1="62" y1="170" x2="178" y2="170" stroke="#4CAEE3" stroke-width="9" stroke-linecap="round"/>
    `,
    '南': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <circle cx="120" cy="120" r="64" fill="none" stroke="#F2A93B" stroke-width="8" stroke-dasharray="10 10"/>
      <line x1="120" y1="44" x2="120" y2="164" stroke="#E5483A" stroke-width="18" stroke-linecap="round"/>
      <polygon points="120,202 82,150 158,150" fill="#E5483A"/>
      <circle cx="120" cy="54" r="18" fill="#F2A93B"/>
    `,
    '北': `
      <circle cx="120" cy="120" r="84" fill="#E8F2FC"/>
      <circle cx="120" cy="120" r="64" fill="none" stroke="#4CAEE3" stroke-width="8" stroke-dasharray="10 10"/>
      <line x1="120" y1="196" x2="120" y2="76" stroke="#3B82C4" stroke-width="18" stroke-linecap="round"/>
      <polygon points="120,36 82,88 158,88" fill="#3B82C4"/>
      <polygon points="120,164 126,178 140,178 128,186 132,200 120,192 108,200 112,186 100,178 114,178" fill="#F2A93B"/>
    `,
    '左': `
      <circle cx="120" cy="120" r="84" fill="#E6F5F1"/>
      <polygon points="36,120 104,64 104,176" fill="#1E8A72"/>
      <rect x="96" y="96" width="102" height="48" rx="14" fill="#1E8A72"/>
      <circle cx="164" cy="120" r="12" fill="#F2A93B"/>
    `,
    '右': `
      <circle cx="120" cy="120" r="84" fill="#FDECEB"/>
      <polygon points="204,120 136,64 136,176" fill="#E5483A"/>
      <rect x="42" y="96" width="102" height="48" rx="14" fill="#E5483A"/>
      <circle cx="76" cy="120" r="12" fill="#F2A93B"/>
    `,
    '高': `
      <ellipse cx="120" cy="204" rx="82" ry="11" fill="#EFE4D2"/>
      <rect x="48" y="156" width="44" height="44" rx="8" fill="#9AA5B4"/>
      <rect x="102" y="42" width="60" height="158" rx="10" fill="#E5483A"/>
      <polygon points="102,42 132,18 162,42" fill="#F2A93B"/>
      <rect x="116" y="64" width="32" height="18" rx="4" fill="#FFF8F0"/>
      <rect x="116" y="98" width="32" height="18" rx="4" fill="#FFF8F0"/>
      <rect x="116" y="132" width="32" height="18" rx="4" fill="#FFF8F0"/>
      <line x1="186" y1="196" x2="186" y2="54" stroke="#1E8A72" stroke-width="10" stroke-linecap="round"/>
      <polygon points="186,34 170,62 202,62" fill="#1E8A72"/>
    `,
    '矮': `
      <ellipse cx="120" cy="202" rx="84" ry="11" fill="#EFE4D2"/>
      <rect x="44" y="44" width="54" height="154" rx="10" fill="#9AA5B4" opacity="0.55"/>
      <rect x="112" y="142" width="60" height="56" rx="12" fill="#F2A93B"/>
      <circle cx="142" cy="116" r="22" fill="#E5483A"/>
      <line x1="186" y1="74" x2="186" y2="146" stroke="#3B82C4" stroke-width="10" stroke-linecap="round"/>
      <polygon points="186,166 170,138 202,138" fill="#3B82C4"/>
      <line x1="108" y1="90" x2="176" y2="90" stroke="#3B82C4" stroke-width="6" stroke-dasharray="8 8" stroke-linecap="round"/>
    `,
    '长': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <path d="M32 76 C76 44 108 106 154 76 C182 58 204 72 206 88" fill="none" stroke="#E5483A" stroke-width="18" stroke-linecap="round"/>
      <path d="M32 132 L208 132" stroke="#1E8A72" stroke-width="20" stroke-linecap="round"/>
      <polygon points="24,132 52,112 52,152" fill="#1E8A72"/>
      <polygon points="216,132 188,112 188,152" fill="#1E8A72"/>
      <path d="M44 176 L196 176" stroke="#F2A93B" stroke-width="12" stroke-dasharray="16 12" stroke-linecap="round"/>
    `,
    '短': `
      <circle cx="120" cy="120" r="84" fill="#E8F2FC"/>
      <line x1="40" y1="84" x2="200" y2="84" stroke="#9AA5B4" stroke-width="12" stroke-dasharray="10 10" stroke-linecap="round"/>
      <rect x="86" y="114" width="68" height="30" rx="14" fill="#E5483A"/>
      <polygon points="78,129 52,112 52,146" fill="#3B82C4"/>
      <polygon points="162,129 188,112 188,146" fill="#3B82C4"/>
      <line x1="86" y1="100" x2="86" y2="158" stroke="#1E2430" stroke-width="6" stroke-linecap="round"/>
      <line x1="154" y1="100" x2="154" y2="158" stroke="#1E2430" stroke-width="6" stroke-linecap="round"/>
    `,
    '快': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <line x1="28" y1="92" x2="72" y2="92" stroke="#4CAEE3" stroke-width="9" stroke-linecap="round"/>
      <line x1="20" y1="120" x2="64" y2="120" stroke="#F2A93B" stroke-width="10" stroke-linecap="round"/>
      <line x1="32" y1="148" x2="72" y2="148" stroke="#4CAEE3" stroke-width="9" stroke-linecap="round"/>
      <path d="M84 96 L154 96 C178 96 196 110 206 120 C196 130 178 144 154 144 L84 144 Z" fill="#E5483A"/>
      <polygon points="104,96 82,66 128,96" fill="#3B82C4"/>
      <polygon points="104,144 82,174 128,144" fill="#3B82C4"/>
      <circle cx="144" cy="120" r="14" fill="#FFF8F0"/>
      <circle cx="144" cy="120" r="7" fill="#3B82C4"/>
      <polygon points="84,106 58,120 84,134" fill="#F2A93B"/>
    `,
    '慢': `
      <circle cx="120" cy="120" r="84" fill="#E6F5F1"/>
      <path d="M52 170 L182 170 C198 170 204 156 196 144 C188 134 176 138 170 148 L72 148 C56 148 48 160 52 170 Z" fill="#F2A93B"/>
      <line x1="184" y1="142" x2="194" y2="118" stroke="#C97C10" stroke-width="6" stroke-linecap="round"/>
      <line x1="172" y1="142" x2="174" y2="116" stroke="#C97C10" stroke-width="6" stroke-linecap="round"/>
      <circle cx="194" cy="116" r="6" fill="#1E2430"/>
      <circle cx="174" cy="114" r="6" fill="#1E2430"/>
      <circle cx="106" cy="118" r="46" fill="#E5483A"/>
      <path d="M106 118 C106 106 122 106 122 118 C122 136 90 138 90 118 C90 92 134 90 136 118" fill="none" stroke="#FFE08A" stroke-width="8" stroke-linecap="round"/>
    `,
    '热': `
      <circle cx="120" cy="120" r="84" fill="#FDECEB"/>
      <rect x="98" y="36" width="44" height="128" rx="22" fill="#FFF8F0" stroke="#E5483A" stroke-width="8"/>
      <circle cx="120" cy="166" r="34" fill="#E5483A"/>
      <rect x="110" y="58" width="20" height="106" rx="10" fill="#E5483A"/>
      <circle cx="120" cy="166" r="14" fill="#F2A93B"/>
      <path d="M56 76 Q46 94 58 112 Q68 130 56 146" fill="none" stroke="#F2A93B" stroke-width="8" stroke-linecap="round"/>
      <path d="M184 76 Q174 94 186 112 Q196 130 184 146" fill="none" stroke="#F2A93B" stroke-width="8" stroke-linecap="round"/>
    `,
    '冷': `
      <circle cx="120" cy="120" r="84" fill="#D5ECF7"/>
      <rect x="98" y="36" width="44" height="128" rx="22" fill="#FFF8F0" stroke="#3B82C4" stroke-width="8"/>
      <circle cx="120" cy="166" r="34" fill="#3B82C4"/>
      <rect x="110" y="114" width="20" height="50" rx="10" fill="#4CAEE3"/>
      <circle cx="120" cy="166" r="14" fill="#D5ECF7"/>
      <g stroke="#3B82C4" stroke-width="6" stroke-linecap="round">
        <line x1="58" y1="74" x2="58" y2="110"/><line x1="42" y1="92" x2="74" y2="92"/>
        <line x1="182" y1="88" x2="182" y2="124"/><line x1="166" y1="106" x2="198" y2="106"/>
      </g>
    `,
    '远': `
      <circle cx="120" cy="120" r="84" fill="#E8F2FC"/>
      <circle cx="152" cy="64" r="16" fill="#F2A93B"/>
      <polygon points="44,116 86,62 120,104 156,66 196,116" fill="#1E8A72"/>
      <path d="M40 188 L198 188 L198 116 L40 116 Z" fill="#77C68E" opacity="0.45"/>
      <path d="M74 200 Q126 164 106 142 Q92 126 122 114 L132 114 Q112 126 134 142 Q166 166 148 200 Z" fill="#C48B5C"/>
      <path d="M124 114 Q114 134 126 154 Q134 174 112 198" fill="none" stroke="#FFF8F0" stroke-width="4" stroke-dasharray="8 8" stroke-linecap="round"/>
    `,
    '近': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <circle cx="84" cy="120" r="30" fill="#E5483A"/>
      <circle cx="156" cy="120" r="30" fill="#1E8A72"/>
      <polygon points="108,72 132,72 120,92" fill="#F2A93B"/>
      <polygon points="108,168 132,168 120,148" fill="#F2A93B"/>
      <line x1="42" y1="120" x2="66" y2="120" stroke="#E5483A" stroke-width="10" stroke-linecap="round"/>
      <line x1="174" y1="120" x2="198" y2="120" stroke="#1E8A72" stroke-width="10" stroke-linecap="round"/>
      <circle cx="120" cy="120" r="10" fill="#F2A93B"/>
    `,
    '多': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <circle cx="82" cy="76" r="22" fill="#E5483A"/>
      <circle cx="136" cy="68" r="22" fill="#F2A93B"/>
      <circle cx="174" cy="108" r="22" fill="#1E8A72"/>
      <circle cx="120" cy="116" r="24" fill="#3B82C4"/>
      <circle cx="68" cy="126" r="22" fill="#2A9D8F"/>
      <circle cx="96" cy="168" r="22" fill="#F2A93B"/>
      <circle cx="152" cy="162" r="22" fill="#E5483A"/>
      <circle cx="120" cy="116" r="8" fill="#FFF8F0"/>
    `,
    '少': `
      <circle cx="120" cy="120" r="84" fill="#E8F2FC"/>
      <circle cx="120" cy="120" r="60" fill="none" stroke="#A6CCE8" stroke-width="6" stroke-dasharray="12 12"/>
      <circle cx="120" cy="120" r="20" fill="#E5483A"/>
      <circle cx="114" cy="114" r="5" fill="#FDECEB"/>
    `,

    // =========================================================================
    // GROUP 10: FAMILY, HEALTH, SCHOOL, TREASURE, ACTIONS & CLOTHING (28)
    // =========================================================================
    '药': `
      <circle cx="120" cy="120" r="84" fill="#E6F5F1"/>
      <g transform="rotate(-38 114 126)">
        <rect x="64" y="92" width="104" height="62" rx="31" fill="#FFF8F0" stroke="#1E2430" stroke-width="6"/>
        <path d="M116 92 L137 92 A31 31 0 0 1 137 154 L116 154 Z" fill="#E5483A" stroke="#1E2430" stroke-width="6"/>
        <line x1="116" y1="92" x2="116" y2="154" stroke="#1E2430" stroke-width="6"/>
      </g>
      <path d="M148 78 C154 44 192 40 198 66 C182 88 158 88 148 78 Z" fill="#1E8A72"/>
      <line x1="154" y1="74" x2="188" y2="56" stroke="#77C68E" stroke-width="4" stroke-linecap="round"/>
    `,
    '医': `
      <ellipse cx="120" cy="198" rx="82" ry="12" fill="#EFE4D2"/>
      <path d="M90 70 L90 52 Q90 42 102 42 L138 42 Q150 42 150 52 L150 70" fill="none" stroke="#E5483A" stroke-width="12" stroke-linecap="round"/>
      <rect x="44" y="68" width="152" height="122" rx="22" fill="#FFF8F0" stroke="#E5483A" stroke-width="8"/>
      <rect x="106" y="92" width="28" height="74" rx="7" fill="#E5483A"/>
      <rect x="83" y="115" width="74" height="28" rx="7" fill="#E5483A"/>
    `,
    '师': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <polygon points="120,44 38,82 120,120 202,82" fill="#1E2430"/>
      <path d="M68 96 L68 134 Q120 156 172 134 L172 96" fill="#3B82C4"/>
      <line x1="186" y1="88" x2="186" y2="146" stroke="#F2A93B" stroke-width="7" stroke-linecap="round"/>
      <circle cx="186" cy="150" r="10" fill="#E5483A"/>
      <rect x="64" y="160" width="112" height="28" rx="8" fill="#1E8A72"/>
      <line x1="120" y1="160" x2="120" y2="188" stroke="#FFF8F0" stroke-width="6"/>
    `,
    '校': `
      <ellipse cx="120" cy="200" rx="86" ry="12" fill="#EFE4D2"/>
      <line x1="120" y1="22" x2="120" y2="56" stroke="#7A4322" stroke-width="7" stroke-linecap="round"/>
      <polygon points="122,26 156,36 122,48" fill="#E5483A"/>
      <polygon points="44,104 120,52 196,104" fill="#E5483A"/>
      <rect x="52" y="102" width="136" height="92" rx="8" fill="#FFF8F0" stroke="#9E5A35" stroke-width="6"/>
      <circle cx="120" cy="84" r="14" fill="#F2A93B" stroke="#FFF8F0" stroke-width="4"/>
      <rect x="102" y="140" width="36" height="54" rx="6" fill="#9E5A35"/>
      <rect x="66" y="122" width="24" height="28" rx="4" fill="#4CAEE3"/>
      <rect x="150" y="122" width="24" height="28" rx="4" fill="#4CAEE3"/>
    `,
    '友': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <circle cx="84" cy="82" r="28" fill="#F2A93B"/>
      <circle cx="156" cy="82" r="28" fill="#F28B82"/>
      <path d="M44 176 C44 132 124 132 124 176 Z" fill="#1E8A72"/>
      <path d="M116 176 C116 132 196 132 196 176 Z" fill="#3B82C4"/>
      <path d="M120 128 C108 118 102 108 108 100 C112 94 118 98 120 104 C122 98 128 94 132 100 C138 108 132 118 120 128 Z" fill="#E5483A"/>
    `,
    '父': `
      <circle cx="120" cy="120" r="84" fill="#E8F2FC"/>
      <path d="M58 194 C60 150 180 150 182 194 Z" fill="#3B82C4"/>
      <polygon points="108,154 132,154 126,194 114,194" fill="#E5483A"/>
      <circle cx="120" cy="104" r="48" fill="#F7C797"/>
      <path d="M72 98 C72 48 168 48 168 98 C154 76 136 70 120 74 C104 70 86 76 72 98 Z" fill="#1E2430"/>
      <circle cx="102" cy="102" r="6" fill="#1E2430"/>
      <circle cx="138" cy="102" r="6" fill="#1E2430"/>
      <path d="M96 124 Q108 114 120 124 Q132 114 144 124" fill="none" stroke="#1E2430" stroke-width="8" stroke-linecap="round"/>
    `,
    '母': `
      <circle cx="120" cy="120" r="84" fill="#FDECEB"/>
      <circle cx="120" cy="48" r="22" fill="#1E2430"/>
      <line x1="94" y1="48" x2="152" y2="38" stroke="#F2A93B" stroke-width="7" stroke-linecap="round"/>
      <circle cx="154" cy="38" r="7" fill="#E5483A"/>
      <path d="M58 194 C60 152 180 152 182 194 Z" fill="#1E8A72"/>
      <circle cx="120" cy="108" r="46" fill="#F7C797"/>
      <path d="M74 102 C76 54 164 54 166 102 C148 80 132 76 120 82 C108 76 92 80 74 102 Z" fill="#1E2430"/>
      <circle cx="102" cy="108" r="5.5" fill="#1E2430"/>
      <circle cx="138" cy="108" r="5.5" fill="#1E2430"/>
      <path d="M106 130 Q120 142 134 130" fill="none" stroke="#E5483A" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="104" cy="160" r="5" fill="#FFF8F0"/><circle cx="120" cy="164" r="5" fill="#FFF8F0"/><circle cx="136" cy="160" r="5" fill="#FFF8F0"/>
    `,
    '爸': `
      <circle cx="120" cy="120" r="84" fill="#E6F5F1"/>
      <path d="M58 194 C62 152 178 152 182 194 Z" fill="#1E8A72"/>
      <polygon points="104,156 120,174 136,156" fill="#FFF8F0"/>
      <circle cx="120" cy="104" r="48" fill="#F7C797"/>
      <path d="M72 96 C74 48 166 48 168 96 C152 72 88 72 72 96 Z" fill="#7A4322"/>
      <circle cx="100" cy="104" r="14" fill="#FFF8F0" stroke="#1E2430" stroke-width="5"/>
      <circle cx="140" cy="104" r="14" fill="#FFF8F0" stroke="#1E2430" stroke-width="5"/>
      <line x1="114" y1="104" x2="126" y2="104" stroke="#1E2430" stroke-width="5"/>
      <circle cx="100" cy="104" r="4.5" fill="#1E2430"/>
      <circle cx="140" cy="104" r="4.5" fill="#1E2430"/>
      <path d="M102 128 Q120 144 138 128" fill="none" stroke="#7A4322" stroke-width="6" stroke-linecap="round"/>
    `,
    '妈': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <ellipse cx="120" cy="112" rx="60" ry="56" fill="#7A4322"/>
      <path d="M58 194 C62 152 178 152 182 194 Z" fill="#E5483A"/>
      <circle cx="120" cy="110" r="45" fill="#F7C797"/>
      <path d="M76 98 Q104 72 120 84 Q136 72 164 98 C160 60 80 60 76 98 Z" fill="#7A4322"/>
      <circle cx="102" cy="110" r="5.5" fill="#1E2430"/>
      <circle cx="138" cy="110" r="5.5" fill="#1E2430"/>
      <circle cx="88" cy="124" r="8" fill="#F28B82" opacity="0.6"/>
      <circle cx="152" cy="124" r="8" fill="#F28B82" opacity="0.6"/>
      <path d="M104 130 Q120 144 136 130" fill="none" stroke="#E5483A" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="158" cy="76" r="12" fill="#F2A93B"/>
    `,
    '哥': `
      <circle cx="120" cy="120" r="84" fill="#E8F2FC"/>
      <path d="M60 194 C64 152 176 152 180 194 Z" fill="#3B82C4"/>
      <circle cx="120" cy="110" r="46" fill="#F7C797"/>
      <path d="M72 92 C74 48 166 48 168 92 Z" fill="#E5483A"/>
      <rect x="64" y="84" width="128" height="16" rx="8" fill="#C23228"/>
      <circle cx="102" cy="114" r="6" fill="#1E2430"/>
      <circle cx="138" cy="114" r="6" fill="#1E2430"/>
      <path d="M102 134 Q120 150 138 134" fill="none" stroke="#1E2430" stroke-width="6" stroke-linecap="round"/>
    `,
    '姐': `
      <circle cx="120" cy="120" r="84" fill="#FDECEB"/>
      <path d="M148 64 C188 70 196 122 174 156 C164 132 162 98 144 82 Z" fill="#1E2430"/>
      <path d="M62 194 C66 154 174 154 178 194 Z" fill="#F2A93B"/>
      <circle cx="120" cy="110" r="45" fill="#F7C797"/>
      <path d="M75 102 C78 54 162 54 165 102 C146 80 94 80 75 102 Z" fill="#1E2430"/>
      <circle cx="154" cy="68" r="12" fill="#E5483A"/>
      <circle cx="102" cy="112" r="5.5" fill="#1E2430"/>
      <circle cx="138" cy="112" r="5.5" fill="#1E2430"/>
      <path d="M104 132 Q120 144 136 132" fill="none" stroke="#E5483A" stroke-width="5.5" stroke-linecap="round"/>
    `,
    '弟': `
      <circle cx="120" cy="124" r="82" fill="#FEF5E4"/>
      <path d="M74 196 C78 164 162 164 166 196 Z" fill="#2A9D8F"/>
      <circle cx="120" cy="126" r="40" fill="#F7C797"/>
      <path d="M80 118 C82 78 158 78 160 118 Z" fill="#F2A93B"/>
      <rect x="76" y="108" width="88" height="14" rx="7" fill="#E5483A"/>
      <circle cx="120" cy="80" r="9" fill="#E5483A"/>
      <circle cx="104" cy="130" r="5.5" fill="#1E2430"/>
      <circle cx="136" cy="130" r="5.5" fill="#1E2430"/>
      <path d="M108 148 Q120 158 132 148" fill="none" stroke="#1E2430" stroke-width="5" stroke-linecap="round"/>
    `,
    '妹': `
      <circle cx="120" cy="124" r="82" fill="#FDECEB"/>
      <circle cx="68" cy="112" r="22" fill="#1E2430"/>
      <circle cx="172" cy="112" r="22" fill="#1E2430"/>
      <circle cx="82" cy="96" r="8" fill="#E5483A"/>
      <circle cx="158" cy="96" r="8" fill="#E5483A"/>
      <path d="M74 196 C78 164 162 164 166 196 Z" fill="#F28B82"/>
      <circle cx="120" cy="126" r="40" fill="#F7C797"/>
      <path d="M80 118 C82 78 158 78 160 118 C142 100 98 100 80 118 Z" fill="#1E2430"/>
      <circle cx="104" cy="130" r="5.5" fill="#1E2430"/>
      <circle cx="136" cy="130" r="5.5" fill="#1E2430"/>
      <circle cx="92" cy="140" r="7" fill="#F28B82" opacity="0.65"/>
      <circle cx="148" cy="140" r="7" fill="#F28B82" opacity="0.65"/>
      <path d="M108 148 Q120 158 132 148" fill="none" stroke="#E5483A" stroke-width="5" stroke-linecap="round"/>
    `,
    '宝': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <polygon points="74,66 166,66 196,108 120,192 44,108" fill="#E5483A"/>
      <polygon points="74,66 166,66 146,108 94,108" fill="#F28B82"/>
      <polygon points="94,108 146,108 120,192" fill="#C23228"/>
      <polygon points="44,108 94,108 120,192" fill="#E5483A"/>
      <polygon points="120,30 125,44 138,48 125,52 120,66 115,52 102,48 115,44" fill="#F2A93B"/>
      <circle cx="182" cy="64" r="7" fill="#F2A93B"/>
    `,
    '币': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <circle cx="120" cy="120" r="72" fill="#E59819"/>
      <circle cx="120" cy="120" r="60" fill="#F2A93B"/>
      <circle cx="120" cy="120" r="48" fill="none" stroke="#FFE08A" stroke-width="5" stroke-dasharray="10 8"/>
      <rect x="96" y="96" width="48" height="48" rx="6" fill="#FEF5E4" stroke="#C97C10" stroke-width="7"/>
    `,
    '票': `
      <circle cx="120" cy="120" r="84" fill="#E8F2FC"/>
      <path d="M38 76 L202 76 L202 104 A16 16 0 0 0 202 136 L202 164 L38 164 L38 136 A16 16 0 0 0 38 104 Z" fill="#F2A93B" stroke="#C97C10" stroke-width="6" stroke-linejoin="round"/>
      <line x1="152" y1="80" x2="152" y2="160" stroke="#FFF8F0" stroke-width="5" stroke-dasharray="8 8"/>
      <polygon points="96,94 103,112 122,112 107,123 112,142 96,130 80,142 85,123 70,112 89,112" fill="#E5483A"/>
      <line x1="168" y1="104" x2="188" y2="104" stroke="#FFF8F0" stroke-width="7" stroke-linecap="round"/>
      <line x1="168" y1="122" x2="188" y2="122" stroke="#FFF8F0" stroke-width="7" stroke-linecap="round"/>
      <line x1="168" y1="140" x2="184" y2="140" stroke="#FFF8F0" stroke-width="7" stroke-linecap="round"/>
    `,
    '百': `
      <rect x="38" y="46" width="164" height="148" rx="18" fill="#9E5A35"/>
      <rect x="52" y="60" width="136" height="120" rx="10" fill="#FEF5E4"/>
      <line x1="52" y1="92" x2="188" y2="92" stroke="#9E5A35" stroke-width="8"/>
      <line x1="84" y1="60" x2="84" y2="180" stroke="#C48B5C" stroke-width="5"/>
      <line x1="120" y1="60" x2="120" y2="180" stroke="#C48B5C" stroke-width="5"/>
      <line x1="156" y1="60" x2="156" y2="180" stroke="#C48B5C" stroke-width="5"/>
      <ellipse cx="84" cy="76" rx="14" ry="9" fill="#E5483A"/>
      <ellipse cx="120" cy="76" rx="14" ry="9" fill="#F2A93B"/>
      <ellipse cx="156" cy="76" rx="14" ry="9" fill="#1E8A72"/>
      <ellipse cx="84" cy="120" rx="14" ry="9" fill="#E5483A"/>
      <ellipse cx="84" cy="142" rx="14" ry="9" fill="#E5483A"/>
      <ellipse cx="120" cy="156" rx="14" ry="9" fill="#F2A93B"/>
      <ellipse cx="156" cy="134" rx="14" ry="9" fill="#1E8A72"/>
      <ellipse cx="156" cy="158" rx="14" ry="9" fill="#1E8A72"/>
    `,
    '千': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <rect x="44" y="156" width="152" height="28" rx="12" fill="#C97C10"/>
      <rect x="58" y="124" width="124" height="28" rx="12" fill="#E59819"/>
      <rect x="74" y="92" width="92" height="28" rx="12" fill="#F2A93B"/>
      <rect x="92" y="60" width="56" height="28" rx="12" fill="#FFE08A"/>
      <polygon points="120,26 126,40 140,44 126,48 120,62 114,48 100,44 114,40" fill="#E5483A"/>
      <circle cx="56" cy="84" r="7" fill="#F2A93B"/>
      <circle cx="186" cy="96" r="7" fill="#F2A93B"/>
    `,
    '跑': `
      <ellipse cx="120" cy="204" rx="76" ry="11" fill="#EFE4D2"/>
      <circle cx="144" cy="54" r="20" fill="#F2A93B"/>
      <path d="M132 76 L108 128" stroke="#E5483A" stroke-width="22" stroke-linecap="round"/>
      <path d="M126 88 L164 104 L182 86" fill="none" stroke="#E5483A" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M118 92 L82 96 L64 118" fill="none" stroke="#E5483A" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M112 128 L150 148 L142 194" fill="none" stroke="#1E8A72" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M106 128 L76 154 L46 150" fill="none" stroke="#1E8A72" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="34" y1="86" x2="64" y2="86" stroke="#4CAEE3" stroke-width="7" stroke-linecap="round"/>
      <line x1="28" y1="108" x2="54" y2="108" stroke="#4CAEE3" stroke-width="7" stroke-linecap="round"/>
    `,
    '跳': `
      <ellipse cx="120" cy="206" rx="64" ry="10" fill="#EFE4D2"/>
      <circle cx="120" cy="48" r="20" fill="#F2A93B"/>
      <path d="M120 70 L120 122" stroke="#E5483A" stroke-width="22" stroke-linecap="round"/>
      <path d="M116 84 L74 56 M124 84 L166 56" fill="none" stroke="#E5483A" stroke-width="15" stroke-linecap="round"/>
      <path d="M114 122 L84 148 L96 176" fill="none" stroke="#3B82C4" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M126 122 L156 144 L144 176" fill="none" stroke="#3B82C4" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M74 196 Q120 174 166 196" fill="none" stroke="#1E8A72" stroke-width="8" stroke-dasharray="10 8" stroke-linecap="round"/>
    `,
    '游': `
      <circle cx="120" cy="120" r="84" fill="#D5ECF7"/>
      <circle cx="164" cy="96" r="18" fill="#F2A93B"/>
      <path d="M72 128 Q112 108 150 124" fill="none" stroke="#E5483A" stroke-width="18" stroke-linecap="round"/>
      <path d="M122 112 Q144 68 182 82" fill="none" stroke="#F7C797" stroke-width="13" stroke-linecap="round"/>
      <path d="M36 146 Q78 128 120 146 Q162 164 204 146" fill="none" stroke="#3B82C4" stroke-width="14" stroke-linecap="round"/>
      <path d="M48 176 Q84 160 120 176 Q156 192 192 176" fill="none" stroke="#4CAEE3" stroke-width="11" stroke-linecap="round"/>
      <circle cx="62" cy="112" r="6" fill="#FFF8F0"/>
      <circle cx="50" cy="126" r="5" fill="#FFF8F0"/>
    `,
    '坐': `
      <ellipse cx="120" cy="204" rx="80" ry="11" fill="#EFE4D2"/>
      <rect x="64" y="144" width="112" height="18" rx="7" fill="#9E5A35"/>
      <rect x="78" y="160" width="14" height="40" rx="5" fill="#7A4322"/>
      <rect x="148" y="160" width="14" height="40" rx="5" fill="#7A4322"/>
      <circle cx="102" cy="64" r="22" fill="#F2A93B"/>
      <path d="M102 88 L102 142" stroke="#1E8A72" stroke-width="24" stroke-linecap="round"/>
      <path d="M102 140 L144 140 L144 196" fill="none" stroke="#3B82C4" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M104 106 L138 124" stroke="#1E8A72" stroke-width="14" stroke-linecap="round"/>
    `,
    '立': `
      <rect x="38" y="192" width="164" height="18" rx="9" fill="#1E8A72"/>
      <circle cx="120" cy="54" r="22" fill="#F2A93B"/>
      <rect x="98" y="80" width="44" height="62" rx="16" fill="#E5483A"/>
      <line x1="88" y1="94" x2="72" y2="140" stroke="#E5483A" stroke-width="15" stroke-linecap="round"/>
      <line x1="152" y1="94" x2="168" y2="140" stroke="#E5483A" stroke-width="15" stroke-linecap="round"/>
      <line x1="108" y1="140" x2="104" y2="192" stroke="#3B82C4" stroke-width="18" stroke-linecap="round"/>
      <line x1="132" y1="140" x2="136" y2="192" stroke="#3B82C4" stroke-width="18" stroke-linecap="round"/>
    `,
    '裤': `
      <ellipse cx="120" cy="204" rx="70" ry="11" fill="#EFE4D2"/>
      <path d="M68 48 L172 48 L184 196 L136 196 L120 112 L104 196 L56 196 Z" fill="#3B82C4"/>
      <rect x="66" y="44" width="108" height="22" rx="8" fill="#234B7A"/>
      <rect x="108" y="42" width="24" height="26" rx="5" fill="#F2A93B"/>
      <path d="M74 78 Q88 94 74 104 M166 78 Q152 94 166 104" fill="none" stroke="#A6CCE8" stroke-width="5" stroke-linecap="round"/>
      <line x1="120" y1="68" x2="120" y2="106" stroke="#234B7A" stroke-width="5"/>
    `,
    '穿': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <path d="M88 54 Q120 74 152 54 L196 86 L176 122 L156 108 L156 190 L84 190 L84 108 L64 122 L44 86 Z" fill="#E5483A"/>
      <path d="M94 56 Q120 78 146 56" fill="none" stroke="#FFF8F0" stroke-width="8" stroke-linecap="round"/>
      <line x1="120" y1="74" x2="120" y2="190" stroke="#C23228" stroke-width="6"/>
      <circle cx="120" cy="102" r="6" fill="#F2A93B"/>
      <circle cx="120" cy="132" r="6" fill="#F2A93B"/>
      <circle cx="120" cy="162" r="6" fill="#F2A93B"/>
    `,
    '戴': `
      <circle cx="120" cy="120" r="84" fill="#FEF5E4"/>
      <polygon points="48,148 56,66 94,104 120,52 146,104 184,66 192,148" fill="#F2A93B"/>
      <rect x="48" y="144" width="144" height="26" rx="10" fill="#E59819"/>
      <circle cx="56" cy="64" r="10" fill="#E5483A"/>
      <circle cx="120" cy="50" r="12" fill="#E5483A"/>
      <circle cx="184" cy="64" r="10" fill="#E5483A"/>
      <circle cx="120" cy="122" r="12" fill="#1E8A72"/>
      <circle cx="80" cy="157" r="6" fill="#FFE08A"/>
      <circle cx="120" cy="157" r="6" fill="#FFE08A"/>
      <circle cx="160" cy="157" r="6" fill="#FFE08A"/>
    `,
    '裙': `
      <ellipse cx="120" cy="202" rx="76" ry="11" fill="#EFE4D2"/>
      <path d="M88 46 L104 46 L104 82 L136 82 L136 46 L152 46 L156 102 L192 192 L48 192 L84 102 Z" fill="#E5483A"/>
      <rect x="82" y="96" width="76" height="16" rx="7" fill="#F2A93B"/>
      <line x1="100" y1="112" x2="82" y2="190" stroke="#C23228" stroke-width="6" stroke-linecap="round"/>
      <line x1="120" y1="112" x2="120" y2="190" stroke="#C23228" stroke-width="6" stroke-linecap="round"/>
      <line x1="140" y1="112" x2="158" y2="190" stroke="#C23228" stroke-width="6" stroke-linecap="round"/>
      <circle cx="120" cy="104" r="8" fill="#FFF8F0"/>
    `,
    '读': `
      <circle cx="120" cy="120" r="84" fill="#E6F5F1"/>
      <path d="M38 104 Q78 88 120 106 L120 186 Q78 168 38 184 Z" fill="#FFF8F0" stroke="#1E8A72" stroke-width="7" stroke-linejoin="round"/>
      <path d="M202 104 Q162 88 120 106 L120 186 Q162 168 202 184 Z" fill="#FFF8F0" stroke="#1E8A72" stroke-width="7" stroke-linejoin="round"/>
      <line x1="56" y1="126" x2="102" y2="126" stroke="#3B82C4" stroke-width="6" stroke-linecap="round"/>
      <line x1="56" y1="148" x2="102" y2="148" stroke="#9AA5B4" stroke-width="6" stroke-linecap="round"/>
      <line x1="138" y1="126" x2="184" y2="126" stroke="#3B82C4" stroke-width="6" stroke-linecap="round"/>
      <line x1="138" y1="148" x2="184" y2="148" stroke="#9AA5B4" stroke-width="6" stroke-linecap="round"/>
      <path d="M94 74 Q120 56 146 74" fill="none" stroke="#F2A93B" stroke-width="7" stroke-linecap="round"/>
      <path d="M76 54 Q120 30 164 54" fill="none" stroke="#E5483A" stroke-width="7" stroke-linecap="round"/>
    `
  };

  global.ZilePictographsExtra = EXTRA;
})(window);
