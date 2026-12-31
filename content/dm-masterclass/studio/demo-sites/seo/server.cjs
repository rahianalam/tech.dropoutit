// Practice websites of lesson 3.1, served on this computer only. Every host ends in .example, so none of them can be a real website.
// Usage: node ../server.cjs & HTTPS_PORT=443 node server.cjs      (other hosts are passed on to ../server.cjs on port 8443)
const https=require('https'),fs=require('fs'),path=require('path'),D=path.join(__dirname,'..');
const css=c=>`:root{--c:${c}}*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,Arial,sans-serif;color:#13213c;background:#fff;font-size:18px;line-height:1.55}a{color:inherit;text-decoration:none}img{display:block;max-width:100%}h1,h2,h3{font-family:'Inter Display',Inter,sans-serif;line-height:1.12;letter-spacing:-.015em}
.w{max-width:1120px;margin:0 auto;padding:0 32px}header{border-bottom:1px solid #e3e9f4}header .w{display:flex;align-items:center;height:68px;gap:28px;font-weight:600;font-size:17px}.logo{font-weight:800;font-size:22px;margin-right:auto;display:flex;align-items:center;gap:10px}.logo i{width:26px;height:26px;border-radius:8px;background:var(--c)}
.b{display:inline-block;background:var(--c);color:#fff;font-weight:700;border-radius:10px;padding:14px 26px;font-size:18px;border:0;font-family:inherit;cursor:pointer}.g{display:grid;gap:24px}.g3{grid-template-columns:repeat(3,1fr)}.g2{grid-template-columns:1fr 1fr}.card{border:1px solid #dfe6f3;border-radius:16px;padding:24px;background:#fff}
section{padding:40px 0}h1{font-size:46px}h2{font-size:32px;margin-bottom:18px}h3{font-size:22px;margin-bottom:8px}.m{color:#51607e}.t{background:color-mix(in srgb,var(--c) 8%,#fff)}main p{margin-bottom:14px}article{max-width:820px}article h2{margin-top:28px}
input{width:100%;border:2px solid #cbd6ea;border-radius:10px;padding:12px 14px;font:inherit;margin:6px 0 14px}label{font-weight:600}footer{background:#0b1730;color:#c9d6ef;padding:28px 0;font-size:16px}`;
const doc=(s,t,d,b,h='')=>`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${t}</title>
<meta name="description" content="${d}">
${h}<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='${encodeURIComponent(s.c)}'/></svg>">
<link rel="stylesheet" href="/style.css">
</head>
<body>
<header><div class="w"><a class="logo" href="/"><i></i>${s.n}</a>${s.nav.map(x=>`<a href="${x[0]}">${x[1]}</a>`).join('')}</div></header>
<main>
${b}
</main>
<footer><div class="w">${s.n} · fictional demonstration website</div></footer>
</body></html>`;
const im=(f,a,h=300)=>`<img src="/a/${f}.jpg" alt="${a}" width="560" height="${h}" style="width:100%;height:${h}px;object-fit:cover;border-radius:16px">`;
const hero=(t,p,l,b,f,a)=>`<section class="t"><div class="w g g2" style="align-items:center"><div>
<h1>${t}</h1>
<p class="m" style="font-size:20px;margin:14px 0 22px">${p}</p>
<a class="b" id="cta" href="${l}">${b}</a></div>
${im(f,a)}
</div></section>`;
const cards=L=>`<div class="g g3">${L.map(x=>`<a class="card" href="${x[0]}"><h3>${x[1]}</h3><p class="m" style="margin:0">${x[2]}</p></a>`).join('')}</div>`;
const art=(t,L)=>`<section><div class="w"><article><h1>${t}</h1>${L.map(x=>x[0]=='#'?`<h2>${x.slice(1)}</h2>`:`<p>${x}</p>`).join('\n')}</article></div></section>`;
const form=(t,b,L,ok)=>`<section class="t"><div class="w g g2" style="align-items:start"><div><h1>${t}</h1><p class="m" style="font-size:20px;margin:14px 0">We usually answer within one working day.</p>${im('talk','Two people talk to each other',260)}</div><form class="card" onsubmit="event.preventDefault();this.innerHTML='<div id=ok style=&quot;text-align:center;padding:70px 0&quot;><div style=&quot;font-size:58px;color:var(--c)&quot;>✓</div><h2>Thank you!</h2><p class=m>${ok}</p></div>'">${L.map((x,i)=>`<label for="f${i}">${x}</label><input id="f${i}" autocomplete="off">`).join('')}<button class="b" id="send" style="width:100%">${b}</button></form></div></section>`;
// ---------- a school ----------
const hub={h:'learninghub.example',c:'#1f62de',n:'Online Learning Hub',nav:[['/courses/','Courses'],['/guides/','Guides'],['/about/','About us'],['/contact/','Contact']]};
hub.p={
'/':['Online Learning Hub: practical online courses','Practical online courses in digital marketing, SEO and web basics, with real projects.',hero('Learn with real projects','Practical online courses for students, graduates and professionals.','/courses/','Find your course','students','Students learn together')+`<section><div class="w"><h2>Start here</h2>${cards([['/courses/digital-marketing/','Digital marketing course','Eight weeks, one real project'],['/courses/seo/','SEO course for beginners','Four weeks, step by step'],['/guides/what-is-seo/','What is SEO?','A simple guide for beginners']])}</div></section>`],
'/courses/':['Our online courses | Online Learning Hub','All our online courses at a glance: digital marketing, SEO and web basics.',`<section class="t"><div class="w"><h1>Our online courses</h1></div></section><section><div class="w">${cards([['/courses/digital-marketing/','Digital marketing course','Eight weeks, one real project'],['/courses/seo/','SEO course for beginners','Four weeks, step by step'],['/courses/web-basics/','Web basics','Build your first page']])}</div></section>`],
'/courses/digital-marketing/':['Online Digital Marketing Course with a Real Project | Online Learning Hub','Learn digital marketing online in eight weeks: strategy, SEO, content and analytics, with one real project.',hero('Online digital marketing course','Learn strategy, SEO, content and analytics in eight weeks, with one real project.','/contact/','Ask about this course','launch','A team plans a project')+`<section><div class="w"><h2>What you will learn</h2>${cards([['/courses/seo/','SEO','How people find your website'],['/guides/start-a-career/','Career','First steps as a marketer'],['/courses/web-basics/','Web basics','Build a landing page']])}</div></section>`],
'/courses/seo/':['SEO Course for Beginners | Online Learning Hub','A four-week online SEO course for beginners: search intent, content and technical basics.',hero('SEO course for beginners','Search intent, helpful content and technical basics, in four weeks.','/contact/','Ask about this course','desk','A desk with a laptop')],
'/courses/web-basics/':['Web Basics Course | Online Learning Hub','Build your first web page in four weeks.',hero('Web basics','Build your first page, and learn what HTML and CSS do.','/contact/','Ask about this course','library','A quiet library')],
'/guides/':['Free guides | Online Learning Hub','Free guides about SEO and digital marketing for beginners.',`<section class="t"><div class="w"><h1>Free guides</h1></div></section><section><div class="w">${cards([['/guides/what-is-seo/','What is SEO?','A simple guide for beginners'],['/guides/start-a-career/','Start a career in digital marketing','Skills, projects, first steps']])}</div></section>`],
'/guides/what-is-seo/':['What Is SEO? A Simple Guide for Beginners | Online Learning Hub','What is SEO, and how does it work? A simple explanation with examples.',art('What is SEO?',['SEO means search engine optimisation. It helps people to find useful pages in a search engine.','#How does a search engine work?','A search engine discovers a page, reads it, and stores information about it in an index. When somebody searches, it looks for relevant pages.','#Where should you begin?','Begin with the questions of your customers. If you want to learn it step by step, look at our <a href="/courses/seo/" style="color:var(--c);font-weight:700">SEO course for beginners</a>.'])],
'/guides/start-a-career/':['How to Start a Career in Digital Marketing | Online Learning Hub','Which skills do you need for a career in digital marketing? A guide for beginners.',art('How to start a career in digital marketing',['Employers want to see what you can do. A small, real project helps more than a long list of certificates.','#Which skills do you need?','Strategy, content, SEO and analytics are a good foundation. Our <a href="/courses/digital-marketing/" style="color:var(--c);font-weight:700">digital marketing course</a> covers all four.'])],
'/about/':['About us | Online Learning Hub','Who teaches at the Online Learning Hub?',hero('A small team of teachers','We teach online, and we answer every question.','/contact/','Ask us','meet','A team at a table')+'<div class="w"><p class="m" style="padding:24px 0">For our team: <a href="/internal/notes/">internal notes</a></p></div>'],
'/contact/':['Contact | Online Learning Hub','Ask a question about our courses.',form('Ask about a course','Send my question',['Your name','Your question'],'We have received your question.')+'<div class="w"><p class="m">Already sent? Then you will see our <a href="/thank-you/">thank-you page</a>. Our prices are on the page <a href="/prices/">prices</a>.</p></div>'],
'/thank-you/':['Thank you | Online Learning Hub','Thank you for your question.','<section><div class="w"><h1>Thank you!</h1><p>We have received your question about digital marketing.</p></div></section>','<meta name="robots" content="noindex">\n'],
'/prices/':['Course prices | Online Learning Hub','Prices of our online courses.',`<section class="t"><div class="w"><h1>Course prices</h1></div></section><section><div class="w" id="list"></div></section>
<script>
  // this list is written by JavaScript
  const courses = [['Digital marketing', '8 weeks', '£240'], ['SEO for beginners', '4 weeks', '£120'], ['Web basics', '4 weeks', '£90']];
  document.getElementById('list').innerHTML = '<div class="g g3">' + courses.map(c =>
    '<div class="card"><h3>' + c[0] + '</h3><p class="m">' + c[1] + '</p><b style="font-size:34px">' + c[2] + '</b></div>').join('') + '</div>';
</script>`],
'/internal/notes/':['Internal notes','Not for visitors.','<section><div class="w"><h1>Internal notes</h1></div></section>']};
// ---------- a local service ----------
const door={h:'parksidedoors.example',c:'#c2410c',n:'Parkside Garage Doors',nav:[['/garage-door-repair-manchester/','Repairs'],['/new-garage-doors/','New doors'],['/areas/','Areas'],['/contact/','Contact']]};
door.p={
'/':['Parkside Garage Doors | Repairs and new doors in Manchester','Garage door repairs and new garage doors in Manchester.',hero('Garage doors in Manchester','Repairs, services and new doors from a local team.','/garage-door-repair-manchester/','Repair my door','workshop','A person works in a workshop')],
'/garage-door-repair-manchester/':['Garage Door Repair in Manchester | Parkside Garage Doors','Garage door stuck, noisy or broken? Our local team repairs garage doors in Manchester. Clear prices, visits from Monday to Saturday.',hero('Garage door repair in Manchester','Stuck, noisy or broken? Our local team repairs your garage door.','/contact/','Request a repair visit','tools','Tools on a workbench')+`<section><div class="w"><h2>What we repair</h2><div class="g g3">${[['Broken springs','We replace them safely.'],['Noisy or stuck doors','We find the cause, and explain it.'],['Electric openers','Motors, sensors and remote controls.']].map(x=>`<div class="card"><h3>${x[0]}</h3><p class="m" style="margin:0">${x[1]}</p></div>`).join('')}</div></div></section><section class="t"><div class="w g g2"><div><h2>Where we work</h2><p>Manchester, Salford, Stockport and Trafford. Monday to Saturday, 8 am to 6 pm.</p></div><div><h2>What does it cost?</h2><p>A visit costs £45. You get a fixed price before we start.</p></div></div></section>`],
'/new-garage-doors/':['New garage doors in Manchester | Parkside Garage Doors','New garage doors, measured and fitted in Manchester.',hero('New garage doors','Measured and fitted by our own team.','/contact/','Ask for a quote','workshop','A workshop')],
'/areas/':['Areas we cover | Parkside Garage Doors','Manchester, Salford, Stockport and Trafford.',hero('Areas we cover','Manchester, Salford, Stockport and Trafford.','/contact/','Contact us','home','A house')],
'/contact/':['Contact | Parkside Garage Doors','Request a repair visit in Manchester.',form('Request a repair visit','Send my request',['Your name','Your postcode','What is the problem?'],'We will call you to arrange the visit.')]};
// ---------- the badly made website of an invented agency ----------
const KW='best digital marketing agency london cheap digital marketing agency london digital marketing london best agency ';
const bad={h:'megapromedia.example',c:'#7a1fa2',n:'MEGA PRO MEDIA',nav:[]};
const badcss='body{font-family:Georgia,serif;font-size:13px;line-height:1.3;color:#5a5a5a;background:#f3f0e2;margin:0}.x{width:1240px;padding:10px}td{border:1px solid #bbb;padding:7px;vertical-align:top}a{color:#0a58ca}marquee{background:#7a1fa2;color:#ff0;font-size:20px;padding:6px}';
const badpage=(t,b)=>`<!doctype html><html><head><meta charset="utf-8"><title>${t}</title><style>${badcss}</style></head><body><marquee scrollamount="9">!!! WELCOME !!! SPECIAL OFFER !!! CLICK HERE !!!</marquee><div class="x">${b}<p style="font-size:11px">Mega Pro Media · fictional demonstration website, badly made on purpose</p></div></body></html>`;
bad.p={
'/':()=>badpage('Home',`<table style="width:100%"><tr><td style="width:210px"><b>MENU</b><br><br>${['Home','Page 2','Services new','Services old','Stuff','Click here','More','Untitled','Links','Test'].map(x=>`<a href="#">${x}</a><br><br>`).join('')}</td><td><span style="font-size:22px;color:#7a1fa2"><b>WE DO EVERYTHING!!!</b></span><br><br>Synergy solutions for next generation success. We leverage paradigms and deliver results-driven excellence for all industries worldwide. ${'Our innovative approach empowers stakeholders to unlock potential and maximise outcomes across every channel. '.repeat(5)}<br><br><img src="/a/agency.jpg" style="width:300px;height:90px"> <img src="/a/desk.jpg" style="width:120px;height:170px"> <img src="/a/launch.jpg" style="width:380px;height:80px"><br><br>${'Contact info is on the other page. See also the older page for the services that are not on this page. '.repeat(3)}</td><td style="width:230px;background:#ffd900"><b>SPECIAL OFFER</b><br><br>Click <a href="#">here</a> or <a href="#">here</a> or <a href="#">here</a><br><br>You are visitor 000214<br><br>Last update: 2014</td></tr></table>`),
'/seo-spam/':()=>badpage('best digital marketing agency london cheap agency london',`<h1 id="h" style="font-size:26px;color:#333">Best digital marketing agency London</h1><p id="kw" style="font-size:19px;color:#333;line-height:1.5;margin:14px 0">Are you looking for the <u>best digital marketing agency London</u>? Our <u>digital marketing agency London</u> is the <u>best digital marketing agency London</u> for everyone who needs a <u>cheap digital marketing agency London</u>.</p><p id="hid" style="font-size:19px;line-height:1.6;color:#f3f0e2">${KW.repeat(9)}</p>`)};
// one more page for Maria's Kitchen; the rest of that website is served by ../server.cjs
const maria={h:'mariaskitchen.example',c:'#a63a1e',n:'Maria’s Kitchen',nav:[['/','Menu'],['/find-us/','Book a table'],['/find-us/','Find us']]};
maria.p={'/find-us/':['Find us | Maria’s Kitchen','Address and opening hours of Maria’s Kitchen in Leeds.',`<section class="t"><div class="w g g2" style="align-items:center"><div><h1>Find us</h1><div id="info" class="card" style="margin-top:20px;font-size:20px"><h3>Address</h3><p>12 Example Street, Leeds</p><h3>Opening hours</h3><p>Tuesday to Sunday, 12 noon to 10 pm</p><h3>Phone</h3><p style="margin:0">0113 496 0000</p></div></div>${im('rest','Tables in the restaurant')}</div></section>`]};
const S=[hub,door,bad],U=s=>'https://'+s.h;
const ICO=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==','base64');
const srv=https.createServer({key:fs.readFileSync(D+'/certs/s.key'),cert:fs.readFileSync(D+'/certs/s.crt')},(q,r)=>{
 if(q.url=='/favicon.ico'){r.writeHead(200,{'content-type':'image/png'});return r.end(ICO)}
 if(q.url=='/robots.txt'&&!/learninghub|parkside|megapro/.test(q.headers.host)){r.writeHead(200,{'content-type':'text/plain'});return r.end('User-agent: *\nDisallow:\n')}
 const h=(q.headers.host||'').split(':')[0],u=q.url.split('?')[0],s=S.find(s=>s.h==h)||(h==maria.h&&/^\/(find-us\/|find-us\.css|a\/rest\.jpg)$/.test(u)?maria:null);
 const out=(t,b,c=200)=>{r.writeHead(c,{'content-type':t,'cache-control':'no-cache'});r.end(b)};
 if(s){
  if(u=='/style.css'||u=='/find-us.css')return out('text/css',css(s.c));
  if(u=='/robots.txt')return out('text/plain',`User-agent: *\nDisallow: /internal/\n\nSitemap: ${U(s)}/sitemap.xml\n`);
  if(u=='/sitemap.xml')return out('text/xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(s.p).filter(p=>!/internal|thank/.test(p)).map(p=>`  <url><loc>${U(s)}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
  if(u.startsWith('/a/')){const f=path.join(D,'assets',path.basename(u));return fs.existsSync(f)?out('image/jpeg',fs.readFileSync(f)):out('text/plain','',404)}
  const p=s.p[u];if(!p)return out('text/html',doc(s,'Page not found','','<section><div class="w"><h1>Page not found</h1></div></section>'),404);
  return out('text/html; charset=utf-8',typeof p=='function'?p():doc(s,p[0],p[1],p[2],(p[3]||'')+`<link rel="canonical" href="${U(s)}${u}">\n`).replace('"/style.css"',s==maria?'"/find-us.css"':'"/style.css"'));
 }
 const x=https.request({host:'127.0.0.1',port:8443,path:q.url,method:q.method,headers:q.headers,rejectUnauthorized:false},x=>{if(h==maria.h&&u=='/'){let b='';x.setEncoding('utf8');return x.on('data',d=>b+=d).on('end',()=>{const H={...x.headers};delete H['content-length'];delete H['transfer-encoding'];r.writeHead(200,H);r.end(b.replace('<a>Find us</a>','<a href="/find-us/" style="color:inherit;text-decoration:none">Find us</a>'))})}r.writeHead(x.statusCode,x.headers);x.pipe(r)});x.on('error',()=>{r.writeHead(502);r.end()});q.pipe(x)});
srv.listen(+(process.env.HTTPS_PORT||443),'127.0.0.1',()=>console.log('ready'));
