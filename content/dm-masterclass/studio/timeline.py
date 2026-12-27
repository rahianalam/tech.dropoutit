import json,numpy as np,soundfile as sf,re
from lesson import S,TARGET,W,ID,written
from scipy.signal import resample_poly
R={(i,j):(l,c) for i,j,l,c,_ in json.load(open(W+'tts.json'))}
FPS=30; CARD=3.6
pre={'open':1.6,'title':1.6,'lesson':1.2}; post={'title':3.6,'lesson':2.6,'quote':2.2,'next':16}
import lesson; post.update(getattr(lesson._m,'POST',{}))
HOLD=getattr(lesson._m,'HOLD',{}); hold=lambda i,j:(HOLD.get(i,[])+[0]*99)[j]
T=0; shots=[]; cards=[]; clips=[]; subs=[]; info=[]
for sc in range(1,len(TARGET)+1):
    sh=[(i,s) for i,s in enumerate(S) if s[0]==sc]; start=T
    card=0 if sc==1 else CARD
    speech=sum(R[i,j][0] for i,s in sh for j in range(len(s[2])))
    fixed=card+sum(pre.get(s[1],.45)+post.get(s[1],0)+sum(HOLD.get(s[1],[])) for _,s in sh)
    w=sum((len(s[2])-1)*1+1.45 for _,s in sh)
    g=(TARGET[sc]-speech-fixed)/w; info.append((sc,round(speech,1),round(g,2)))
    g=min(max(g,.42),1.15)
    if card: cards.append([T,T+card,sc]); T+=card
    for i,s in sh:
        a=T; T+=pre.get(s[1],.45); cu=[]
        for j,t in enumerate(s[2]):
            l,c=R[i,j]; clips.append((T,W+f'wav/{i:02d}_{j}.wav')); cu+=[T+x*l for x in c]
            subs.append((T,l,written(t)))
            T+=l+(g if j<len(s[2])-1 else g*1.45)*(1.3 if s[1].startswith('r_') and s[1] not in HOLD else .55 if s[1] in HOLD else 1)+hold(s[1],j)
        T+=post.get(s[1],1.1 if s[1].startswith('r_') else 0); shots.append(dict(id=s[1],sc=sc,a=round(a,3),b=round(T,3),c=[round(x,3) for x in cu],say=[round(clips[-len(s[2])][0],3)]))
    print(sc,round(start,1),round(T,1))
print(info,T,T/60)
sr=24000; N=int(T*sr)+sr; v=np.zeros(N,'float32')
for t,f in clips: w,_=sf.read(f,dtype='float32'); k=int(t*sr); v[k:k+len(w)]+=w
sf.write(W+'voice.wav',v,sr)
# visemes: openness + width per frame
nF=int(T*FPS); op=[];wd=[]
for f in range(nF):
    k=int(f/FPS*sr); x=v[max(0,k-400):k+800]; r=float(np.sqrt((x**2).mean())); 
    sp=np.abs(np.fft.rfft(x*np.hanning(len(x)))); fr=np.fft.rfftfreq(len(x),1/sr); cen=float((sp*fr).sum()/(sp.sum()+1e-6))
    op.append(min(1,max(0,(r-.008)/.13))); wd.append(min(1,max(0,(cen-500)/2500)) if r>.01 else .4)
sm=lambda a:np.convolve(a,[.2,.6,.2],'same')
op=sm(op);wd=sm(wd)
# subtitles: split to <=2 lines of ~46 chars -> chunks <= 88 chars at punctuation
def chunks(t,m=84):
    if len(t)<=m: return [t]
    n=-(-len(t)//m); best=None; words=t.split(' ')
    tgt=len(t)/n; pos=0; opt=[]
    for k,w in enumerate(words[:-1]):
        pos+=len(w)+1
        opt.append((abs(pos-tgt)-(34 if w[-1] in '.?!।' else 24 if w[-1] in ',:' else 0)+(22 if w.lower() in('a','the','of','to','and','or','is','in','who','that','has','one','its','their','with','for') else 0),k,pos))
    opt=[o for o in opt if o[2]<=m+2] or opt
    _,k,_=min(opt); return [' '.join(words[:k+1])]+chunks(' '.join(words[k+1:]),m)
cs=[]
for t,l,x in subs:
    ch=chunks(x); tot=sum(len(c) for c in ch); p=t
    for n,c in enumerate(ch): d=l*len(c)/tot; cs.append([round(p,3),round(p+d+(.25 if n==len(ch)-1 else 0),3),c]); p+=d
def wrap(c):
    if len(c)<=46: return c
    w=c.split(' '); k=min(range(1,len(w)),key=lambda k:abs(len(' '.join(w[:k]))-len(' '.join(w[k:])))); return ' '.join(w[:k])+'\n'+' '.join(w[k:])
ts=lambda t:'%02d:%02d:%02d,%03d'%(t//3600,t%3600//60,t%60,round(t%1*1000)%1000)
open(W+f'lesson-{ID}.srt','w').write('\n'.join(f'{n+1}\n{ts(a)} --> {ts(b)}\n{wrap(c)}\n' for n,(a,b,c) in enumerate(cs)))
json.dump(dict(T=T,fps=FPS,shots=shots,cards=cards,subs=[[a,b,wrap(c)] for a,b,c in cs],op=[round(float(x),2) for x in op],wd=[round(float(x),2) for x in wd]),open(W+'timeline.json','w'))
