# Re-speaks only the sentences whose text changed since the last run (matched by phonemes), so edits stay quick.
import json,os,shutil
import tts
from tts import *
from g2p import G as g; tts.G=g
old=json.load(open(W+'tts.json')) if os.path.exists(W+'tts.json') else []
by={r[4]:r for r in old}; os.rename(W+'wav',W+'wav_old') if not os.path.exists(W+'wav_old') else None; os.makedirs(W+'wav',exist_ok=True)
R=[];todo=[]
for i,(_,_,L) in enumerate(S):
    for j,t in enumerate(L):
        r=by.get(ph(strip(t)))
        if r:
            shutil.copy(W+f'wav_old/{r[0]:02d}_{r[1]}.wav',W+f'wav/{i:02d}_{j}.wav')
            c=[];acc='';parts=t.split('{}');p=r[4]
            for q in parts[:-1]: acc+=q; c.append(len(ph(acc))/max(1,len(p)) if acc.strip() else 0)
            R.append([i,j,r[2],c,p])
        else: todo.append((i,j,t))
print(len(R),'kept',len(todo),'new')
if __name__=='__main__':
    with ProcessPoolExecutor(4,initializer=init) as ex: R+=[list(r) for r in ex.map(job,todo)]
    R.sort(key=lambda r:(r[0],r[1])); json.dump(R,open(W+'tts.json','w')); shutil.rmtree(W+'wav_old')
    print(sum(r[2] for r in R),sum(len(strip(t).split()) for *_,L in S for t in L))
