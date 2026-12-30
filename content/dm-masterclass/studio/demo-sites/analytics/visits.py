#!/usr/bin/env python3
"""Sends about eight weeks of invented visits to the local Matomo of lesson 2.9, then sets it up for the recordings.
Usage: visits.py <password file> <last day, YYYY-MM-DD>. All visits are fictional training data."""
import sys,json,random,ssl,urllib.request,urllib.parse,datetime as D,subprocess,hashlib
pw=open(sys.argv[1]).read().strip(); END=D.date.fromisoformat(sys.argv[2]); S='https://stats.learninghub.example/'; U='https://learninghub.example'
random.seed(29); op=urllib.request.build_opener(urllib.request.ProxyHandler({}),urllib.request.HTTPSHandler(context=ssl._create_unverified_context()))
def post(u,d,raw=False): return op.open(S+u,d if raw else urllib.parse.urlencode(d).encode(),timeout=120).read().decode()
tok=json.loads(post('index.php',dict(module='API',method='UsersManager.createAppSpecificTokenAuth',userLogin='trainer',passwordConfirmation=pw,description='lesson',format='json')))['value']
api=lambda m,**k: json.loads(post('index.php',dict(module='API',method=m,format='json',token_auth=tok,**k)))
if not api('Goals.getGoals',idSite=1): print(api('Goals.addGoal',idSite=1,name='Course question sent',matchAttribute='event_action',pattern='generate_lead',patternType='exact'))
T={'/':'Online Learning Hub','/courses/':'Our courses','/courses/digital-marketing-foundations/':'Digital Marketing Foundations','/courses/web-basics/':'Web Basics','/courses/writing-for-work/':'Writing for Work','/blog/seo-checklist/':'Free SEO checklist','/contact/':'Ask about a course'}
C='/courses/digital-marketing-foundations/'; B='/blog/seo-checklist/'
UA=['Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36','Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36','Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Mobile/15E148 Safari/604.1','Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Safari/605.1.15']
# channel: visits a day (first weeks, last weeks), landing pages, chance to stay, chance to ask a question, referrer or campaign
CH=[('org',9,19,[(B,.72),(C,.16),('/',.12)],.34,.035,'https://www.google.com/'),('dir',6,6,[('/',.8),('/courses/',.2)],.55,.05,''),('ref',2.5,3,[(C,.6),('/',.4)],.6,.06,'https://careerblog.example/online-courses'),('soc',5,5,[(B,.5),('/',.5)],.3,.015,'https://www.facebook.com/'),('mail',2.5,3.5,[(C,.9),('/',.1)],.82,.13,'?utm_source=newsletter&utm_medium=email&utm_campaign=december-newsletter'),('paid',3,3,[(C,1)],.5,.06,'?utm_source=google&utm_medium=cpc&utm_campaign=course-search')]
R=[];ids=[]
for n in range(59,-1,-1):
    day=END-D.timedelta(n); k=min(1,max(0,(42-n)/30)) if n<42 else 0; w=.62 if day.weekday()>4 else 1.08
    for ch,a,b,land,stay,lead,ref in CH:
        x=(a+(b-a)*k)*w*random.uniform(.75,1.25); x=int(x)+(random.random()<x%1)
        for _ in range(x):
            old=ids and random.random()<.2; v=random.choice(ids) if old else hashlib.md5(str(random.random()).encode()).hexdigest()[:16]; ids.append(v)
            t=D.datetime.combine(day,D.time(random.choices(range(24),[1,1,1,1,1,2,4,7,9,10,10,10,9,9,9,9,9,10,11,12,11,8,5,2])[0],random.randrange(60),random.randrange(60)))
            if t.date()==END and t.hour>20: t=t.replace(hour=19)
            ua=UA[int(v,16)%4]; ip=f'203.0.113.{int(v[:4],16)%250+1}'; first=True
            def hit(u,**k):
                global R
                q=dict(idsite=1,rec=1,apiv=1,url=U+u,_id=v,cdt=t.strftime('%Y-%m-%d %H:%M:%S'),ua=ua,cip=ip,lang=random.choice(['en-GB','en-GB','en-US','de-DE']),res=random.choice(['1920x1080','1440x900','390x844']),send_image=0,urlref=refu,**k); R.append('?'+urllib.parse.urlencode(q))
            p=random.choices([l[0] for l in land],[l[1] for l in land])[0]; refu=ref if ref.startswith('http') else ''; hit(p+(ref if ref.startswith('?') else ''),action_name=T[p])
            if p==B and random.random()<.22: t+=D.timedelta(seconds=random.randint(20,90)); hit(p,download=U+'/files/seo-checklist.pdf')
            while random.random()<stay:
                t+=D.timedelta(seconds=random.randint(15,160)); refu=U+p; p=random.choice([q for q in (C,C,'/courses/','/','/courses/web-basics/','/courses/writing-for-work/','/contact/') if q!=p]); hit(p,action_name=T[p])
            if random.random()<lead:
                t+=D.timedelta(seconds=60); refu=U+p; hit('/contact/',action_name=T['/contact/']); t+=D.timedelta(seconds=70); hit('/contact/',e_c='Form',e_a='generate_lead',e_n='course_question',ca=1)
print(len(R),'requests')
for i in range(0,len(R),400): r=json.loads(post('matomo.php',json.dumps(dict(requests=R[i:i+400],token_auth=tok)).encode(),True)); assert not r['invalid'],r
print(api('VisitsSummary.get',idSite=1,period='range',date=f'{END-D.timedelta(27)},{END}'))
print(api('VisitsSummary.get',idSite=1,period='range',date=f'{END-D.timedelta(55)},{END-D.timedelta(28)}'))
