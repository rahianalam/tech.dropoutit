import json,re,csv,base64,os,sys
from PIL import Image,ImageEnhance,ImageFilter,ImageOps
P=dict(typing='01bfc6a5c53e5086',topdesk='4dc6f35409b2df20',keyboard='f832819c27315a8c',mall='4e0574b2809b49a3',shopper='550c788698dcdf17',team='3f81dc46066404ab',citynight='65b3751f8d953e23',desk='2a7f66464242753b',phone='043f3655deab6e7c',london='f92314218a75c516',rest1='9399ccb98175098c',rest2='61a4c0baf5dd84f3',pasta1='8d15c9127e1b6a24',pasta2='1fd0ded3274a3097',pizza='76bf976518022cc4',chefs='561134edf24a3c42',cafe='ac8cd22259045ec4',cafe2='973411d193107c9c',writer='8de12cf5e5636532',camera='da7098c3189c88e9')
os.makedirs('img',exist_ok=True); IMG={}
def grade(im,food):
    im=ImageOps.autocontrast(im,cutoff=.4,preserve_tone=True); im=ImageEnhance.Color(im).enhance(1.05 if food else .72)
    navy=Image.new('RGB',im.size,(14,42,96)); im=Image.blend(im,Image.blend(im,navy,.5),.12 if food else .3); return ImageEnhance.Contrast(im).enhance(1.06)
for k,i in P.items():
    im=Image.open(f'../photos/{i}.jpg').convert('RGB'); w,h=im.size
    ar=16/9; ch=min(h,int(w/ar)); cw=min(w,int(ch*ar)); fy={'phone':.3,'shopper':.35,'writer':.3,'chefs':.3,'camera':.4}.get(k,.5)
    if k in('shopper','writer','camera','cafe2','pizza','pasta2','chefs','phone'): c=im
    else: c=im.crop(((w-cw)//2,int((h-ch)*fy),(w-cw)//2+cw,int((h-ch)*fy)+ch))
    s=1920/c.width; c=c.resize((1920,round(c.height*s)),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2.2,70,3))
    grade(c,k in('pasta1','pasta2','pizza','rest1','rest2','chefs','cafe2','london')).save(f'img/{k}.jpg',quality=90); IMG[k]=f'img/{k}.jpg'
t=Image.open('img/team.jpg'); t.resize((480,270)).filter(ImageFilter.GaussianBlur(7)).resize((1920,1080),Image.BICUBIC).save('img/studio.jpg',quality=90); IMG['studio']='img/studio.jpg'
t=Image.open('img/phone.jpg').crop((0,100,1920,1180)); t.resize((480,270)).filter(ImageFilter.GaussianBlur(3)).resize((1920,1080),Image.BICUBIC).save('img/phoneblur.jpg',quality=90); IMG['phoneblur']='img/phoneblur.jpg'
Image.open('../../../../app/assets/brand/logo.png').save('img/logo.png'); IMG['logo']='img/logo.png'
M={}
for s in('validation','test'):
    for r in csv.DictReader(open(f'../oi/{s}-images-with-rotation.csv')):
        if r['ImageID'] in P.values(): M[r['ImageID']]=r
CRED=[f"“{M[i]['Title'].strip() or 'Untitled'}” – {M[i]['Author']}" for i in P.values()]
open('../CREDITS.md','w').write('\n'.join(f"- [{M[i]['Title'].strip() or 'Untitled'}]({M[i]['OriginalLandingURL']}) by {M[i]['Author']}, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)" for i in P.values()))
src=open('shots.js').read()+open('instructor.js').read()
names=set(re.findall(r"'([a-z][a-z0-9-]+)'",src)); D='../icons/package/icons/'
ICONS={n:re.sub(r'\s+',' ',re.sub(r'<!--.*?-->|class="[^"]*"','',open(D+n+'.svg').read(),flags=re.S)).strip() for n in names if os.path.exists(D+n+'.svg')}
used=set(re.findall(r"(?:sv|ic)\('([a-z0-9-]+)'",src))|set(re.findall(r"\['([a-z][a-z0-9-]+)','",src)); print('missing icons',[u for u in used if u not in ICONS])
esc=lambda s:s.replace('&','&amp;').replace('<','&lt;')
tl=open('../timeline.json').read()
open('film.html','w').write(f"""<!doctype html><meta charset=utf-8><link rel=stylesheet href=base.css><body><div id=stage></div><div id=top><span>PROFESSIONAL DIGITAL MARKETING MASTERCLASS &nbsp;·&nbsp; Lesson 1.1</span><span id=t2></span></div><div id=card></div><div id=subs></div><div id=prog></div>
<script>const ICONS={json.dumps(ICONS)},IMG={json.dumps(IMG)},CRED={json.dumps([esc(c) for c in CRED],ensure_ascii=False)},TL={tl};</script><script src=engine.js></script><script src=instructor.js></script><script src=shots.js></script><script>init();</script>""")
