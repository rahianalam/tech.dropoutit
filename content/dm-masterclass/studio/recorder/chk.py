import json,sys
from PIL import Image
for id in sys.argv[1:]:
    f=__import__('os').path.dirname(__file__)+'/../build/'+__import__('os').environ.get('LESSON','2-5')+'/rec/'+id; k=json.load(open(f+'.chk')); n=len(__import__('os').listdir(f)); c=3 if len(k)<10 else 4; im=[Image.open(f'{f}/{min(x,n):05d}.jpg') for x in k]; w=640 if c==3 else 480; h=int(w*im[0].height/im[0].width)
    W=Image.new('RGB',(c*w,-(-len(k)//c)*(h+3)))
    for i,x in enumerate(im): W.paste(x.resize((w-3,h),Image.LANCZOS),(i%c*w,i//c*(h+3)))
    W.save(f'/tmp/rec/c_{id}.jpg',quality=88)
