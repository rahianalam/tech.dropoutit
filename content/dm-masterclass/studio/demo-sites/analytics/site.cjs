// The website "Online Learning Hub" of lesson 2.9 (fictional). It carries the Google tag with a placeholder ID and the tag of a real, self-hosted Matomo.
// Usage: node site.cjs <output folder>. The pages follow the course page of lesson 2.7 (../planning/pages.cjs).
const fs=require('fs'),path=require('path'),O=process.argv[2],course=require('../planning/pages.cjs').learninghub['/courses/digital-marketing-foundations']();
const U='https://learninghub.example';
const HEAD=`
<meta name="google-site-verification" content="sample-code-for-this-lesson">
<!-- Google tag (gtag.js), with a placeholder ID -->
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('consent', 'default', {'analytics_storage': 'denied', 'ad_storage': 'denied', 'ad_user_data': 'denied', 'ad_personalization': 'denied'});
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<!-- End of the Google tag -->
<script src="/hub.js" defer></script>
`;
const NAV=`<header><div class="w"><a class="logo" href="/"><span style="width:26px;height:26px;border-radius:8px;background:var(--c)"></span>Online Learning Hub</a><nav><a href="/courses/">Courses</a><a href="/blog/seo-checklist/">Blog</a><a href="/contact/">Contact</a></nav><span class="burger">☰</span></div></header>`;
const FOOT=`<footer><div class="w"><span style="margin-right:auto">Online Learning Hub · fictional demonstration website</span><span>Privacy policy</span></div></footer>`;
const top=course.slice(0,course.indexOf('</head>')),rest=course.slice(course.indexOf('</head>'));
const fix=h=>h.replace('</title>','</title>'+HEAD);
const page=(t,d,b)=>fix(top.replace(/<title>.*?<\/title>/,`<title>${t}</title>`).replace(/content="A fictional[^"]*"/,`content="${d}"`))+`</head><body>${NAV}${b}${FOOT}</body></html>`;
const ph=(k,h,l)=>`<div class="ph" role="img" aria-label="${l}" style="--h:${h}px;background-image:url(/a/${k}.jpg)"></div>`;
const P={
'/':page('Online Learning Hub: practical online courses','Short online courses with real projects.',`<section class="t" style="padding:44px 0"><div class="w g g2" style="align-items:center"><div><h1>Learn with real projects</h1><p class="m" style="font-size:20px;margin:14px 0 22px">Short online courses for students, graduates and professionals.</p><a class="b" href="/courses/">Find your course</a></div>${ph('students',290,'Students learn together')}</div></section>
<section><div class="w"><h2>Start here</h2><div class="g g3">${[['/courses/digital-marketing-foundations/','launch','Digital Marketing Foundations','Eight weeks, one project'],['/blog/seo-checklist/','desk','Free SEO checklist','Twelve points for your website'],['/contact/','talk','Ask a question','We help you to choose']].map(x=>`<a class="card" style="padding:0;overflow:hidden" href="${x[0]}">${ph(x[1],150,x[2])}<div style="padding:20px 24px"><h3>${x[2]}</h3><p class="m">${x[3]}</p></div></a>`).join('')}</div></div></section>`),
'/courses/':page('Our courses | Online Learning Hub','All online courses at a glance.',`<section class="t" style="padding:40px 0"><div class="w"><h1>Our courses</h1><p class="m" style="font-size:20px;margin-top:10px">Choose a course that fits your goal.</p></div></section><section><div class="w g g3">${[['/courses/digital-marketing-foundations/','launch','Digital Marketing Foundations','8 weeks'],['/courses/web-basics/','desk','Web Basics','4 weeks'],['/courses/writing-for-work/','library','Writing for Work','3 weeks']].map(x=>`<a class="card" style="padding:0;overflow:hidden" href="${x[0]}">${ph(x[1],190,x[2])}<div style="padding:20px 24px"><h3>${x[2]}</h3><p class="m">${x[3]}</p></div></a>`).join('')}</div></section>`),
'/courses/digital-marketing-foundations/':fix(course).replace(/<a>Courses<\/a>/,'<a href="/courses/">Courses</a>').replace(/<a>Contact<\/a>/,'<a href="/contact/">Contact</a>').replace(/<a class="b" (id="[^"]*")?>Enrol in this course/g,(m,i)=>`<a class="b" ${i||''} href="/contact/">Enrol in this course`),
...Object.fromEntries([['web-basics','Web Basics','desk'],['writing-for-work','Writing for Work','library']].map(([s,t,k])=>[`/courses/${s}/`,page(`${t} | Online Learning Hub`,'A short online course.',`<section class="t"><div class="w g g2" style="align-items:center"><div><h1>${t}</h1><p class="m" style="font-size:20px;margin:14px 0 22px">A short course with one practical project.</p><a class="b" href="/contact/">Ask about this course</a></div>${ph(k,290,t)}</div></section>`)])),
'/blog/seo-checklist/':page('Free SEO checklist: 12 points for your website | Online Learning Hub','A free checklist for beginners.',`<section class="t" style="padding:40px 0"><div class="w g g2" style="align-items:center"><div><h1>Free SEO checklist</h1><p class="m" style="font-size:20px;margin:14px 0 22px">Twelve points that you can check on your website today.</p><a class="b" id="dl" href="/files/seo-checklist.pdf" download>Download the checklist (PDF)</a></div>${ph('desk',280,'A desk with a laptop')}</div></section><section><div class="w" style="max-width:820px">${['Can Google find your pages?','Does every page have a clear title?','Do your texts answer real questions?','Is your website easy to use on a phone?'].map((x,i)=>`<h2 style="margin-top:26px">${i+1}. ${x}</h2><p class="m">Open your website and check this point calmly. Write down what you see, and what you want to change. Small steps are enough at the beginning.</p>`).join('')}<div class="card t" style="margin-top:34px"><h3>Would you like to learn more?</h3><p class="m" style="margin-bottom:16px">Our course explains every point with a real project.</p><a class="b" href="/courses/digital-marketing-foundations/">See the course</a></div></div></section>`),
'/contact/':page('Ask about a course | Online Learning Hub','Send us your question.',`<section class="t"><div class="w g g2" style="align-items:start"><div><h1>Ask about a course</h1><p class="m" style="font-size:20px;margin:14px 0 22px">Tell us what you want to learn. We usually answer within one working day.</p>${ph('talk',250,'Two people talk')}</div><div class="card"><form id="form"><label for="name">Your name</label><input id="name" autocomplete="off"><label for="mail">Your email address</label><input id="mail" autocomplete="off"><label for="q">Your question</label><input id="q" autocomplete="off"><button class="b" id="send" style="width:100%">Send my question</button></form></div></div></section>`)};
fs.rmSync(O,{recursive:true,force:true});
const w=(f,s)=>{fs.mkdirSync(path.dirname(O+f),{recursive:true});fs.writeFileSync(O+f,s)};
for(const[u,h]of Object.entries(P))w(u+'index.html',h);
w('/hub.js',`// consent banner and events of the demonstration website
var _paq=window._paq=window._paq||[],ok=localStorage.getItem('consent');
_paq.push(['setTrackerUrl','https://stats.learninghub.example/matomo.php']);_paq.push(['setSiteId','1']);
_paq.push(['requireConsent']);_paq.push(['trackPageView']);_paq.push(['enableLinkTracking']);
if(ok=='yes'){_paq.push(['setConsentGiven']);gtag('consent','update',{'analytics_storage':'granted'})}
var g=document.createElement('script');g.async=true;g.src='https://stats.learninghub.example/matomo.js';document.head.append(g);
if(!ok){var b=document.createElement('div');b.id='cookies';b.style.cssText='position:fixed;left:24px;right:24px;bottom:24px;background:#fff;border:1px solid #cfd9ec;border-radius:18px;box-shadow:0 18px 60px rgba(10,20,50,.28);padding:24px 30px;display:flex;gap:18px;align-items:center;z-index:50';
b.innerHTML='<div style="flex:1"><h3>May we measure your visit?</h3><p class="m">We would like to use analytics cookies, to understand which pages are helpful. You decide, and you can change your choice later.</p></div><button class="b" id="no" style="background:#fff;color:var(--c);border:2px solid var(--c)">Decline</button><button class="b" id="yes" style="border:2px solid var(--c)">Accept</button>';
document.body.append(b);document.getElementById('no').onclick=function(){localStorage.setItem('consent','no');b.remove()};
document.getElementById('yes').onclick=function(){localStorage.setItem('consent','yes');gtag('consent','update',{'analytics_storage':'granted'});_paq.push(['setConsentGiven']);b.remove()}}
var d=document.getElementById('dl');if(d)d.addEventListener('click',function(){gtag('event','file_download',{'file_name':'seo-checklist.pdf'})});
var f=document.getElementById('form');if(f)f.addEventListener('submit',function(e){e.preventDefault();gtag('event','generate_lead',{'form_name':'course_question'});_paq.push(['trackEvent','Form','generate_lead','course_question']);
f.innerHTML='<div id="ok" style="text-align:center;padding:60px 0"><div style="font-size:58px;color:var(--c)">✓</div><h2>Thank you!</h2><p class="m">We have received your question.</p></div>'});
`);
w('/robots.txt',`User-agent: *\nDisallow: /internal/\n\nSitemap: ${U}/sitemap.xml\n`);
w('/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(P).map(u=>`  <url>\n    <loc>${U}${u}</loc>\n    <lastmod>2027-01-05</lastmod>\n  </url>`).join('\n')}\n</urlset>\n`.replace(/2027-01-05/g,'2026-12-15'));
w('/files/seo-checklist.pdf','%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]>>endobj\ntrailer<</Root 1 0 R>>\n');
fs.cpSync(__dirname+'/../assets',O+'/a',{recursive:true});
