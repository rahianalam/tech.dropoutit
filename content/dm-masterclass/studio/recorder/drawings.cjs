// The prepared drawings of lesson 2.7, as diagrams.net files: the page frame, the saved blocks, and the plan of the Online Learning Hub
let n=0;const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const B='rounded=0;whiteSpace=wrap;html=1;fontSize=16;strokeColor=#666666;fillColor=#FFFFFF;',G=B+'fillColor=#EDEDED;',BTN='rounded=1;arcSize=20;whiteSpace=wrap;html=1;fontSize=16;fontStyle=1;strokeColor=#333333;fillColor=#CFCFCF;',TX='text;html=1;align=left;verticalAlign=middle;whiteSpace=wrap;fontSize=16;',H=TX+'fontSize=20;fontStyle=1;',IMG='shape=mxgraph.mockup.graphics.simpleIcon;html=1;strokeColor=#666666;fillColor=#FFFFFF;fontSize=16;',O='ellipse;whiteSpace=wrap;html=1;fontSize=18;fontStyle=1;strokeColor=#333333;fillColor=#CFCFCF;';
const c=(v,st,x,y,w,h,id)=>`<mxCell id="${id||'k'+(++n)}" value="${esc(v)}" style="${st}" vertex="1" parent="1"><mxGeometry x="${x}" y="${y}" width="${w}" height="${h}" as="geometry"/></mxCell>`;
const model=L=>`<mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/>${L.join('')}</root></mxGraphModel>`;
const lines=(x,y,w,k=2)=>Array.from({length:k},(_,i)=>c('','rounded=1;arcSize=50;strokeColor=none;fillColor=#D9D9D9;',x,y+i*18,i==k-1?w*.65:w,8));
const cards=(L,w,h,y,d)=>L.flatMap((t,i)=>{const x=20+i*(w+20);return[c('',B,x,y,w,h),c(t,TX+'fontStyle=1;',x+14,y+8,w-28,30),...lines(x+14,y+50,w-28,d||2)]});
const BL={
 services:[150,[c('Our services',H,20,0,400,34),...cards(['SEO Services','Website Design','Google Ads','Meta Ads'],225,100,44)]],
 why:[140,[c('Why choose us?',H,20,0,400,34),...cards(['One contact person','Clear reports','Your accounts'],306,90,44)]],
 cases:[190,[c('Case studies',H,20,0,400,34),...[0,1,2].map(i=>c('',IMG,20+i*326,44,306,100)),...['A restaurant','A repair company','A plant shop'].map((t,i)=>c(t,TX,20+i*326,148,306,30))]],
 testimonials:[130,[c('Testimonials (only genuine ones)',H,20,0,600,34),...[0,1].flatMap(i=>[c('',B,20+i*490,44,470,76),c('“ ”',TX+'fontSize=26;',34+i*490,54,40,50),...lines(90+i*490,64,370)])]],
 process:[120,[c('How it works',H,20,0,400,34),...['Free audit','Plan','Work and report'].flatMap((t,i)=>[c(i+1,O,20+i*326,48,56,56),c(t,TX+'fontStyle=1;',90+i*326,58,220,36)])]],
 faq:[190,[c('Your questions',H,20,0,400,34),...['Is the audit really free?','How long does it take?','What do I need to prepare?'].map((t,i)=>c('+   '+t,B+'align=left;spacingLeft=16;',20,44+i*46,960,40))]],
 final:[120,[c('',G,0,0,1000,120),c('Find out what your website can do better',H+'align=center;',200,12,600,34),c('Get a free audit',BTN,400,56,200,48)]],
 footer:[70,[c('Footer: contact details, privacy policy, legal information',G,0,0,1000,70)]]};
