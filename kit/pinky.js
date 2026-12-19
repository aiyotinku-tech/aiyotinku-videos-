// ---------- PINKY (Tinku's friend) ----------
const PSK='#f3c9a3',PSK2='#e0a982';
function PKH(o){const m=o.mood||'normal',q=o.talk||0,[lx,ly]=o.look||[0,0],bl=o.blink;
 const eye=(x,s)=>{if(m=='happy'||bl)return `<path d="M${x-34} 10 Q${x} ${bl&&m!='happy'?18:-40} ${x+34} 10" fill="none" ${st(10)}/>`;
  if(m=='smug')return `<path d="M${x-40} 8 Q${x} -16 ${x+40} 8 L${x+40} 14 L${x-40} 14Z" fill="#fff" ${st(8)}/><circle cx="${x+lx*10}" cy="8" r="17" fill="${K}"/>`;
  const rx={shocked:50,scream:54,worry:44,thinking:44}[m]||42,ry={shocked:56,scream:62,worry:50,thinking:48}[m]||48,p={shocked:10,scream:9,worry:17,thinking:20}[m]||21;
  const ex=m=='thinking'?-10:0;
  return `${[0,1,2].map(i=>`<path d="M${x+s*(rx+8)} ${-22+i*20} l${s*(24-i*4)} ${-12+i*6}" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`).join('')}<ellipse cx="${x}" cy="0" rx="${rx}" ry="${ry}" fill="#fff" ${st(9)}/><circle cx="${x+lx*(rx-p-6)+ex}" cy="${ly*(ry-p-6)-6}" r="${p}" fill="#3d231a"/><circle cx="${x+lx*(rx-p-6)+ex}" cy="${ly*(ry-p-6)-6}" r="${p*.62}" fill="${K}"/><circle cx="${x+lx*(rx-p-6)+ex-p*.3}" cy="${ly*(ry-p-6)-6-p*.35}" r="${p*.3}" fill="#fff"/>`};
 const br={normal:['M-98 -64 Q-62 -90 -24 -66','M24 -66 Q62 -90 98 -64'],happy:['M-98 -62 Q-62 -92 -24 -66','M24 -66 Q62 -92 98 -62'],smug:['M-100 -66 Q-60 -84 -24 -60','M24 -76 Q60 -96 98 -70'],worry:['M-98 -52 Q-62 -80 -24 -86','M24 -86 Q62 -80 98 -52'],shocked:['M-100 -92 Q-62 -124 -22 -94','M22 -94 Q62 -124 100 -92'],scream:['M-100 -90 Q-62 -122 -22 -100','M22 -100 Q62 -122 100 -90'],thinking:['M-100 -70 Q-62 -96 -24 -74','M24 -66 Q62 -86 98 -60']}[m]||['M-98 -64 Q-62 -90 -24 -66','M24 -66 Q62 -90 98 -64'];
 let mo;const open=(w,h)=>`<ellipse cx="0" cy="${96+h*.45}" rx="${w}" ry="${h}" fill="#7c1f2b" ${st(8)}/><ellipse cx="0" cy="${96+h*.95}" rx="${w*.5}" ry="${h*.32}" fill="#f0808a"/>`;
 if(m=='scream')mo=open(58+8*q,46+30*q);
 else if(m=='shocked')mo=q>.06?open(24+8*q,18+26*q):`<ellipse cx="0" cy="100" rx="30" ry="20" fill="#7c1f2b" ${st(8)}/>`;
 else if(m=='happy'){const h=24+44*q;mo=`<path d="M-62 82 Q0 100 62 82 Q50 ${84+h} 0 ${84+h} Q-50 ${84+h} -62 82Z" fill="#7c1f2b" ${st(8)}/><path d="M-38 88 Q0 98 38 88 L34 100 Q0 110 -34 100Z" fill="#fff"/>`}
 else if(m=='worry')mo=q>.06?open(26+6*q,8+20*q):`<path d="M-30 106 Q0 82 30 106" fill="none" ${st(8)}/>`;
 else if(m=='smug')mo=`<path d="M-30 94 Q10 118 52 78" fill="none" ${st(9)}/>`;
 else mo=q>.06?`<ellipse cx="0" cy="${98+q*6}" rx="${32-6*q}" ry="${6+28*q}" fill="#7c1f2b" ${st(8)}/>`:`<path d="M-48 90 Q0 120 48 90" fill="none" ${st(9)}/><path d="M-30 100 Q0 110 30 100" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 return `<path d="M104 -80 C214 -20 210 150 158 250 C140 290 100 290 96 250 C130 150 130 40 104 -40Z" fill="${K}" ${st()}/><path d="M156 20 C176 110 160 200 152 240" fill="none" stroke="#5b3d38" stroke-width="9" stroke-linecap="round"/>
 <ellipse cx="-142" cy="26" rx="26" ry="38" fill="${PSK}" ${st(8)}/><circle cx="-142" cy="66" r="11" fill="#f5c542" ${st(5)}/>
 <path d="M-140 -10 C-146 -130 -70 -166 0 -166 C70 -166 146 -130 140 -10 C138 110 70 156 0 156 C-70 156 -138 110 -140 -10Z" fill="${PSK}" ${st()}/>
 <path d="M-162 -6 C-196 -150 -92 -206 0 -202 C96 -206 196 -150 162 -6 C150 -76 120 -104 100 -122 C70 -104 20 -108 0 -128 C-20 -108 -70 -104 -100 -122 C-120 -104 -150 -76 -162 -6Z" fill="${K}" ${st()}/>
 <path d="M0 -202 V-128" stroke="${PSK}" stroke-width="10" stroke-linecap="round"/><path d="M-90 -150 Q-60 -180 -20 -186 M20 -186 Q62 -180 92 -148" fill="none" stroke="#5b3d38" stroke-width="12" stroke-linecap="round"/>
 <path d="M-136 -20 C-146 40 -140 120 -134 150 M136 -20 C146 40 140 120 134 150" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/>
 <circle cx="0" cy="-108" r="14" fill="#d8343f" ${st(4)}/>
 ${eye(-60,-1)}${eye(60,1)}<path d="${br[0]}" fill="none" ${st(13)}/><path d="${br[1]}" fill="none" ${st(13)}/>
 <path d="M-12 52 Q0 38 12 52 Q14 66 0 66 Q-14 66 -12 52Z" fill="${PSK2}" ${st(5)}/>
 <circle cx="-100" cy="70" r="26" fill="#f39e96" opacity=".85"/><circle cx="100" cy="70" r="26" fill="#f39e96" opacity=".85"/>${mo}
 ${m=='shocked'||m=='scream'||m=='worry'?`<path d="M184 -90 q26 34 0 44 q-26 -10 0 -44z" fill="#7fd0f2" ${st(5)}/>`:''}`}
function pinky(o){const L=o.L||[-130,150],R=o.R||[130,150],TS='#2f5f5a';
 const arm=(s,h)=>{const ex=s*Math.max(150,Math.abs(h[0])*.8+24),ey=mix(30,h[1],.5)+16,mx=mix(s*88,ex,.5),my=mix(24,ey,.5);return limb(`M${s*88} 24 Q${ex} ${ey} ${h[0]} ${h[1]}`,34,PSK)+limb(`M${s*88} 24 L${mx} ${my}`,44,TS)+`<circle cx="${h[0]}" cy="${h[1]}" r="22" fill="${PSK}" ${st()}/>`};
 const legs=o.legs===0?'':`<path d="M-26 190 V318 M26 190 V318" stroke="${K}" stroke-width="44"/><path d="M-26 190 V318 M26 190 V318" stroke="#5b7fb5" stroke-width="30"/><path d="M-66 330 q4 -30 40 -22 q14 4 10 22z M66 330 q-4 -30 -40 -22 q-14 4 -10 22z" fill="#d8343f" ${st()}/>`;
 return `<g transform="translate(0,-330)">${legs}${o.front?'':arm(-1,L)+arm(1,R)}
 <path d="M-90 0 C-110 70 -104 140 -96 196 H96 C104 140 110 70 90 0 C50 -14 -50 -14 -90 0Z" fill="${TS}" ${st()}/><path d="M-24 -4 Q0 22 24 -4" fill="none" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/>
 ${o.front?arm(-1,L)+arm(1,R):''}<g transform="translate(0,-150) rotate(${o.tilt||0})">${PKH(o)}</g></g>`}
