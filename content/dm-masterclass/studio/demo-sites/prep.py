# Cuts the site photos: normal JPEG and WebP, and deliberately heavy PNGs for the slow page.
import json,sys,os
from PIL import Image
P,OUT=sys.argv[1:3]; os.makedirs(OUT,exist_ok=True); ids={f[:4]:f for f in os.listdir(P) if f.endswith('.jpg')}
pick=json.load(open('/tmp/allph.json')) if os.path.exists('/tmp/allph.json') else []
full={i[:4]:i for _,i in pick}
M={}
for k,v in json.load(open('photos.json')).items():
    v=full.get(v,v); M[k]=v; im=Image.open(f'{P}/{v}.jpg').convert('RGB'); w,h=im.size
    a=im.copy(); a.thumbnail((1280,1280),Image.LANCZOS); a.save(f'{OUT}/{k}.jpg',quality=84)
    if k in('leaf','zebra','cacti','pots','shop','glaze','potrow','tools','kitchen'):
        s=im.crop((0,0,w,int(w*.72)) if h>w*.72 else (0,0,int(h/.72),h)); s.resize((560,403),Image.LANCZOS).save(f'{OUT}/{k}-s.webp',quality=72)
        s.resize((2000,1440),Image.LANCZOS).save(f'{OUT}/{k}-big.png')
json.dump(M,open('photos.json','w'),indent=0)
