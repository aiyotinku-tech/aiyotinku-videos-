// ---------- PAPA (father) v2: from user's reference ----------
const PJ='#2d4a7a',PJ2='#223a63',HAIR='#241614';
function PH(o){const m=o.mood||'normal',q=o.talk||0,[lx,ly]=o.look||[0,0],bl=o.blink;
 const eye=x=>{if(m=='happy'||m=='proud'||bl)return `<path d="M${x-32} ${m=='proud'?-8:-4} Q${x} ${bl&&m!='happy'&&m!='proud'?2:-50} ${x+32} ${m=='proud'?-8:-4}" fill="none" ${st(10)}/>`;
  const rx={shocked:46,scream:50,worry:36,stern:32}[m]||34,ry={shocked:52,scream:56,worry:40,stern:24}[m]||34,p={shocked:10,scream:9,worry:14,stern:14}[m]||15;
  return `<ellipse cx="${x}" cy="-27" rx="${rx}" ry="${ry}" fill="#fff" ${st(8)}/><circle cx="${x+lx*(rx-p-6)}" cy="${-27+ly*(ry-p-5)}" r="${p}" fill="#3d231a"/><circle cx="${x+lx*(rx-p-6)}" cy="${-27+ly*(ry-p-5)}" r="${p*.62}" fill="${K}"/><circle cx="${x+lx*(rx-p-6)-p*.3}" cy="${-27+ly*(ry-p-5)-p*.35}" r="${p*.3}" fill="#fff"/>`};
 const br={normal:['M-86 -76 Q-62 -90 -36 -78','M36 -78 Q62 -90 86 -76'],stern:['M-92 -98 L-32 -78','M92 -98 L32 -78'],happy:['M-84 -78 Q-60 -96 -34 -80','M34 -80 Q60 -96 84 -78'],proud:['M-84 -82 Q-60 -98 -34 -84','M34 -84 Q60 -98 84 -82'],worry:['M-90 -70 Q-60 -96 -30 -92','M30 -92 Q60 -96 90 -70'],shocked:['M-88 -96 Q-60 -122 -32 -96','M32 -96 Q60 -122 88 -96'],scream:['M-90 -98 Q-60 -124 -30 -108','M30 -108 Q60 -124 90 -98']}[m]||['M-86 -76 Q-62 -90 -36 -78','M36 -78 Q62 -90 86 -76'];
 let mo;const open=(w,h)=>`<ellipse cx="0" cy="${70+h*.5}" rx="${w}" ry="${h}" fill="#7c1f2b" ${st(7)}/><ellipse cx="0" cy="${70+h*1.0}" rx="${w*.5}" ry="${h*.3}" fill="#f0808a"/>`;
 if(m=='scream')mo=open(36+6*q,30+26*q);
 else if(m=='shocked')mo=q>.06?open(20+8*q,14+22*q):`<ellipse cx="0" cy="78" rx="22" ry="14" fill="#7c1f2b" ${st(7)}/>`;
 else if(m=='happy'||m=='proud'){const h=10+34*q;mo=`<path d="M-34 66 Q0 76 34 66 Q26 ${68+h} 0 ${68+h} Q-26 ${68+h} -34 66Z" fill="#7c1f2b" ${st(7)}/><path d="M-24 68 Q0 74 24 68 L21 78 Q0 84 -21 78Z" fill="#fff"/>`}
 else if(m=='worry')mo=q>.06?open(20+6*q,6+16*q):`<path d="M-26 84 Q0 68 26 84" fill="none" stroke="#a65a4f" stroke-width="9" stroke-linecap="round"/>`;
 else if(m=='stern')mo=q>.06?`<ellipse cx="0" cy="${72+q*6}" rx="${24-4*q}" ry="${5+20*q}" fill="#7c1f2b" ${st(7)}/>`:`<path d="M-26 74 Q0 68 26 74" fill="none" stroke="#a65a4f" stroke-width="9" stroke-linecap="round"/>`;
 else mo=q>.06?`<ellipse cx="0" cy="${72+q*6}" rx="${26-5*q}" ry="${5+22*q}" fill="#7c1f2b" ${st(7)}/>`:`<path d="M-28 70 Q0 86 28 70" fill="none" stroke="#a65a4f" stroke-width="9" stroke-linecap="round"/>`;
 return `<ellipse cx="-150" cy="-6" rx="30" ry="40" fill="${S}" ${st(8)}/><ellipse cx="150" cy="-6" rx="30" ry="40" fill="${S}" ${st(8)}/>
 <path d="M-150 -30 C-152 40 -110 125 0 125 C110 125 152 40 150 -30 C150 -110 80 -140 0 -140 C-80 -140 -150 -110 -150 -30Z" fill="${S}" ${st()}/>
 <path d="M-168 -34 C-192 -170 -100 -234 0 -232 C100 -234 192 -170 168 -34 C150 -86 124 -112 110 -124 C80 -104 40 -112 0 -128 C-40 -112 -80 -104 -110 -124 C-124 -112 -150 -86 -168 -34Z" fill="${HAIR}" ${st(7)}/>
 <path d="M-90 -196 Q-50 -224 0 -218 M20 -222 Q70 -214 112 -176 M-130 -150 Q-120 -190 -100 -204" fill="none" stroke="#5b3d38" stroke-width="9" stroke-linecap="round"/>
 ${eye(-57)}${eye(57)}<path d="${br[0]}" fill="none" ${st(14)}/><path d="${br[1]}" fill="none" ${st(14)}/>
 <path d="M-14 8 Q0 -4 14 8 Q16 24 0 24 Q-16 24 -14 8Z" fill="${S2}" ${st(5)}/>
 <circle cx="-100" cy="30" r="22" fill="#d28359" opacity=".8"/><circle cx="100" cy="30" r="22" fill="#d28359" opacity=".8"/>${mo}
 <path d="M-66 50 Q-34 34 0 46 Q34 34 66 50 Q40 62 0 54 Q-40 62 -66 50Z" fill="${HAIR}" ${st(6)}/>
 ${m=='shocked'||m=='scream'||m=='worry'?`<path d="M184 -120 q24 32 0 42 q-24 -10 0 -42z" fill="#7fd0f2" ${st(5)}/>`:''}`}
