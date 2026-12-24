# Bangla voice: Coqui VITS "bn/custom/vits-male" (Apache 2.0) exported to ONNX. Usage: LESSON=1-8-bn python tts_bn.py [i_j,i_j]
import json,re,sys,os,numpy as np,soundfile as sf
from concurrent.futures import ProcessPoolExecutor
from scipy.signal import resample_poly
from lesson import S,W
M='tts/bn/'+next(d for d in os.listdir('tts/bn') if d.startswith('tts_models'))+'/'
SAY={'SMART Objectives': 'স্মার্ট অবজেক্টিভস', 'Business Goals': 'বিজনেস গোলস', 'Marketing Goals': 'মার্কেটিং গোলস', 'Baseline': 'বেসলাইন', 'Target': 'টার্গেট', 'CAC': 'সি এ সি', 'CPL': 'সি পি এল', 'CPC': 'সি পি সি', 'CTR': 'সি টি আর', 'ROAS': 'রোয়াস', 'Click-through Rate': 'ক্লিক থ্রু রেট', 'Cost per Click': 'কস্ট পার ক্লিক', 'Cost per Lead': 'কস্ট পার লিড', 'Customer Acquisition Cost': 'কাস্টমার অ্যাকুইজিশন কস্ট', 'Customer Retention Rate': 'কাস্টমার রিটেনশন রেট', 'Retention Rate': 'রিটেনশন রেট', 'Engagement Rate': 'এনগেজমেন্ট রেট', 'Return on Ad Spend': 'রিটার্ন অন অ্যাড স্পেন্ড', 'Excel': 'এক্সেল', 'Google Sheets': 'গুগল শিটস', 'Leading Indicator': 'লিডিং ইন্ডিকেটর', 'Lagging Indicator': 'ল্যাগিং ইন্ডিকেটর', 'Meta Ads': 'মেটা অ্যাডস', 'Vanity Metrics': 'ভ্যানিটি মেট্রিকস', 'Vanity Metric': 'ভ্যানিটি মেট্রিক', 'Attribution': 'অ্যাট্রিবিউশন', 'Market Research': 'মার্কেট রিসার্চ', 'Primary Research': 'প্রাইমারি রিসার্চ', 'Secondary Research': 'সেকেন্ডারি রিসার্চ', 'Target Market': 'টার্গেট মার্কেট', 'Segmentation': 'সেগমেন্টেশন', 'Geographic': 'জিওগ্রাফিক', 'Demographic': 'ডেমোগ্রাফিক', 'Psychographic': 'সাইকোগ্রাফিক', 'Behavioural': 'বিহেভিয়রাল', 'Competitor Analysis': 'কম্পিটিটর অ্যানালাইসিস', 'Indirect Competitor': 'ইনডিরেক্ট কম্পিটিটর', 'Direct Competitor': 'ডিরেক্ট কম্পিটিটর', 'Google Search': 'গুগল সার্চ', 'Google Trends': 'গুগল ট্রেন্ডস', 'Semrush': 'সেমরাশ', 'Ahrefs': 'এইচ রেফস', 'Similarweb': 'সিমিলার ওয়েব', 'Meta Ad Library': 'মেটা অ্যাড লাইব্রেরি', 'Google Keyword Planner': 'গুগল কিওয়ার্ড প্ল্যানার', 'Keyword Planner': 'কিওয়ার্ড প্ল্যানার', 'Customer Insight': 'কাস্টমার ইনসাইট', 'Pain Point': 'পেইন পয়েন্ট', 'Market Gap': 'মার্কেট গ্যাপ', 'Unique Value Proposition': 'ইউনিক ভ্যালু প্রপোজিশন', 'Value Proposition': 'ভ্যালু প্রপোজিশন', 'UVP': 'ইউ ভি পি', 'SWOT Analysis': 'সোয়াট অ্যানালাইসিস', 'SWOT': 'সোয়াট', 'B2B': 'বি টু বি', 'B2C': 'বি টু সি', 'SMART': 'স্মার্ট', 'Specific': 'স্পেসিফিক', 'Measurable': 'মেজারেবল', 'Achievable': 'অ্যাচিভেবল', 'Relevant': 'রেলেভেন্ট', 'Time-bound': 'টাইম বাউন্ড', 'Target Audience': 'টার্গেট অডিয়েন্স', 'Business Model': 'বিজনেস মডেল', 'Business Objective': 'বিজনেস অবজেক্টিভ', 'Marketing Strategy': 'মার্কেটিং স্ট্র্যাটেজি', 'Strategy': 'স্ট্র্যাটেজি', 'Tactic': 'ট্যাকটিক', 'Customer Persona': 'কাস্টমার পারসোনা', 'Positioning': 'পজিশনিং', 'Revenue': 'রেভিনিউ', 'Search Intent': 'সার্চ ইনটেন্ট', 'Lead Nurturing': 'লিড নার্চারিং', 'Google Ads': 'গুগল অ্যাডস', 'Online Learning Hub': 'অনলাইন লার্নিং হাব', 'Second Sprout': 'সেকেন্ড স্প্রাউট', 'Subscription': 'সাবস্ক্রিপশন', 'Ecommerce': 'ইকমার্স', 'Strengths': 'স্ট্রেংথস', 'Weaknesses': 'উইকনেসেস', 'Opportunities': 'অপরচুনিটিজ', 'Threats': 'থ্রেটস','Key Performance Indicator':'কি পারফরম্যান্স ইন্ডিকেটর','Cost per Acquisition':'কস্ট পার অ্যাকুইজিশন','Conversion Rate':'কনভার্শন রেট','Customer Journey':'কাস্টমার জার্নি','Customer Retention':'কাস্টমার রিটেনশন','Qualified Lead':'কোয়ালিফায়েড লিড','Marketing Funnel':'মার্কেটিং ফানেল','Call to Action':'কল টু অ্যাকশন','Bottom of the Funnel':'বটম অফ দা ফানেল','Middle of the Funnel':'মিডল অফ দা ফানেল','Top of the Funnel':'টপ অফ দা ফানেল','Google Docs':'গুগল ডক্স','PowerPoint':'পাওয়ার পয়েন্ট','PDF':'পি ডি এফ','Google':'গুগল','YouTube':'ইউটিউব','TechZone':'টেকজোন','TOFU':'টোফু','MOFU':'মোফু','BOFU':'বোফু','SEO':'এস ই ও','KPI':'কে পি আই','Lead':'লিড','Awareness':'অ্যাওয়ারনেস','Consideration':'কনসিডারেশন','Conversion':'কনভার্শন','Retention':'রিটেনশন','Loyalty':'লয়্যালটি','Advocacy':'অ্যাডভোকেসি'}
def comp(t): return t.replace('\u09a1\u09bc','\u09dc').replace('\u09a2\u09bc','\u09dd').replace('\u09af\u09bc','\u09df')   # the voice only knows the one-letter forms
def say(t):
    t=t.replace('{}','')
    for a in sorted(SAY,key=len,reverse=True): t=re.sub(a+'-এ',SAY[a]+'\u09c7',t); t=re.sub(a+r'-(?=[\u0980-\u09ff])',SAY[a],t); t=t.replace(a,SAY[a])   # an ending -এ becomes its vowel sign
    t=re.sub('(এক|দুই|চার)শো',r'\1শত',t)   # the voice swallows the short form of a hundred
    t=t.replace('না-ও','নাও').replace('-',' ')
    assert not re.search('[A-Za-z0-9]',t),t
    return comp(t).strip()
