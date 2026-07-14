/* 原创手绘风 SVG 插图库 —— 全部代码绘制，无外部素材 */
const ILLO = {};

// 云朵（背景用，颜色随天气变化由JS控制）
ILLO.cloud = (w=260)=>`
<svg viewBox="0 0 260 110" width="${w}" xmlns="http://www.w3.org/2000/svg">
 <g fill="currentColor">
  <ellipse cx="80" cy="70" rx="80" ry="34"/>
  <ellipse cx="150" cy="60" rx="70" ry="42"/>
  <ellipse cx="205" cy="74" rx="52" ry="30"/>
  <ellipse cx="120" cy="52" rx="46" ry="34"/>
 </g>
</svg>`;

// 远山剪影
ILLO.hills = ()=>`
<svg viewBox="0 0 1440 320" preserveAspectRatio="none" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
 <path fill="#ffffff" fill-opacity=".28" d="M0,220 C220,150 360,250 560,200 C760,150 900,240 1120,190 C1280,150 1380,210 1440,190 L1440,320 L0,320 Z"/>
 <path fill="#ffffff" fill-opacity=".45" d="M0,260 C240,210 420,290 640,250 C880,205 1040,285 1440,245 L1440,320 L0,320 Z"/>
</svg>`;

// 通用手绘描边风格
const HS = 'fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"';
const HSk = 'fill="none" stroke="#2f3a54" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"';

// 开篇：被书本重压、头顶乌云的少年
ILLO.pressed = ()=>`
<svg viewBox="0 0 320 240" width="100%" xmlns="http://www.w3.org/2000/svg">
 <g ${HS}>
  <path d="M60,70 q40,-30 90,-8" opacity=".85"/>
  <ellipse cx="130" cy="60" rx="60" ry="26" fill="#fff" fill-opacity=".22" stroke="none"/>
  <g stroke="#fff" opacity=".7"><line x1="95" y1="86" x2="90" y2="104"/><line x1="130" y1="90" x2="126" y2="110"/><line x1="165" y1="86" x2="161" y2="104"/></g>
  <circle cx="160" cy="150" r="26"/>
  <path d="M138,210 q22,-34 44,0"/>
  <line x1="160" y1="176" x2="160" y2="196"/>
  <rect x="120" y="118" width="80" height="16" rx="3" fill="#fff" fill-opacity=".22"/>
  <rect x="128" y="104" width="64" height="14" rx="3" fill="#f2c14e" fill-opacity=".55" stroke="#fff"/>
  <path d="M118,150 l-24,10 M202,150 l24,10"/>
 </g>
</svg>`;

// 家庭：争执的父母 + 中间低头的孩子
ILLO.family = ()=>`
<svg viewBox="0 0 340 220" width="100%" xmlns="http://www.w3.org/2000/svg">
 <g ${HS}>
  <circle cx="70" cy="70" r="24"/><path d="M44,168 q26,-52 52,0"/>
  <circle cx="270" cy="70" r="24"/><path d="M244,168 q26,-52 52,0"/>
  <circle cx="170" cy="112" r="19"/><path d="M150,196 q20,-40 40,0"/>
  <path d="M118,66 l40,-8 M182,58 l40,8" opacity=".8"/>
  <path d="M150,44 l8,-14 6,14 M186,40 l8,-14 6,14" stroke="#f2c14e" opacity=".9"/>
 </g>
</svg>`;

// 学校：时钟 + 书桌 + 排名，压力工厂
ILLO.school = ()=>`
<svg viewBox="0 0 320 220" width="100%" xmlns="http://www.w3.org/2000/svg">
 <g ${HS}>
  <circle cx="96" cy="78" r="40"/>
  <path d="M96,78 l0,-24 M96,78 l18,10"/>
  <rect x="176" y="120" width="112" height="12" rx="3"/>
  <line x1="188" y1="132" x2="188" y2="180"/><line x1="276" y1="132" x2="276" y2="180"/>
  <path d="M196,120 l14,-30 h40 l14,30" />
  <line x1="214" y1="104" x2="248" y2="104"/><line x1="210" y1="112" x2="252" y2="112"/>
  <path d="M40,196 h240" opacity=".5"/>
 </g>
</svg>`;

// 希望：捧起星星的手（结语用，暖色）
ILLO.hope = ()=>`
<svg viewBox="0 0 320 220" width="100%" xmlns="http://www.w3.org/2000/svg">
 <g ${HS}>
  <path d="M70,180 q40,-40 90,-40 q50,0 90,40"/>
  <path d="M96,180 q-6,-30 6,-46 M224,180 q6,-30 -6,-46" opacity=".7"/>
  <g stroke="#f2c14e" fill="#f2c14e" fill-opacity=".3">
   <path d="M160,58 l10,26 27,2 -21,18 7,27 -23,-15 -23,15 7,-27 -21,-18 27,-2 z"/>
  </g>
  <g stroke="#fff" opacity=".8"><path d="M110,86 l4,-12 M210,86 l-4,-12 M160,34 l0,-14"/></g>
 </g>
</svg>`;

// 社会：一群小人 + 上升的箭头（内卷传导）
ILLO.society = ()=>`
<svg viewBox="0 0 340 200" width="100%" xmlns="http://www.w3.org/2000/svg">
 <g ${HS}>
  ${[0,1,2,3].map(i=>`<g transform="translate(${40+i*70},${120-i*22})"><circle cx="0" cy="0" r="15"/><path d="M-16,52 q16,-34 32,0"/></g>`).join('')}
  <path d="M40,150 L300,40" opacity=".7"/>
  <path d="M300,40 l-22,2 M300,40 l-6,22" stroke="#f2c14e"/>
 </g>
</svg>`;
