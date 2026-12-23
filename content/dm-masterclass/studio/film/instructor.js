// One illustrated presenter, reused unchanged in every instructor shot.
let UID=0;
const INS=(x,y,w)=>{UID++;return `<svg class="ins abs" viewBox="0 0 700 860" style="left:${x}px;top:${y}px;width:${w}px;height:${w*860/700}px;overflow:visible">
<defs>
<linearGradient id="sk" x1="0" x2="1" y1="0" y2=".25"><stop offset="0" stop-color="#C98F68"/><stop offset=".45" stop-color="#D9A17A"/><stop offset="1" stop-color="#B4774F"/></linearGradient>
<linearGradient id="nk" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#9A6240"/><stop offset="1" stop-color="#C48A63"/></linearGradient>
<linearGradient id="su" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#233F73"/><stop offset=".5" stop-color="#172E58"/><stop offset="1" stop-color="#0F2146"/></linearGradient>
<linearGradient id="lp" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#2C4C86"/><stop offset="1" stop-color="#1A3465"/></linearGradient>
<linearGradient id="ha" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#3A2A22"/><stop offset="1" stop-color="#17100D"/></linearGradient>
<linearGradient id="ti" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#4A90FF"/><stop offset="1" stop-color="#1F5AD0"/></linearGradient>
<radialGradient id="ch"><stop offset="0" stop-color="#C46F50" stop-opacity=".32"/><stop offset="1" stop-color="#C46F50" stop-opacity="0"/></radialGradient>
<clipPath id="fc"><path d="M232 250C228 130 290 92 352 92s124 40 120 158c-2 70-12 128-40 168-24 34-54 52-80 52s-56-18-80-52c-28-40-38-98-40-168z"/></clipPath>
</defs>
<g class="bd">
<path d="M40 870C44 720 70 640 150 606c62-26 118-40 136-66h132c18 26 74 40 136 66 80 34 106 114 110 264z" fill="url(#su)"/>
<path d="M40 870C44 720 70 640 150 606l30-12c-46 70-52 170-50 276z" fill="#0D1D3E" opacity=".4"/>
<path d="M286 520l66 150 66-150 30 32-70 318h-52l-70-318z" fill="#F7FAFF"/>
<path d="M286 540l66 134-20 196h-10L262 566z" fill="#DDE7F7"/>
<path d="M290 440h124v110c-10 44-40 76-62 92-22-16-52-48-62-92z" fill="url(#nk)"/>
<path d="M290 452c30 40 94 44 124 0v36c-34 36-92 34-124 0z" fill="#7E4C2F" opacity=".5"/>
<path d="M278 528l-22 34 58 88 38-24z" fill="#fff"/><path d="M426 528l22 34-58 88-38-24z" fill="#EEF4FF"/>
<path d="M352 626l-26 20 14 34-20 150 32 40 32-40-20-150 14-34z" fill="url(#ti)"/><path d="M340 680h24l3 18h-30z" fill="#174AB0"/>
<path d="M258 556l-70 40 26 74-34 22 150 178h6z" fill="url(#lp)"/><path d="M446 556l70 40-26 74 34 22-150 178h-6z" fill="#1C386C"/>
<path d="M258 556l78 314M446 556l-78 314" stroke="#0B1A3A" stroke-width="3" opacity=".5" fill="none"/>
</g>
<g class="hd">
<path d="M226 262c-26-14-34 10-26 46 6 30 20 52 38 46z" fill="#C0845C"/><path d="M478 262c26-14 34 10 26 46-6 30-20 52-38 46z" fill="#A96C46"/>
<path d="M232 250C228 130 290 92 352 92s124 40 120 158c-2 70-12 128-40 168-24 34-54 52-80 52s-56-18-80-52c-28-40-38-98-40-168z" fill="url(#sk)"/>
<g clip-path="url(#fc)">
<path d="M410 80c60 60 50 260 4 330-14 24-30 44-46 60h140V80z" fill="#8F5636" opacity=".22"/>
<path d="M228 330c14 60 34 92 60 96 12-34 38-42 64-42s52 8 64 42c26-4 46-36 60-96v160H228z" fill="#4A3024" opacity=".2"/>
<ellipse cx="282" cy="338" rx="44" ry="32" fill="url(#ch)"/><ellipse cx="424" cy="338" rx="44" ry="32" fill="url(#ch)"/>
</g>
<path d="M222 268c-14-70 0-140 44-172 48-36 130-40 176-2 46 36 54 104 40 174-10-24-12-52-22-78-40 4-92-6-128-34-20 26-56 44-86 48-10 18-14 42-24 64z" fill="url(#ha)"/>
<path d="M300 104c40-24 96-20 128 8" stroke="#6A5143" stroke-width="5" fill="none" opacity=".5" stroke-linecap="round"/>
<g class="br"><path d="M262 244c18-14 44-16 62-7" stroke="#2A1B14" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M380 237c18-9 44-7 62 7" stroke="#2A1B14" stroke-width="10" fill="none" stroke-linecap="round"/></g>
<g class="ey"><g><path d="M266 280c12-18 44-18 56 0-12 14-44 14-56 0z" fill="#FBFDFF"/><path d="M382 280c12-18 44-18 56 0-12 14-44 14-56 0z" fill="#F3F7FC"/>
<g class="pu"><circle cx="294" cy="278" r="11.5" fill="#4B2E1E"/><circle cx="294" cy="278" r="5.5" fill="#120A06"/><circle cx="298" cy="274" r="3" fill="#fff"/><circle cx="410" cy="278" r="11.5" fill="#4B2E1E"/><circle cx="410" cy="278" r="5.5" fill="#120A06"/><circle cx="414" cy="274" r="3" fill="#fff"/></g>
<path d="M264 281c12-21 48-21 60 0M380 281c12-21 48-21 60 0" stroke="#2A1B14" stroke-width="5" fill="none" stroke-linecap="round"/></g></g>
<g class="li"><path d="M264 281c12-21 48-21 60 0 -12 15-48 15-60 0z" fill="#C98F68"/><path d="M380 281c12-21 48-21 60 0-12 15-48 15-60 0z" fill="#BE845D"/><path d="M265 283c14 9 44 9 58 0M381 283c14 9 44 9 58 0" stroke="#2A1B14" stroke-width="4.5" fill="none" stroke-linecap="round"/></g>
<path d="M356 272c4 30 14 48 14 60 0 12-12 15-22 14-8 0-16-3-18-8" stroke="#8F5636" stroke-width="5" fill="none" stroke-linecap="round" opacity=".75"/>
<g class="mo"></g>
<path d="M336 442c10 4 22 4 32 0" stroke="#8F5636" stroke-width="4" fill="none" stroke-linecap="round" opacity=".5"/>
</g></svg>`.replace(/id="(\w+)"/g,(m,a)=>`id="${a}_${UID}"`).replace(/url\(#(\w+)\)/g,(m,a)=>`url(#${a}_${UID})`)};
function instr(e){
  const q=s=>e.querySelector(s),hd=q('.hd'),bd=q('.bd'),mo=q('.mo'),li=q('.li'),br=q('.br'),pu=q('.pu');
  const bl=[];let b=1.2;let r=7;while(b<1100){r=(r*73+31)%101;b+=2.4+r/101*2.8;bl.push(b)}
  return t=>{
    const i=Math.min(TL.op.length-1,Math.round(t*TL.fps));let o=TL.op[i]||0,w=TL.wd[i]||.4;
    const sp=TL.op.slice(Math.max(0,i-12),i+12).reduce((a,c)=>a+c,0)/24;
    const rot=1.5*Math.sin(t*.83)+1.0*Math.sin(t*1.9+1)*Math.min(1,sp*3),dy=2.5*Math.sin(t*1.35)+4*sp*Math.sin(t*3.1);
    hd.setAttribute('transform',`translate(${(3*Math.sin(t*.6)).toFixed(2)} ${dy.toFixed(2)}) rotate(${rot.toFixed(3)} 352 470)`);
    bd.setAttribute('transform',`translate(0 ${(2.5*Math.sin(t*1.35-.4)).toFixed(2)})`);
    const c=bl.some(x=>t>=x&&t<x+.13);li.style.display=c?'':'none';
    br.setAttribute('transform',`translate(0 ${(-5*Math.max(0,Math.sin(t*.9+2))*Math.min(1,sp*4)).toFixed(2)})`);
    pu.setAttribute('transform',`translate(${(1.8*Math.sin(t*.47)).toFixed(2)} 0)`);
    const W=30+12*w-8*(1-w)*o,H=o*25,y=388;
    mo.innerHTML=H<2.2?`<path d="M${352-W} ${y-2}q${W} ${19} ${2*W} 0" stroke="#7A3B2B" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M${352-W*.6} ${y+13}q${W*.6} 8 ${W*1.2} 0" stroke="#A8664A" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>`
    :`<path d="M${352-W} ${y}Q352 ${y-8-H*.45} ${352+W} ${y}Q352 ${y+10+H*1.55} ${352-W} ${y}z" fill="#4A1712" stroke="#A65443" stroke-width="7" stroke-linejoin="round"/><path d="M${352-W*.72} ${y-1-H*.06}Q352 ${y-5-H*.28} ${352+W*.72} ${y-1-H*.06}L${352+W*.6} ${y+Math.min(7,H*.3)}Q352 ${y+Math.min(9,H*.35)} ${352-W*.6} ${y+Math.min(7,H*.3)}z" fill="#FBFBFF"/>`;
  }}