const lib=k=>`<mxlibrary>${JSON.stringify(Object.entries(k=='image'?{image:[250,[c('',IMG,0,0,420,250)]]}:BL).map(([k,[h,L]])=>({xml:model(L),w:k=='image'?420:1000,h,aspect:'fixed',title:k}))).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}</mxlibrary>`;
const FR='rounded=0;html=1;strokeColor=#333333;strokeWidth=2;fillColor=#FFFFFF;locked=1;movable=0;resizable=0;rotatable=0;deletable=0;connectable=0;container=0;';
const page=()=>model([c('',FR,0,0,1000,1720,'frame')]);
// a small tree: [label, middle x, y, children]
const tree=(T,w=150,h=60)=>{const L=[];const go=(t,p)=>{const id='t'+(++n);L.push(c(t[0],'rounded=1;whiteSpace=wrap;html=1;fontSize=16;'+(t[4]||''),t[1]-w/2,t[2],w,h,id));if(p)L.push(`<mxCell id="e${id}" style="edgeStyle=elbowEdgeStyle;elbow=vertical;html=1;rounded=0;" edge="1" parent="1" source="${p}" target="${id}"><mxGeometry relative="1" as="geometry"/></mxCell>`);(t[3]||[]).forEach(k=>go(k,id))};go(T);return L};
const BLUE='fillColor=#dae8fc;strokeColor=#6c8ebf;',STR='fillColor=#0050ef;strokeColor=#001DBC;fontColor=#ffffff;fontStyle=1;';
const hubMap=()=>model(tree(['Home',700,20,[['About',110,220],['Courses',400,220,[['Digital Marketing',200,420],['Web Design',400,420]]],['Instructors',690,220],['Resources',890,220],['FAQs',1090,220],['Contact',1290,220]]]));
const S=(x0,w,L)=>{let y=0;const o=[];for(const[h,f]of L){o.push(...f(x0,y,w));y+=h}return[c('',FR,x0,0,w,y+4),...o]};
const hubPages=()=>{const m=16;const two=(t,h=30)=>(x,y,w)=>c(t,H+'fontSize=17;',x+m,y+4,w-2*m,h);
 const L=S(0,640,[[44,(x,y,w)=>[c('Logo',B,x+m,y+8,70,28),c('About   Courses   Instructors   Resources   FAQs   Contact',TX+'fontSize=14;align=right;',x+110,y+8,w-126,28)]],
 [136,(x,y,w)=>[c('Learn with real projects',H+'fontSize=22;',x+m,y+8,340,34),...lines(x+m,y+52,300),c('Find your course',BTN,x+m,y+88,170,38),c('',IMG,x+400,y+8,w-416,118)]],
 [118,(x,y,w)=>[two('Popular courses')(x,y,w),...[0,1,2].flatMap(i=>[c('',IMG,x+m+i*206,y+38,196,46),c(['Digital Marketing','Web Design','Data Basics'][i],TX+'fontSize=14;',x+m+i*206,y+86,196,24)])]],
 [84,(x,y,w)=>[two('Our instructors')(x,y,w),...[0,1,2,3].flatMap(i=>[c('',O,x+m+i*154,y+38,38,38),...lines(x+m+46+i*154,y+48,84)])]],
 [104,(x,y,w)=>[two('Frequently asked questions')(x,y,w),...[0,1].map(i=>c('+',B+'align=left;spacingLeft=12;',x+m,y+38+i*31,w-2*m,27))]]]);
 const R=S(700,640,[[118,(x,y,w)=>[c('Plan and run your first campaign',H+'fontSize=20;',x+m,y+8,370,32),...lines(x+m,y+48,320),c('Enrol in this course',BTN,x+m,y+76,190,36),c('',IMG,x+430,y+8,w-446,102)]],
 [80,(x,y,w)=>[two('Learning outcomes')(x,y,w),...[0,1,2].flatMap(i=>[c('✓',B,x+m+i*206,y+40,28,28),...lines(x+m+38+i*206,y+46,150)])]],
 [106,(x,y,w)=>[two('Curriculum')(x,y,w),...['Weeks 1 to 4','Weeks 5 to 8'].map((t,i)=>c('+   '+t,B+'align=left;spacingLeft=12;fontSize=14;',x+m,y+38+i*32,w-2*m,28))]],
 [64,(x,y,w)=>[c('',O,x+m,y+10,44,44),c('Your instructor',H+'fontSize=17;',x+m+58,y+4,300,28),...lines(x+m+58,y+36,330)]],
 [64,(x,y,w)=>[c('Testimonials: only genuine ones',B+'dashed=1;',x+m,y+6,w-2*m,48)]],
 [54,(x,y,w)=>[c('',G,x+1,y,w-2,55),c('Enrol in this course',BTN,x+w/2-100,y+9,200,36)]]]);
 return model([...L,...R])};
module.exports={lib,page,hubMap,hubPages};
