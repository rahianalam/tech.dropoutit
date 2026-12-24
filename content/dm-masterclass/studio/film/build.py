import json,re,csv,base64,os,sys
from PIL import Image,ImageEnhance,ImageFilter,ImageOps
ID=os.environ.get('LESSON','1-2'); D=f'../lessons/{ID}/'; W=f'../build/{ID}/'; F=json.load(open(D+'film.json')); P=F['photos']
os.makedirs(W+'img',exist_ok=True); IMG={}
def grade(im,food):
    im=ImageOps.autocontrast(im,cutoff=.4,preserve_tone=True); im=ImageEnhance.Color(im).enhance(1.05 if food else .72)
    navy=Image.new('RGB',im.size,(14,42,96)); im=Image.blend(im,Image.blend(im,navy,.5),.12 if food else .3); return ImageEnhance.Contrast(im).enhance(1.06)
for k,i in P.items():
    im=Image.open(f'../photos/{i}.jpg').convert('RGB'); bx=F.get('box',{}).get(k)
    if bx: im=im.crop([int(v*im.size[n%2]) for n,v in enumerate(bx)])
    w,h=im.size
    ar=16/9; ch=min(h,int(w/ar)); cw=min(w,int(ch*ar)); fy=F['focus'].get(k,.5)
    if k in F['uncropped']: c=im
    else: c=im.crop(((w-cw)//2,int((h-ch)*fy),(w-cw)//2+cw,int((h-ch)*fy)+ch))
    s=1920/c.width; c=c.resize((1920,round(c.height*s)),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2.2,70,3))
    grade(c,k in F['warm']).save(f'{W}img/{k}.jpg',quality=90); IMG[k]=f'img/{k}.jpg'
t=Image.open(W+'img/team.jpg'); t.resize((480,270)).filter(ImageFilter.GaussianBlur(7)).resize((1920,1080),Image.BICUBIC).save(W+'img/studio.jpg',quality=90); IMG['studio']='img/studio.jpg'
t=Image.open(W+'img/phone.jpg').crop((0,100,1920,1180)); t.resize((480,270)).filter(ImageFilter.GaussianBlur(3)).resize((1920,1080),Image.BICUBIC).save(W+'img/phoneblur.jpg',quality=90); IMG['phoneblur']='img/phoneblur.jpg'
Image.open(os.environ.get('LOGO','../../../../app/assets/brand/logo.png')).save(W+'img/logo.png'); IMG['logo']='img/logo.png'
M={}
for s in('validation','test'):
    for r in csv.DictReader(open(f'../oi/{s}-images-with-rotation.csv')):
        if r['ImageID'] in P.values(): M[r['ImageID']]=r
short=lambda t:t if len(t)<46 else t[:44].rsplit(' ',1)[0]+'…'
CRED=[f"“{short(M[i]['Title'].strip()) or 'Untitled'}” – {M[i]['Author']}" for i in P.values()]
open(W+'CREDITS.md','w').write('\n'.join(f"- [{M[i]['Title'].strip() or 'Untitled'}]({M[i]['OriginalLandingURL']}) by {M[i]['Author']}, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)" for i in P.values()))
SH=F.get('shots',ID); src=open('parts.js').read()+open(f'../lessons/{SH}/shots.js').read()  # a translated lesson reuses the shots of the original
BN=dict(l.rstrip('\n').split('=',1) for l in open(D+'bn.txt') if '=' in l) if os.path.exists(D+'bn.txt') else None
names=set(re.findall(r"'([a-z][a-z0-9-]+)'",src)); I='../icons/package/icons/'
ICONS={n:re.sub(r'\s+',' ',re.sub(r'<!--.*?-->|class="[^"]*"','',open(I+n+'.svg').read(),flags=re.S)).strip() for n in names if os.path.exists(I+n+'.svg')}
used=set(re.findall(r"(?:sv|ic)\('([a-z0-9-]+)'",src))|set(re.findall(r"\['([a-z][a-z0-9-]+)','",src)); print('missing icons',[u for u in used if u not in ICONS])
esc=lambda s:s.replace('&','&amp;').replace('<','&lt;')
tl=open(W+'timeline.json').read()
REC={d:len(os.listdir(W+'rec/'+d)) for d in sorted(os.listdir(W+'rec')) if os.path.isdir(W+'rec/'+d)} if os.path.isdir(W+'rec') else {}  # screen recordings: name -> number of frames
open(W+'film.html','w').write(f"""<!doctype html><meta charset=utf-8><link rel=stylesheet href=../../film/base.css><body{' class=bn' if BN else ''}><div id=stage></div><div id=top><span>PROFESSIONAL DIGITAL MARKETING MASTERCLASS &nbsp;·&nbsp; {F.get('label','Lesson '+F['id'])}</span><span id=t2></span></div><div id=card></div><div id=subs></div><div id=prog></div>
<script>const LES={json.dumps({k:F[k] for k in('id','names','notice','part') if k in F})},BN={json.dumps(BN,ensure_ascii=False)},ICONS={json.dumps(ICONS)},IMG={json.dumps(IMG)},CRED={json.dumps([esc(c) for c in CRED],ensure_ascii=False)},RECN={json.dumps(REC)},TL={tl};</script><script src=../../film/engine.js></script><script src=../../film/instructor.js></script><script src=../../film/parts.js></script><script src=../../lessons/{SH}/shots.js></script><script>init();</script>""")
