import sherpa_onnx,soundfile as sf,re,difflib,os
from scipy.signal import resample_poly
from concurrent.futures import ThreadPoolExecutor
from lesson import S,W,spoken
d='tts/sherpa-onnx-whisper-base.en/base.en-'
R=sherpa_onnx.OfflineRecognizer.from_whisper(d+'encoder.int8.onnx',d+'decoder.int8.onnx',d+'tokens.txt',num_threads=4)
n=lambda t:re.sub(r"[^a-z0-9 ]","",t.lower().replace('-',' ').replace('s.e.o.','seo')).split()
for i,(_,_,L) in enumerate(S):
  for j,t in enumerate(L):
    w,sr=sf.read(W+f'wav/{i:02d}_{j}.wav'); w=resample_poly(w,2,3).astype('float32')
    st=R.create_stream(); st.accept_waveform(16000,w); R.decode_stream(st)
    a=n(spoken(t.replace('{}',''))); b=n(st.result.text)
    if a!=b:
      m=[(' '.join(a[x:y]),' '.join(b[p:q])) for o,x,y,p,q in difflib.SequenceMatcher(None,a,b).get_opcodes() if o!='equal']; print(i,j,m)
