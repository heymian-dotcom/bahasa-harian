"""聽寫音檔逐詞對時：用 espeak-ng 讀同一句作參照（知道每個詞的時間），再以 DTW 對上原聲。

只在換了聽寫音檔時才要再跑，App 和部署都用不到。需要 python3、numpy、ffmpeg、libespeak-ng1。
  python3 scripts/audio/align.py <第幾份> <共幾份>   → 暫存 al<第幾份>.json
  python3 scripts/audio/split.py <第幾份> <共幾份>   → content/dictation-slow/*.mp3 和 seg<第幾份>.json
  python3 scripts/audio/split.py merge               → content/dictation-slow/timing.json
例：共 4 份，就同時跑 0 4、1 4、2 4、3 4。
"""
import json,glob,os,subprocess,sys,re,tempfile,numpy as np
from ctypes import *
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','content')
TMP=os.path.join(tempfile.gettempdir(),'indo-audio'); os.makedirs(TMP,exist_ok=True)
SR=16000
class Ev(Structure):
    _fields_=[('type',c_int),('uid',c_uint),('text_position',c_int),('length',c_int),('audio_position',c_int),('sample',c_int),('user_data',c_void_p),('id',c_char*8)]
lib=CDLL('libespeak-ng.so.1'); rate=lib.espeak_Initialize(1,500,None,0)
CB=CFUNCTYPE(c_int,POINTER(c_short),c_int,POINTER(Ev)); buf=[];evs=[]
def cb(w,n,e):
    if w and n: buf.append(np.ctypeslib.as_array(w,(n,)).copy())
    i=0
    while e[i].type!=0:
        if e[i].type==1: evs.append((e[i].text_position,e[i].sample))
        if e[i].type in(5,): evs.append((-1,e[i].sample))
        i+=1
    return 0
_cb=CB(cb); lib.espeak_SetSynthCallback(_cb)
def synth(words,voice):
    lib.espeak_SetVoiceByName(voice.encode()); lib.espeak_SetParameter(1,170,0)
    buf.clear();evs.clear(); t=' '.join(words).encode()
    lib.espeak_Synth(t,len(t)+1,0,1,0,1,None,None); lib.espeak_Synchronize()
    a=np.concatenate(buf).astype(np.float32)/32768; w=[s/rate for p,s in evs if p>=0]
    idx=np.linspace(0,len(a)-1,int(len(a)*SR/rate)); return np.interp(idx,np.arange(len(a)),a),w
H=160
def mel():
    f=np.fft.rfftfreq(512,1/SR);m=lambda x:2595*np.log10(1+x/700);p=np.linspace(m(80),m(7000),28);hz=700*(10**(p/2595)-1)
    return np.array([np.clip(np.minimum((f-hz[i])/(hz[i+1]-hz[i]),(hz[i+2]-f)/(hz[i+2]-hz[i+1])),0,None) for i in range(26)])
M=mel();D=np.array([[np.cos(np.pi*k*(n+.5)/26) for n in range(26)] for k in range(1,14)])
def feat(a):
    a=np.append(a[0],a[1:]-.97*a[:-1]); n=1+max(0,(len(a)-400)//H); fr=np.stack([a[i*H:i*H+400] for i in range(n)])*np.hanning(400)
    L=np.log((np.abs(np.fft.rfft(fr,512))**2)@M.T+1e-7); c=L@D.T; e=L.mean(1,keepdims=True); c=np.hstack([c,e*2]); d=np.gradient(c,axis=0)
    X=np.hstack([c,d*2]); return (X-X.mean(0))/(X.std(0)+1e-6)
def trim(a):
    e=np.sqrt(np.convolve(a**2,np.ones(160)/160,'same')); v=np.where(e>.006)[0]; return v[0],v[-1]
def dtw(X,Y):
    C=np.sqrt(((X[:,None]-Y[None])**2).mean(2)); n,m=C.shape; A=np.full((n+1,m+1),1e9);A[0,0]=0;B=np.zeros((n,m),int)
    for i in range(n):
        for j in range(m):
            o=(A[i,j],A[i,j+1]+.15,A[i+1,j]+.15);k=int(np.argmin(o));A[i+1,j+1]=C[i,j]+o[k];B[i,j]=k
    i,j=n-1,m-1;P=[]
    while i>=0 and j>=0:
        P.append((i,j));k=B[i,j];i-=k!=2;j-=k!=1
    return P[::-1],A[n,m]/(n+m)
def load(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout,np.float32)
def words(t): return [w for w in re.sub(r'[“”",.?!:;]','',t).split()]
def align(a,ws,voice):
    r,w=synth(ws,voice)
    if len(w)!=len(ws): return None
    s,e=trim(a); rs,re_=trim(r); P,c=dtw(feat(r[rs:re_]),feat(a[s:e])); P=np.array(P)
    out=[]
    for t in w[1:]:
        k=(t*SR-rs)/H; js=P[P[:,0]==int(round(min(max(k,0),P[-1,0]))),1]; out.append((js.mean()*H+s)/SR)
    return np.array([s/SR]+out+[e/SR]),c
def texts():
    d={}
    for f in sorted(glob.glob(root+'/L*/*.json')):
        j=json.load(open(f))
        for x in j['exercises']+(j.get('journalistTask') or {}).get('exercises',[]):
            if x['type']=='dictation': d[x['id']]=x['text']
    return d
if __name__=='__main__':
    T=texts(); ids=list(T)[int(sys.argv[1])::int(sys.argv[2])]; res={}
    for id in ids:
        a=load(f'{root}/dictation/{id}.mp3'); ws=words(T[id]); rs=[]
        for v in ('id+f2','id','ms+f3','id+m3'):
            x=align(a,ws,v)
            if x: rs.append(x[0].tolist())
        res[id]={'words':ws,'t':rs}
    json.dump(res,open(f'{TMP}/al{sys.argv[1]}.json','w'))
