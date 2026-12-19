// ---------- PAPA (father) ----------
function PH(o){const m=o.mood||'calm',q=o.talk||0,[lx,ly]=o.look||[0,0],bl=o.blink;
 let e='';for(const x of[-52,52]){if(m=='sweet'||bl)e+=`<path d="M${x-22} 6 Q${x} ${bl&&m!='sweet'?12:-22} ${x+22} 6" fill="none" ${st(9)}/>`;else{const p=m=='shock'?10:15,r=m=='shock'?50:44;e+=`<ellipse cx="${x}" cy="0" rx="${r}" ry="${r*.92}" fill="#fff" ${st(6)}/><circle cx="${x+lx*20}" cy="${ly*16}" r="${p}" fill="${K}"/><circle cx="${x+lx*20-4}" cy="${ly*16-5}" r="${p*.33}" fill="#fff"/>`}}
 const br={angry:'M-98 -66 L-24 -40 M98 -66 L24 -40',sweet:'M-92 -62 Q-54 -88 -22 -64 M22 -64 Q54 -88 92 -62',shock:'M-96 -90 Q-58 -122 -20 -92 M20 -92 Q58 -122 96 -90',calm:'M-94 -58 H-22 M22 -58 H94',firm:'M-94 -64 L-22 -50 M94 -64 L22 -50'}[m]||'M-94 -58 H-22 M22 -58 H94';
 let mo;if(m=='sweet'){const h=14+26*q;mo=`<path d="M-44 84 Q0 100 44 84 Q32 ${86+h} 0 ${86+h} Q-32 ${86+h} -44 84Z" fill="#7c1f2b" ${st(6)}/>`}
 else if(m=='angry'||m=='shock'){const h=10+38*q;mo=`<ellipse cx="0" cy="${96+h*.3}" rx="${30+10*q}" ry="${8+h}" fill="#7c1f2b" ${st(6)}/>`}
 else mo=q>.06?`<ellipse cx="0" cy="${90+q*8}" rx="${28-6*q}" ry="${4+24*q}" fill="#7c1f2b" ${st(6)}/>`:`<path d="M-26 92 H26" ${st(7)}/>`;
 return `<ellipse cx="-150" cy="28" rx="22" ry="34" fill="${S}" ${st(6)}/><ellipse cx="150" cy="28" rx="22" ry="34" fill="${S}" ${st(6)}/>
 <path d="M-150 10 C-160 -110 -90 -150 0 -150 C90 -150 160 -110 150 10 C148 110 80 150 0 150 C-80 150 -148 110 -150 10Z" fill="${S}" ${st()}/>
 <path d="M-156 -6 C-176 -132 -90 -176 0 -176 C90 -176 176 -132 156 -6 C132 -84 80 -114 0 -116 C-80 -114 -132 -84 -156 -6Z" fill="${K}" ${st()}/>
 <path d="M-158 0 q-8 -34 6 -62 M158 0 q8 -34 -6 -62" fill="none" stroke="#9aa0aa" stroke-width="14" stroke-linecap="round"/>
 ${e}<path d="${br}" fill="none" ${st(16)}/><path d="M-14 36 Q0 20 14 36 Q16 52 0 52 Q-16 52 -14 36Z" fill="${S2}" ${st(5)}/>${mo}
 <path d="M-70 66 Q-36 36 0 58 Q36 36 70 66 Q44 88 0 70 Q-44 88 -70 66Z" fill="${K}" ${st(6)}/>`}
function papa(o){const L=o.L||[-150,170],R=o.R||[150,170],SH='#7fb8e8';
 const arm=(s,h)=>{const ex=s*Math.max(190,Math.abs(h[0])*.8+30),ey=mix(40,h[1],.5)+20,mx=mix(s*126,ex,.62),my=mix(30,ey,.62);return limb(`M${s*126} 30 Q${ex} ${ey} ${h[0]} ${h[1]}`,46,S)+limb(`M${s*126} 30 L${mx} ${my}`,56,SH)+`<circle cx="${h[0]}" cy="${h[1]}" r="28" fill="${S}" ${st()}/>${o['h'+(s<0?'L':'R')]?G(h[0],h[1],1,o['h'+(s<0?'L':'R')]):''}`};
 const legs=o.legs===0?'':`<path d="M-40 300 V470 M40 300 V470" stroke="${K}" stroke-width="64"/><path d="M-40 300 V470 M40 300 V470" stroke="#5b6270" stroke-width="50"/><path d="M-92 484 q6 -34 54 -26 q18 6 14 26z M92 484 q-6 -34 -54 -26 q-18 6 -14 26z" fill="#3b2a22" ${st()}/>`;
 return `<g transform="translate(0,-484)">${legs}${o.front?'':arm(-1,L)+arm(1,R)}
 <path d="M-112 0 C-156 110 -146 230 -124 310 C-60 328 60 328 124 310 C146 230 156 110 112 0 C60 -24 -60 -24 -112 0Z" fill="${SH}" ${st()}/>
 <path d="M-130 296 C-60 316 60 316 130 296 L124 316 C60 336 -60 336 -124 316Z" fill="#3b2a22" ${st()}/><circle cx="0" cy="306" r="14" fill="#ffd23f" ${st(5)}/>
 <path d="M-40 -14 L0 60 L40 -14" fill="#fff" ${st(7)}/><path d="M0 60 V300" stroke="${K}" stroke-width="5" stroke-dasharray="2 34"/><rect x="48" y="86" width="50" height="62" rx="6" fill="#6ea6d8" ${st(6)}/><path d="M58 98 V60" stroke="#e2443b" stroke-width="9" stroke-linecap="round"/>
 ${o.front?arm(-1,L)+arm(1,R):''}<g transform="translate(0,-146) rotate(${o.tilt||0})">${PH(o)}</g></g>`}
const news=(s=1)=>G(0,0,s,`<rect x="-150" y="-110" width="300" height="220" rx="10" fill="#f3efe4" ${st(8)}/><path d="M-120 -80 H120" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M-120 -40 H0 M-120 -5 H0 M-120 30 H0 M-120 65 H0 M30 -40 H120 M30 -5 H120 M30 30 H120" stroke="#6b6b6b" stroke-width="8" stroke-linecap="round"/><rect x="30" y="50" width="90" height="40" fill="#bcd2e8"/>`);