def init():
    global R,V,BL
    import onnxruntime as ort
    o=ort.SessionOptions(); o.intra_op_num_threads=1; R=ort.InferenceSession(M+'male.onnx',o); V=json.load(open('tts/bn/vocab.json')); 
def run(t,scale=1.0):
    ids=[V[c] for c in t if c in V]; miss={c for c in t if c not in V}
    if miss: print('missing characters',miss,t[:30])
    x=[V['<BLNK>']]*(2*len(ids)+1); x[1::2]=ids; x=np.array([x],np.int64)
    np.random.seed(1); return R.run(None,{'input':x,'input_lengths':np.array([x.shape[1]],np.int64),'scales':np.array([.5,scale,.6],np.float32)})[0].squeeze()
SC=float(os.environ.get('SCALE','1.0'))
def trim(w,a=400,b=900):
    ix=np.where(np.abs(w)>.012)[0]; return w[max(0,ix[0]-a):ix[-1]+b]
def job(a):
    # each sentence is spoken on its own, so that pauses and cue times are exact
    i,j,t=a; parts=re.split(r'(?<=[।?!]) ',t); out=[]; cues=[]; pos=0
    for n,p in enumerate(parts):
        s=say(p); w=trim(run(s,SC)); L=len(w)
        q=p.split('{}'); acc=''
        for z in q[:-1]: acc+=z; cues.append((pos+(L*len(say(acc))/len(s) if acc.strip() else 0)))
        out.append(w); pos+=L
        if n<len(parts)-1: g=int(22050*.34); out.append(np.zeros(g,'float32')); pos+=g
    w=np.concatenate(out); w=w/np.abs(w).max()*.62; w=resample_poly(w,160,147).astype('float32'); T=len(w)/24000
    sf.write(W+f'wav/{i:02d}_{j}.wav',w,24000); return i,j,T,[c/pos for c in cues],''
if __name__=='__main__':
    jobs=[(i,j,t) for i,(_,_,L) in enumerate(S) for j,t in enumerate(L)]; only=sys.argv[1].split(',') if len(sys.argv)>1 else None
    old={(r[0],r[1]):r for r in (json.load(open(W+'tts.json')) if only else [])}
    with ProcessPoolExecutor(int(os.environ.get('N','4')),initializer=init) as ex:
        for r in ex.map(job,[x for x in jobs if not only or f'{x[0]}_{x[1]}' in only]): old[r[0],r[1]]=r
    json.dump([old[k] for k in sorted(old)],open(W+'tts.json','w')); print(len(old),sum(r[2] for r in old.values()))
