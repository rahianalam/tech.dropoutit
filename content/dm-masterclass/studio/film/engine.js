const cl=x=>x<0?0:x>1?1:x, eo=x=>1-Math.pow(1-cl(x),3), eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}, lerp=(a,b,x)=>a+(b-a)*x;
const back=x=>{x=cl(x);const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const ic=(n,s=64,c='',st='')=>`<span class="ic ${c}" style="width:${s}px;height:${s}px;${st}">${sv(n)}</span>`;
const sv=(n,s,w=2)=>ICONS[n].replace('<svg',`<svg ${s?`style="width:${s}px;height:${s}px;flex:none"`:''}`).replace('stroke-width="2"',`stroke-width="${w}"`);
const ph=(n,x='',cls='')=>`<div class="ph ${cls}" style="background-image:url(${IMG[n]});${x}"></div>`;
const V={}; // shot builders: V[id]=()=>({html,cls,upd})
const live=[];
let PEND=[]; // pictures of a screen recording that must be decoded before the frame is taken
const PHO=/data-kb/;
// a translated lesson swaps the text on screen by its bn.txt; anything not listed there is reported and stays as it is
const MISS=new Set();
function trans(d,id){const w=document.createTreeWalker(d,4);while(w.nextNode()){const n=w.currentNode,k=n.data.replace(/\s+/g,' ').trim();if(!/[A-Za-z]/.test(k)||n.parentElement.closest('style'))continue;const v=BN[id+'|'+k]??BN[k];if(v===undefined)MISS.add(k);else n.data=n.data.replace(n.data.trim(),()=>v)}}
function mk(s,i){
  const v=V[s.id](s), d=document.createElement('div'); d.className='shot '+(v.cls||'dark grid'); d.innerHTML=v.html; if(BN)trans(d,s.id); document.getElementById('stage').append(d);
  const C=x=>{if(x==null)return null;if(x<0)return s.a;const n=s.c.length,f=Math.floor(x);const a=f<n?s.c[f]:s.b,b=f+1<n?s.c[f+1]:s.b;return a+(b-a)*(x-f)};
  const an=[...d.querySelectorAll('[data-c],[data-o]')].map(e=>{const D=e.dataset;return{e,t:D.c!=null?C(+D.c)+(+(D.d||0)):-1e9,o:D.o!=null?C(+D.o)+(+(D.od||0)):1e9,a:D.a||'up',L:D.a=='draw'?(e.getTotalLength?e.getTotalLength():0):0,du:+(D.u||.65)}});
  an.forEach(a=>{if(a.L){a.e.style.strokeDasharray=a.L}});
  const hl=[...d.querySelectorAll('[data-h]')].map(e=>{const[x,y]=e.dataset.h.split(',');return{e,x:C(+x),y:y===undefined||y===''?1e9:C(+y)}});
  const kb=[...d.querySelectorAll('[data-k]')].map(e=>{const[a,b,x,y,z]=e.dataset.k.split(',').map(Number);return{e,a:C(a),b:C(b),x:x||0,y:y||0,z:z||1.1}});
  const ins=[...d.querySelectorAll('.ins')].map(instr);
  let last={};
  return{s,d,C,on:false,light:(v.cls||'').includes('light'),upd(t){
    for(const a of an){const p=(t-a.t)/a.du,q=(t-a.o)/.45;let op=cl(p*1.4)*(1-cl(q)),tr='';const r=1-eo(p);
      if(a.a=='up')tr=`translateY(${(r*46).toFixed(2)}px)`;else if(a.a=='left')tr=`translateX(${(-r*80).toFixed(2)}px)`;else if(a.a=='right')tr=`translateX(${(r*80).toFixed(2)}px)`;
      else if(a.a=='pop'){tr=`scale(${(.6+.4*back(p)).toFixed(4)})`}else if(a.a=='grow'){a.e.style.transformOrigin='0 50%';tr=`scaleX(${eo(p).toFixed(4)})`}else if(a.a=='growy'){a.e.style.transformOrigin='50% 100%';tr=`scaleY(${eo(p).toFixed(4)})`}
      else if(a.a=='wipe'){a.e.style.clipPath=`inset(-20% ${(100*(1-eio(p))).toFixed(2)}% -20% -2%)`;op=(p>0?1:0)*(1-cl(q))}
      if(a.a=='draw'){a.e.style.strokeDashoffset=(a.L*(1-eio(p))).toFixed(2);op=(p>0?1:0)*(1-cl(q))}else a.e.style.transform=tr;
      a.e.style.opacity=op.toFixed(3);a.e.style.visibility=op<=0?'hidden':'visible'}
    for(const h of hl)h.e.style.setProperty('--p',(eo((t-h.x)/.5)*(1-eo((t-h.y)/.5))).toFixed(3));
    for(const k of kb){const p=(t-k.a+.8)/(k.b-k.a+1.6);const q=lerp(1.03,k.z,cl(p));k.e.style.transform=`translate(${(k.x*(p-.5)).toFixed(2)}px,${(k.y*(p-.5)).toFixed(2)}px) scale(${q.toFixed(5)})`}
    for(const f of ins)f(t);
    if(v.upd)v.upd(t,d,C,s)}}
}
let shots=[],cur;
function init(){shots=TL.shots.map(mk);const c=document.getElementById('card');
}
const NAMES=['',...LES.names];
let cardKey=null,subKey=null;
const X=.55;
function seek(t){
  PEND=[];
  let light=false;
  shots.forEach((o,i)=>{const cd=TL.cards.find(c=>Math.abs(c[1]-o.s.a)<.05);const a=o.s.a-(cd?1.2:0),nx=shots[i+1],b=o.s.b+((nx&&!TL.cards.find(c=>Math.abs(c[0]-o.s.b)<.05))?X:.9);
    const on=t>=a&&t<b+.02;if(on!=o.on){o.d.style.display=on?'block':'none';o.on=on}
    if(on){const f=i==0||cd?1:eio((t-o.s.a)/X);o.d.style.opacity=f.toFixed(3);o.upd(t);if(f>.5)light=o.light}});
  const top=document.getElementById('top');top.className=light?'l':'';
  const sc=(TL.shots.filter(s=>s.a<=t).pop()||TL.shots[0]);
  const cd=TL.cards.find(c=>t>=c[0]&&t<c[1]);
  top.style.opacity=(t<TL.shots[3].a||cd||t>TL.T-13.4||sc.id.startsWith('r_'))?0:1;
  document.getElementById('t2').textContent=NAMES[sc.sc];
  const K=document.getElementById('card');
  if(cd){K.style.display='block';if(cardKey!=cd[2]){cardKey=cd[2];K.innerHTML=`<div class="fill dark grid"><div class="abs num" id="kn" style="right:90px;top:250px;font-size:760px;color:rgba(143,188,255,.09)">${cd[2]}</div><div class="abs" style="left:170px;top:400px"><div class="k" id="kk">${LES.part?LES.part.replace('{}',cd[2]).replace('{}',LES.names.length):`Part ${cd[2]} of ${LES.names.length}`}</div><div id="kl" style="width:150px;height:8px;border-radius:4px;background:var(--blue);margin:28px 0 36px"></div><h1 id="kt" style="font-size:104px;max-width:1350px">${NAMES[cd[2]]}</h1></div></div>`}
    const u=t-cd[0],o=cd[1]-t;const g=id=>document.getElementById(id).style;
    K.style.clipPath=u<.7?`inset(0 ${(100*(1-eio(u/.7))).toFixed(2)}% 0 0)`:o<.7?`inset(0 0 0 ${(100*(1-eio(o/.7))).toFixed(2)}%)`:'none';
    g('kk').opacity=cl((u-.5)/.4);g('kl').transform=`scaleX(${eo((u-.6)/.8)})`;g('kl').transformOrigin='0 0';g('kt').opacity=cl((u-.7)/.5);g('kt').transform=`translateY(${40*(1-eo((u-.7)/.7))}px)`;g('kn').transform=`translateX(${-30*u}px)`;
  }else K.style.display='none';
  const sb=TL.subs.find(s=>t>=s[0]-.05&&t<s[1]);const kx=sb?sb[2]:'';if(kx!==subKey){subKey=kx;document.getElementById('subs').innerHTML=kx?`<div></div>`:'';if(kx)document.querySelector('#subs div').textContent=kx}
  document.getElementById('prog').style.transform=`scaleX(${(t/TL.T).toFixed(5)})`;
  return Promise.all(PEND).then(()=>{});
}
