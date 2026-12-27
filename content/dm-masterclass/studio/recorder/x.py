# Moves the real pointer and types on the virtual screen. Reads one JSON command per line, answers "ok".
import sys,json,time,math
from Xlib import X,XK,display
from Xlib.ext import xtest
d=display.Display(sys.argv[1]); px,py=[float(v) for v in sys.argv[2:4]]
def mv(x,y): xtest.fake_input(d,X.MotionNotify,x=int(round(x)),y=int(round(y))); d.sync()
NAMES={'|':'bar','$':'dollar','^':'asciicircum','*':'asterisk','_':'underscore','%':'percent','&':'ampersand','=':'equal','(':'parenleft',')':'parenright',';':'semicolon','"':'quotedbl','+':'plus',' ':'space','.':'period',',':'comma','-':'minus','/':'slash','?':'question','!':'exclam','@':'at',':':'colon','#':'numbersign','\n':'Return',"'":'apostrophe'}
def key(sym,down): xtest.fake_input(d,X.KeyPress if down else X.KeyRelease,d.keysym_to_keycode(sym)); d.sync()
def tap(ks):
    s=XK.string_to_keysym(ks); kc=d.keysym_to_keycode(s); sh=d.keycode_to_keysym(kc,0)!=s
    if sh: key(XK.XK_Shift_L,1)
    key(s,1); key(s,0)
    if sh: key(XK.XK_Shift_L,0)
mv(px,py)
for l in sys.stdin:
    c=json.loads(l); o=c['o']
    if o in('move','drag'):
        x,y,T=c['x'],c['y'],c.get('t',.7); x0,y0=px,py; t0=time.time()
        if o=='drag': xtest.fake_input(d,X.ButtonPress,1); d.sync(); time.sleep(.15); t0=time.time()
        while True:
            p=min(1,(time.time()-t0)/T); q=p*p*(3-2*p); bend=math.sin(math.pi*q)*min(26,abs(x-x0)*.05)*(o=='move')
            mv(x0+(x-x0)*q,y0+(y-y0)*q-bend)
            if p>=1: break
            time.sleep(1/60)
        px,py=x,y
        if o=='drag': time.sleep(.1); xtest.fake_input(d,X.ButtonRelease,1); d.sync()
    elif o=='click':
        xtest.fake_input(d,X.ButtonPress,1); d.sync(); time.sleep(.07); xtest.fake_input(d,X.ButtonRelease,1); d.sync()
    elif o=='type':
        for ch in c['s']: tap(NAMES.get(ch,ch)); time.sleep(c.get('t',.055))
    elif o=='key':
        ks=[XK.string_to_keysym(k) for k in c['s'].split('+')]
        for k in ks: key(k,1)
        for k in reversed(ks): key(k,0)
    elif o=='wheel':
        b=5 if c['n']>0 else 4
        for _ in range(abs(c['n'])): xtest.fake_input(d,X.ButtonPress,b); xtest.fake_input(d,X.ButtonRelease,b); d.sync(); time.sleep(c.get('t',.09))
    elif o=='hwheel':
        b=7 if c['n']>0 else 6
        for _ in range(abs(c['n'])): xtest.fake_input(d,X.ButtonPress,b); xtest.fake_input(d,X.ButtonRelease,b); d.sync(); time.sleep(c.get('t',.09))
    elif o=='focus':
        w=d.screen().root.query_pointer().child
        if w: w.set_input_focus(X.RevertToParent,X.CurrentTime); d.sync()
    print('ok',flush=True)
