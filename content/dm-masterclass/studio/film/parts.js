const photo=(n,k,o='')=>`<div class="fill" ${o}><div class="fill" data-k="${k}">${ph(n)}</div></div>`;
const shade='<div class="fill" style="background:linear-gradient(180deg,rgba(8,22,48,.9),rgba(8,22,48,.12) 22%,rgba(8,22,48,.1) 45%,rgba(8,22,48,.78))"></div>';
const ILL=(x,y,s='Illustrative interface – not a live result')=>`<div class="tag abs" style="left:${x}px;top:${y}px;z-index:8">${sv('monitor',22)}${s}</div>`;
const studio=`<div class="fill">${ph('studio')}<div class="fill" style="background:linear-gradient(90deg,rgba(8,22,48,.55),rgba(8,22,48,.82) 60%)"></div></div>`;
const studioR=`<div class="fill">${ph('studio')}<div class="fill" style="background:linear-gradient(270deg,rgba(8,22,48,.55),rgba(8,22,48,.82) 60%)"></div></div>`;
const lines=(n,w=100)=>Array.from({length:n},(_,i)=>`<div class="line" style="width:${w-(i%3)*14}%;margin-top:14px"></div>`).join('');
const stars=(s=24)=>`<span class="star row" style="display:inline-flex;gap:3px">${Array(5).fill(sv('star',s).replace('fill="none"','fill="currentColor"')).join('')}</span>`;
const btn=(t,x='')=>`<div style="background:var(--blue);color:#fff;font-weight:700;border-radius:14px;padding:16px 30px;font-size:26px;text-align:center;${x}">${t}</div>`;
const browser=(x,y,w,h,url,body,extra='')=>`<div class="browser" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px" ${extra}><div class="bar"><i></i><i></i><i></i><div class="u">${sv('lock',17)}${url}</div></div><div style="position:relative;height:${h-62}px;overflow:hidden">${body}</div></div>`;

// course title card, same in every lesson
V.title=()=>({html:`<svg class="fill" viewBox="0 0 1920 1080">${[0,1,2,3,4].map(i=>`<path data-c="-1" data-a="draw" data-u="3.4" data-d="${i*.22}" d="M-20 ${860-i*46}C500 ${900-i*60} 800 ${700-i*30} 1150 ${610-i*56}S1700 ${330-i*40} 1950 ${190-i*44}" fill="none" stroke="#2F7DFF" stroke-width="${3-i*.4}" opacity="${.55-i*.1}"/>`).join('')}</svg>
<div class="abs" style="left:150px;top:255px"><div data-c="-1" data-d=".3" class="k" style="font-size:26px">Tech.Dropout IT presents</div><div data-c="-1" data-a="grow" data-d=".5" style="width:170px;height:9px;border-radius:5px;background:var(--blue);margin:34px 0 40px"></div>
<h1 style="font-size:138px"><div data-c="-1" data-d=".7">PROFESSIONAL</div><div data-c="-1" data-d=".95" style="color:#8FBCFF">DIGITAL MARKETING</div><div data-c="-1" data-d="1.2">MASTERCLASS</div></h1></div>`});

// closing credits; put CREDITS after the end screen and call creditsAt(t,d) from upd
const CREDITS=()=>`<div class="fill" id="cr" style="background:var(--navy);padding:70px 110px"><div class="row" style="justify-content:space-between"><div><h2 style="font-size:44px">Tech.Dropout IT</h2><p style="font-size:24px;color:#C6D8F8;margin-top:6px">Professional Digital Marketing Masterclass · Lesson ${LES.id}</p></div><img src="${IMG.logo}" style="height:130px;border-radius:16px"></div><div style="margin-top:34px;font-size:24px;line-height:1.55;color:#C6D8F8">Narration: synthetic voice. Instructor: illustrated character. ${LES.notice}<br><b style="color:#fff">Photographs (cropped and colour-graded), licensed CC BY 2.0 – creativecommons.org/licenses/by/2.0:</b></div><div style="columns:2;column-gap:60px;margin-top:24px;font-size:24px;line-height:1.75;color:#DCE8FF">${CRED.map(c=>`<div style="break-inside:avoid;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c}</div>`).join('')}</div></div>`;
const creditsAt=(t,d)=>{const p=eio((t-(TL.T-12.4))/.9);const c=d.querySelector('#cr');c.style.opacity=p;c.style.visibility=p>0?'visible':'hidden'};
