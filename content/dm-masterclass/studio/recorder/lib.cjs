// Records a real Chrome window on a virtual screen, while a scenario moves the pointer at the cue times of the lesson.
const {chromium}=require('playwright'),{spawn,execSync}=require('child_process'),fs=require('fs'),path=require('path');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const TOP=87; // height of Chrome's own tabs and address bar, in CSS pixels
async function open(n,{w=1920,h=896,dsf=1.5,home,dev,prefs,url='about:blank',px,py,args=[]}={}){
  const D=':'+n,port=9300+n,prof=`/tmp/rec/prof${n}`; execSync(`rm -rf ${prof}; mkdir -p ${prof}/Default`);
  if(dev)fs.writeFileSync(prof+'/Default/Preferences',JSON.stringify({devtools:{preferences:dev},browser:{has_seen_welcome_page:true}}));
  if(prefs)fs.writeFileSync(prof+'/Default/Preferences',JSON.stringify({...prefs,...(dev?{devtools:{preferences:dev}}:{}),browser:{has_seen_welcome_page:true}}));
  const kids=[];process.on('exit',()=>kids.forEach(k=>k.kill())); const sp=(c,a,o={})=>{const p=spawn(c,a,o);kids.push(p);return p};
  sp('Xvfb',[D,'-screen','0',`${w}x${h}x24`,'-nolisten','tcp'],{stdio:'ignore'}); await sleep(700);
  const env={...process.env,DISPLAY:D,XCURSOR_SIZE:'40',HOME:'/tmp/rec/home'};
  sp('/opt/pw-browsers/chromium',['--no-sandbox','--no-first-run','--no-default-browser-check','--test-type','--disable-infobars','--allow-browser-signin=false','--disable-background-networking','--disable-component-update','--disable-features=Translate,MediaRouter,OptimizationHints','--proxy-server=direct://','--host-resolver-rules=MAP *.example 127.0.0.1',`--user-data-dir=${prof}`,'--window-position=0,0',`--window-size=${Math.round(w/dsf)},${Math.round(h/dsf)}`,`--force-device-scale-factor=${dsf}`,`--remote-debugging-port=${port}`,...args,url],{env,stdio:'ignore'});
  let b; for(let i=0;i<40&&!b;i++){await sleep(300);b=await chromium.connectOverCDP(`http://127.0.0.1:${port}`).catch(()=>null)}
  const x=sp('python3',[path.join(__dirname,'x.py'),D,px||w*.62,py||h*.6],{stdio:['pipe','pipe','inherit']}); let q=[]; x.on('exit',k=>{if(k){console.log('pointer program stopped');process.exit(1)}}); x.stdout.on('data',s=>{for(const _ of String(s).trim().split('\n'))q.shift()?.()});
  const X=c=>new Promise(r=>{q.push(r);x.stdin.write(JSON.stringify(c)+'\n')});
  const S={w,h,dsf,D,port,b,X,ctx:b.contexts()[0]};
  S.page=()=>S.ctx.pages().filter(p=>!p.url().startsWith('devtools')).slice(-1)[0];
  S.box=async(sel,p=S.page())=>{const r=await p.evaluate(s=>{const e=typeof s=='string'?[...document.querySelectorAll(s)][0]:0;if(!e)return null;const r=e.getBoundingClientRect();return[r.x,r.y,r.width,r.height]},sel);if(!r)throw Error('no element '+sel);return r};
  S.to=async(sel,t=.7,fx=.5,fy=.5)=>{const r=await S.box(sel);await X({o:'move',x:(r[0]+r[2]*fx)*dsf,y:(r[1]+r[3]*fy+TOP)*dsf,t})};
  S.click=async(sel,t,fx,fy)=>{await S.to(sel,t,fx,fy);await sleep(130);await X({o:'click'})};
  S.scroll=async(y,ms=900,ax='y')=>S.page().evaluate(([y,ms,ax])=>new Promise(r=>{const g=document.scrollingElement,k=ax=='y'?'scrollTop':'scrollLeft';if(typeof y=='string'){const e=document.querySelector(y),b=e.getBoundingClientRect();y=Math.max(0,g.scrollTop+b.top-Math.max(24,(innerHeight-b.height)/2))}const a=g[k],t0=performance.now();(function f(){const p=Math.min(1,(performance.now()-t0)/ms),q=p*p*(3-2*p);g[k]=a+(y-a)*q;p<1?requestAnimationFrame(f):r()})()}),[y,ms,ax]);
  // blue frame around an element, with an optional number
  S.mark=async(sel,n,pad=8)=>S.page().evaluate(([s,n,pad])=>{document.querySelectorAll('.zz').forEach(e=>e.remove());if(!s)return;const e=document.querySelector(s),r=e.getBoundingClientRect(),d=document.createElement('div');d.className='zz';d.style.cssText=`position:absolute;z-index:999999;pointer-events:none;left:${r.x+scrollX-pad}px;top:${r.y+scrollY-pad}px;width:${Math.min(r.width+pad*2,document.documentElement.clientWidth-r.x+pad-2)}px;height:${r.height+pad*2}px;border:4px solid #2F7DFF;border-radius:14px;box-shadow:0 0 0 6px rgba(47,125,255,.22);animation:zzz .35s`;if(n)d.innerHTML=`<span style="position:absolute;left:-20px;top:-20px;width:42px;height:42px;border-radius:50%;background:#2F7DFF;color:#fff;font:800 22px/42px Inter;text-align:center">${n}</span>`;const st=document.createElement('style');st.textContent='@keyframes zzz{from{opacity:0;transform:scale(1.06)}}';d.append(st);document.body.append(d);d.style.animation='none';const q=d.getBoundingClientRect(),g=e.getBoundingClientRect();d.style.left=parseFloat(d.style.left)+g.x-pad-q.x+'px';d.style.top=parseFloat(d.style.top)+g.y-pad-q.y+'px';d.style.animation='zzz .35s'},[sel,n,pad]);
  // the same for a Playwright locator, also inside a frame
  S.lto=async(l,t=.7,fx=.5,fy=.5)=>{const r=await l.first().boundingBox({timeout:4000});await X({o:'move',x:(r.x+r.width*fx)*dsf,y:(r.y+r.height*fy+TOP)*dsf,t})};
  S.lclick=async(l,t,fx,fy)=>{await S.lto(l,t,fx,fy);await sleep(130);await X({o:'click'})};
  S.go=async u=>{await S.page().goto(u,{waitUntil:'load'}).catch(e=>console.log('goto',e.message.split('\n')[0]));await S.page().evaluate(()=>{window.zzSeen=1}).catch(()=>{})};
  S.shot=f=>execSync(`ffmpeg -v error -y -f x11grab -video_size ${w}x${h} -i ${D} -frames:v 1 ${f}`);
  S.record=async(file,dur,run)=>{ // run(at): at(t) waits until second t of the clip
    const ff=spawn('ffmpeg',['-y','-f','x11grab','-framerate','30','-video_size',`${w}x${h}`,'-draw_mouse','1','-i',D,'-c:v','libx264','-preset','ultrafast','-crf','10','-pix_fmt','yuv444p',file+'.mkv'],{stdio:['pipe','ignore','pipe']});let log='',st;
    ff.stderr.on('data',s=>{log+=s;const m=/start: ([\d.]+)/.exec(log);if(m)st=+m[1]});while(!st)await sleep(20);await sleep(900);
    const T0=Date.now()/1000+.3,at=async t=>{const d=T0+t-Date.now()/1000;if(d>0)await sleep(d*1000);else if(d<-.6)console.log(`  late ${(-d).toFixed(1)}s at ${t.toFixed(1)} in ${path.basename(file)}`)};
    try{await run(at)}catch(e){console.log('  FAILED',path.basename(file),e.message.split('\n')[0])} await at(dur+1.4);ff.stdin.write('q');await new Promise(r=>ff.on('close',r));
    execSync(`rm -rf ${file}; mkdir -p ${file}; ffmpeg -v error -ss ${(T0-st).toFixed(3)} -i ${file}.mkv -t ${(dur+1.2).toFixed(3)} -r 30 -q:v 2 -pix_fmt yuvj420p ${file}/%05d.jpg; rm ${file}.mkv`)};
  // the developer tools are a web page, too: find things in them by their text or label
  S.dt=async(f,arg)=>{const T=(await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t=>t.url.startsWith('devtools://'));if(!T)throw Error('no devtools');const ws=new WebSocket(T.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);ws.send(JSON.stringify({id:1,method:'Runtime.evaluate',params:{expression:`(${deep});(${f})(${JSON.stringify(arg??null)})`,returnByValue:true,awaitPromise:true}}));const m=await new Promise(r=>ws.onmessage=e=>{const d=JSON.parse(e.data);if(d.id==1)r(d)});ws.close();if(m.result.exceptionDetails)throw Error(JSON.stringify(m.result.exceptionDetails).slice(0,300));return m.result.result.value};
  S.dtBox=t=>S.dt(`t=>{const L=deepAll(document).filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&((e.getAttribute&&(e.getAttribute('aria-label')||e.title)==t)||(e.childElementCount==0&&e.textContent.trim()==t))});if(!L.length)return null;const r=L[L.length-1].getBoundingClientRect();return[r.x,r.y,r.width,r.height]}`,t);
  S.close=async()=>{await b.close().catch(()=>{});for(const k of kids)k.kill();await sleep(300)};
  return S}
const deep=`globalThis.deepAll=(root,o=[])=>{for(const e of root.querySelectorAll('*')){o.push(e);if(e.shadowRoot)deepAll(e.shadowRoot,o)}return o}`;
module.exports={open,sleep,TOP};
