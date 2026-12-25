// Draws in diagrams.net with the real mouse and keyboard. The page is only asked where a shape is on the screen.
const {sleep,TOP}=require('./lib.cjs'),fs=require('fs');
const ev=(s,f,a)=>s.page().evaluate(f,a);
const mv=(s,p,t=.6)=>s.X({o:'move',x:p[0]*s.dsf,y:(p[1]+TOP)*s.dsf,t});
const drag=(s,p,t=.7)=>s.X({o:'drag',x:p[0]*s.dsf,y:(p[1]+TOP)*s.dsf,t});
const click=async(s,p,t)=>{await mv(s,p,t);await sleep(90);await s.X({o:'click'})};
const key=(s,k)=>s.X({o:'key',s:k}),type=(s,t,d=.05)=>s.X({o:'type',s:t,t:d});
// position of a point of the drawing, and of a shape by its label
const pt=(s,x,y)=>ev(s,([x,y])=>{const g=ui.editor.graph,v=g.view,r=g.container.getBoundingClientRect();return[(x+v.translate.x)*v.scale+r.x-g.container.scrollLeft,(y+v.translate.y)*v.scale+r.y-g.container.scrollTop]},[x,y]);
const cell=(s,l)=>ev(s,l=>{const g=ui.editor.graph,c=Object.values(g.model.cells).filter(c=>c.vertex&&String(c.value||'').replace(/<[^>]+>/g,'').startsWith(l)).pop();if(!c)return null;const t=g.view.getState(c),r=g.container.getBoundingClientRect(),q=g.container;return[t.x+r.x-q.scrollLeft,t.y+r.y-q.scrollTop,t.width,t.height]},l);
const mid=b=>[b[0]+b[2]/2,b[1]+b[3]/2];
// the shape in the list on the left, by its title
const item=(s,n)=>ev(s,n=>{const a=[...document.querySelectorAll('.geSidebarContainer .geSidebar a.geItem')].filter(e=>e.getBoundingClientRect().width);const e=typeof n=='number'?a[n]:a.find(e=>e.getAttribute('data-z')==n);const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]},n);
// drags a shape from the list, so that its upper left corner lands on x,y of the drawing
const put=async(s,n,x,y,t=.8,label)=>{await mv(s,await item(s,n),.45);await sleep(80);await drag(s,await pt(s,x,y),t);await sleep(160);if(label){await type(s,label,.045);await key(s,'Escape')}};
// connected copy below a shape: shortcut, label, then drag it to its place (x,y: middle)
const child=async(s,parent,label,x,y,o={})=>{if(!o.sel){await click(s,mid(await cell(s,parent)),.4);await sleep(120)}await key(s,'Alt_L+Shift_L+Down');await sleep(260);await type(s,label,.045);await key(s,'Escape');await sleep(120);if(o.at)await o.at();const c=mid(await cell(s,label));await mv(s,[c[0],c[1]+8],.35);const p=await pt(s,x,y+8);await drag(s,p,.55);await sleep(150)};
const frame=(s,L,pad=12,n)=>ev(s,([L,pad,n])=>{document.querySelectorAll('.zz').forEach(e=>e.remove());if(!L)return;const g=ui.editor.graph,R=g.container.getBoundingClientRect();let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const l of L){let r;if(typeof l=='string'){const k=Object.values(g.model.cells).filter(c=>c.vertex&&String(c.value||'').startsWith(l)).pop();const t=g.view.getState(k);r=[t.x,t.y,t.width,t.height]}else{const v=g.view;r=[(l[0]+v.translate.x)*v.scale,(l[1]+v.translate.y)*v.scale,l[2]*v.scale,l[3]*v.scale]}const x=r[0]+R.x-g.container.scrollLeft,y=r[1]+R.y-g.container.scrollTop;a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x+r[2]);d=Math.max(d,y+r[3])}const e=document.createElement('div');e.className='zz';e.style.cssText=`position:fixed;z-index:99999;pointer-events:none;left:${a-pad}px;top:${b-pad}px;width:${c-a+2*pad}px;height:${d-b+2*pad}px;border:4px solid #2F7DFF;border-radius:14px;box-shadow:0 0 0 6px rgba(47,125,255,.2)`;document.body.append(e)},[L,pad,n]);
// scrolls the drawing until y is near the top edge
const pan=(s,y,ms=900)=>ev(s,([y,ms])=>new Promise(r=>{const g=ui.editor.graph,c=g.container,v=g.view,a=c.scrollTop,b=(y+v.translate.y)*v.scale-14,t0=performance.now();(function f(){const p=Math.min(1,(performance.now()-t0)/ms),q=p*p*(3-2*p);c.scrollTop=a+(b-a)*q;p<1?requestAnimationFrame(f):r()})()}),[y,ms]);
const load=async(s,xml,{shapes=1,lib,x=0,y=0,z=1}={})=>{await s.page().waitForFunction(()=>window.ui&&ui.editor.graph&&document.querySelectorAll('.geSidebar a.geItem').length>5,{timeout:20000});await sleep(1200);await ev(s,([xml,shapes,lib])=>{const g=ui.editor.graph;ui.setPageVisible(false);if(ui.isFormatPanelVisible())ui.toggleFormatPanel(false);if(xml){ui.editor.setGraphXml(mxUtils.parseXml(xml).documentElement);ui.setPageVisible(false)}
  if(lib){const T=[...document.querySelectorAll('.geSidebarContainer .geTitle')];ui.closeLibrary(ui.scratchpad||{getHash:()=>'L.scratchpad'});ui.loadLibrary(new StorageLibrary(ui,lib,'.scratchpad'),true)}
  if(!shapes)ui.actions.get('toggleShapes')?.funct()},[xml,shapes,lib]);await sleep(900);await ev(s,([x,y,z])=>{const g=ui.editor.graph,v=g.view;g.zoomTo(z);g.container.scrollLeft=(x+v.translate.x)*v.scale;g.container.scrollTop=(y+v.translate.y)*v.scale},[x,y,z]);await sleep(500)};
const xml=s=>ev(s,()=>mxUtils.getXml(ui.editor.getGraphXml()));
module.exports={ev,mv,drag,click,key,type,pt,cell,mid,item,put,child,frame,pan,load,xml};
