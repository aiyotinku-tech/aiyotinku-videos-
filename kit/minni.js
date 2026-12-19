// ---------- MINNI (hyper, crying, acting, dancer, teasing) ----------
const MCAP='#ec6f9a',MCAP2='#c9577f',MBAND='#f9b9cf',MMUF='#f4a4c0',MJK='#e7799f';
const star=(r,n=12)=>Array.from({length:n*2},(_,i)=>{const a=i*Math.PI/n,rr=i%2?r*.8:r;return `${(Math.cos(a)*rr).toFixed(1)},${(Math.sin(a)*rr).toFixed(1)}`}).join(' ');
function MIH(o){const m=o.mood||'normal',q=o.talk||0,[lx,ly]=o.look||[0,0],bl=o.blink;
 const eye=x=>{if(m=='happy'||bl)return `<path d="M${x-30} -4 Q${x} ${bl&&m!='happy'?4:-42} ${x+30} -4" fill="none" ${st(10)}/>`;
  const rx={shocked:44,crying:46,worry:38,pouting:34}[m]||36,ry={shocked:50,crying:52,worry:42,pouting:34}[m]||38,p={shocked:9,crying:8,worry:16,pouting:19}[m]||21;
  return `<ellipse cx="${x}" cy="-16" rx="${rx}" ry="${ry}" fill="#fff" ${st(9)}/><circle cx="${x+lx*(rx-p-6)}" cy="${-16+ly*(ry-p-6)}" r="${p}" fill="#3a2118"/><circle cx="${x+lx*(rx-p-6)-p*.3}" cy="${-16+ly*(ry-p-6)-p*.38}" r="${p*.32}" fill="#fff"/>`};
 const br={normal:['M-88 -66 Q-58 -80 -30 -64','M30 -64 Q58 -80 88 -66'],pouting:['M-92 -78 L-28 -58','M92 -78 L28 -58'],happy:['M-88 -62 Q-58 -88 -30 -66','M30 -66 Q58 -88 88 -62'],cheeky:['M-86 -64 Q-58 -80 -30 -64','M32 -76 Q60 -90 90 -66'],worry:['M-90 -56 Q-58 -82 -28 -76','M28 -76 Q58 -82 90 -56'],shocked:['M-88 -80 Q-58 -104 -28 -82','M28 -82 Q58 -104 88 -80'],crying:['M-90 -66 Q-58 -96 -26 -80','M26 -80 Q58 -96 90 -66']}[m]||['M-88 -66 Q-58 -80 -30 -64','M30 -64 Q58 -80 88 -66'];
 let mo;
 if(m=='crying'){const h=40+34*q;mo=`<path d="M-62 58 Q0 48 62 58 L56 ${58+h} Q0 ${66+h} -56 ${58+h}Z" fill="#7c1f2b" ${st(8)}/>`}
 else if(m=='happy'){const h=20+40*q;mo=`<path d="M-56 62 Q0 78 56 62 Q46 ${66+h} 0 ${66+h} Q-46 ${66+h} -56 62Z" fill="#7c1f2b" ${st(8)}/><path d="M-34 66 Q0 76 34 66 L30 78 Q0 86 -30 78Z" fill="#fff"/>`}
 else if(m=='cheeky')mo=`<path d="M-56 68 Q-10 90 44 62" fill="none" ${st(9)}/><circle cx="14" cy="92" r="20" fill="#f08090" ${st(7)}/>`;
 else if(m=='shocked')mo=q>.06?`<ellipse cx="0" cy="${72+q*6}" rx="${20+8*q}" ry="${12+22*q}" fill="#7c1f2b" ${st(8)}/>`:`<path d="M-26 82 Q0 66 26 82" fill="none" ${st(9)}/>`;
 else if(m=='worry'||m=='pouting')mo=q>.06?`<ellipse cx="0" cy="${76+q*4}" rx="${22+6*q}" ry="${6+18*q}" fill="#7c1f2b" ${st(8)}/>`:`<path d="M-28 84 Q0 62 28 84" fill="none" ${st(9)}/>`;
 else mo=q>.06?`<ellipse cx="0" cy="${72+q*6}" rx="${28-5*q}" ry="${6+26*q}" fill="#7c1f2b" ${st(8)}/>`:`<path d="M-44 66 Q0 92 44 66" fill="none" ${st(9)}/><path d="M-24 76 Q0 84 24 76" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 const tears=m=='crying'?[-1,1].map(s=>`<path d="M${s*96} 6 q${s*20} 40 0 70 q${-s*20} -30 0 -70z" fill="#7fd0f2" ${st(6)}/>`).join(''):'';
 return `<path d="M-140 40 C-170 120 -150 220 -110 240 C-80 250 -60 200 -70 150Z M140 40 C170 120 150 220 110 240 C80 250 60 200 70 150Z" fill="${K}" ${st(8)}/>
 <ellipse cx="0" cy="30" rx="150" ry="140" fill="${S}" ${st()}/>
 <path d="M-130 -66 C-130 -194 130 -194 130 -66 C70 -96 -70 -96 -130 -66Z" fill="${MCAP}" ${st(9)}/><path d="M-130 -66 C-70 -98 70 -98 130 -66 L128 -44 C70 -76 -70 -76 -128 -44Z" fill="${MCAP2}" ${st(8)}/>
 <path d="M-70 -150 Q-20 -176 40 -166" fill="none" stroke="#f7a5c2" stroke-width="10" stroke-linecap="round"/><circle cx="0" cy="-196" r="13" fill="${MCAP2}" ${st(6)}/>
 <path d="M-118 -44 q-16 34 6 56 M-72 -42 q-12 26 6 42 M72 -42 q12 26 -6 42 M118 -44 q16 34 -6 56" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/>
 <path d="M-166 20 C-166 -290 166 -290 166 20" fill="none" stroke="${K}" stroke-width="34" stroke-linecap="round" transform="translate(0,-8)"/><path d="M-166 20 C-166 -290 166 -290 166 20" fill="none" stroke="${MBAND}" stroke-width="20" stroke-linecap="round" transform="translate(0,-8)"/>
 <g transform="translate(-176,14)"><polygon points="${star(62)}" fill="${MBAND}" ${st(8)}/><polygon points="${star(40)}" fill="${MMUF}"/></g><g transform="translate(176,14)"><polygon points="${star(62)}" fill="${MBAND}" ${st(8)}/><polygon points="${star(40)}" fill="${MMUF}"/></g>
 ${eye(-54)}${eye(54)}<path d="${br[0]}" fill="none" ${st(13)}/><path d="${br[1]}" fill="none" ${st(13)}/>
 <path d="M-12 22 Q0 10 12 22 Q14 36 0 36 Q-14 36 -12 22Z" fill="${S2}" ${st(5)}/>
 <circle cx="-92" cy="46" r="26" fill="#d8825e" opacity=".85"/><circle cx="92" cy="46" r="26" fill="#d8825e" opacity=".85"/>${mo}${tears}`}
function minni(o){const L=o.L||[-130,150],R=o.R||[130,150];
 const arm=(s,h)=>{const ex=s*Math.max(150,Math.abs(h[0])*.8+24),ey=mix(30,h[1],.5)+16,mx=mix(s*90,ex,.58),my=mix(24,ey,.58);return limb(`M${s*90} 26 Q${ex} ${ey} ${h[0]} ${h[1]}`,34,S)+limb(`M${s*90} 26 L${mx} ${my}`,46,MJK)+`<circle cx="${h[0]}" cy="${h[1]}" r="22" fill="${S}" ${st()}/>`};
 const legs=o.legs===0?'':`<path d="M-28 196 V316 M28 196 V316" stroke="${K}" stroke-width="44"/><path d="M-28 196 V316 M28 196 V316" stroke="${S}" stroke-width="30"/><path d="M-70 330 q4 -30 42 -22 q14 4 10 22z M70 330 q-4 -30 -42 -22 q-14 4 -10 22z" fill="${MCAP}" ${st()}/><path d="M-92 150 L-104 232 Q0 256 104 232 L92 150Z" fill="#9b6ad9" ${st()}/>`;
 return `<g transform="translate(0,-330)">${legs}${o.front?'':arm(-1,L)+arm(1,R)}
 <path d="M-92 0 C-112 70 -106 140 -98 200 H98 C106 140 112 70 92 0 C52 -14 -52 -14 -92 0Z" fill="${MJK}" ${st()}/><path d="M-30 -6 L0 20 L30 -6 V196 H-30Z" fill="#fff" ${st(7)}/>
 <circle cx="-56" cy="70" r="11" fill="#b48ad8" ${st(5)}/><circle cx="56" cy="70" r="11" fill="#e8b84a" ${st(5)}/><circle cx="-56" cy="140" r="9" fill="#fff6d8" ${st(5)}/><circle cx="56" cy="140" r="9" fill="#fff6d8" ${st(5)}/>
 ${o.front?arm(-1,L)+arm(1,R):''}<g transform="translate(0,-160) rotate(${o.tilt||0})">${MIH(o)}</g></g>`}