function papa(o){const L=o.L||[-150,170],R=o.R||[150,170],TR='#8e8a82';
 const arm=(s,h)=>{const ex=s*Math.max(196,Math.abs(h[0])*.8+30),ey=mix(40,h[1],.5)+20,mx=mix(s*128,ex,.66),my=mix(30,ey,.66);return limb(`M${s*128} 30 Q${ex} ${ey} ${h[0]} ${h[1]}`,46,S)+limb(`M${s*128} 30 L${mx} ${my}`,60,PJ)+`<circle cx="${h[0]}" cy="${h[1]}" r="30" fill="${S}" ${st()}/>${o['h'+(s<0?'L':'R')]?G(h[0],h[1],1,o['h'+(s<0?'L':'R')]):''}`};
 const legs=o.legs===0?'':`<path d="M-44 300 V470 M44 300 V470" stroke="${K}" stroke-width="68"/><path d="M-44 300 V470 M44 300 V470" stroke="${TR}" stroke-width="54"/><path d="M-96 486 q6 -34 56 -26 q18 6 14 26z M96 486 q-6 -34 -56 -26 q-18 6 -14 26z" fill="#3b2a22" ${st()}/>`;
 return `<g transform="translate(0,-486)">${legs}${o.front?'':arm(-1,L)+arm(1,R)}
 <path d="M-116 0 C-164 120 -152 240 -128 312 C-60 330 60 330 128 312 C152 240 164 120 116 0 C60 -26 -60 -26 -116 0Z" fill="${PJ}" ${st()}/>
 <path d="M-130 296 C-60 318 60 318 130 296 L124 318 C60 338 -60 338 -124 318Z" fill="#3b2a22" ${st()}/>
 <path d="M-46 -18 L-40 18 Q0 34 40 18 L46 -18Z" fill="${PJ2}" ${st(7)}/><path d="M0 24 V310" stroke="${PJ2}" stroke-width="9"/>
 <circle cx="14" cy="90" r="12" fill="#9db4dd" ${st(5)}/><circle cx="14" cy="170" r="12" fill="#9db4dd" ${st(5)}/><circle cx="14" cy="250" r="12" fill="#9db4dd" ${st(5)}/>
 <rect x="52" y="150" width="62" height="74" rx="8" fill="${PJ}" stroke="${PJ2}" stroke-width="7"/>
 ${o.front?arm(-1,L)+arm(1,R):''}<g transform="translate(0,-156) rotate(${o.tilt||0})">${PH(o)}</g></g>`}
const news=(s=1)=>G(0,0,s,`<rect x="-150" y="-110" width="300" height="220" rx="10" fill="#f3efe4" ${st(8)}/><path d="M-120 -80 H120" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M-120 -40 H0 M-120 -5 H0 M-120 30 H0 M-120 65 H0 M30 -40 H120 M30 -5 H120 M30 30 H120" stroke="#6b6b6b" stroke-width="8" stroke-linecap="round"/><rect x="30" y="50" width="90" height="40" fill="#bcd2e8"/>`);
