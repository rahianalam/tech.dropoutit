# LESSON=1-2 picks lessons/1-2/; everything generated goes to build/1-2/.
import os,importlib.util
ID=os.environ.get('LESSON','1-2'); D=f'lessons/{ID}/'; W=f'build/{ID}/'; os.makedirs(W+'wav',exist_ok=True)
_s=importlib.util.spec_from_file_location('script',D+'script.py'); _m=importlib.util.module_from_spec(_s); _s.loader.exec_module(_m)
S,TARGET=_m.S,_m.TARGET
import re
def spoken(t): return re.sub(r'\b(?:[A-Z]\.){2,}\.?',lambda m:m[0].replace('.','')+'.'*m[0].endswith('..'),t)
WRITTEN=getattr(_m,'WRITTEN',{})   # spoken form -> form in the subtitles
def written(t):
    for a,b in WRITTEN.items(): t=t.replace(a,b)
    return re.sub(r'\bOne point (One|Two|Three|Four|Five|Six|Seven|Eight|Nine)\b',lambda m:'1.%d'%(['One','Two','Three','Four','Five','Six','Seven','Eight','Nine'].index(m[1])+1),spoken(re.sub(r'((?:[A-Z]\.){2,})(?= [A-Z][a-z])',r'\1.',t.replace('{}',''))))
