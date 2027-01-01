"""按對時結果把每句分成幾段，段與段之間加 0.6 秒停頓。用法見 align.py。"""
import json,sys,os,glob,subprocess,re,numpy as np
from align import *
if sys.argv[1]=='merge':
    d={}
    for f in glob.glob(f'{TMP}/seg*.json'): d.update(json.load(open(f)))
    rows=[f' {json.dumps(k)}: '+json.dumps({'pace':d[k]['pace'],'parts':d[k]['parts']},ensure_ascii=False) for k in sorted(d)]
    open(root+'/dictation-slow/timing.json','w').write('{\n'+',\n'.join(rows)+'\n}\n'); sys.exit(print(len(d)))
T=texts(); N=int(sys.argv[2]); ids=list(T)[int(sys.argv[1])::N]
pre={}
for f in glob.glob(f'{TMP}/al*.json'): pre.update(json.load(open(f)))
out_dir=root+'/dictation-slow'; os.makedirs(out_dir,exist_ok=True)
STICK_L={'di','ke','dari','untuk','yang','dengan','oleh','pada','dalam','tanpa','pakai','tentang','bagi','antara','sangat','terlalu','lebih','tidak','bukan','belum','sudah','akan','sedang','telah','dan','atau','tetapi','para','sebuah','seorang','seekor','pak','bu','ibu','bapak','mas','mbak','jam','hari','tanggal','nomor','paling','sebagai','oleh','agar','karena','sejumlah','mau','boleh','bisa','harus','setelah','sebelum','kepada','hanya','masih','jangan','hingga','sampai','salah','dini','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan'}
STICK_R={'ini','itu','saya','anda','kami','kita','mereka','dia','kamu','lagi','sekali','orang','ekor','buah','puluh','ratus','ribu','juta','persen','belas','satu','tersebut','rupiah','baru','lama','global','hadir','dulu','penting','sendiri','depan','hotel','nya'}
def refine(a,t,spread):
    # snap to quietest 20 ms inside a window that follows how sure the alignment is
    w=int(SR*min(.07,.03+spread)); c=int(t*SR); e=np.convolve(a**2,np.ones(320)/320,'same'); lo=max(0,c-w); return (lo+int(np.argmin(e[lo:c+w])))/SR
def separately(a,ws,voice):
    parts=[];st=[];n=0
    for w in ws:
        r,_=synth([w],voice);s,e=trim(r);st.append(n);parts.append(r[s:e]);n+=e-s
    r=np.concatenate(parts);s,e=trim(a);P,c=dtw(feat(r),feat(a[s:e]));P=np.array(P)
    return [s/SR]+[(P[P[:,0]==min(x//H,P[-1,0]),1].mean()*H+s)/SR for x in st[1:]]+[e/SR]
PAIR={('tanda','tangan'),('rumah','sakit'),('terima','kasih'),('dini','hari'),('konferensi','pers'),('media','sosial'),('luar','negeri'),('makan','pagi'),('gunung','api'),('lalu','lintas'),('nasi','goreng'),('es','teh'),('apa','kabar'),('pusat','kota'),('berita','baru'),('kode','etik'),('tanah','longsor'),('harga','beras'),('harga','cabai'),('belum','ada'),('air','panas'),('di','depan'),('depan','hotel'),('klinik','sendiri')}
def plan(ws,t,sp,commas,db):
    n=len(ws);best=[(0,None)]+[(1e9,None)]*n
    for j in range(1,n+1):
        for i in range(max(0,j-4),j):
            d=t[j]-t[i]; c=abs(d-.62)*1.2+{1:0,2:0,3:.25,4:.9}[j-i]
            if d<.28: c+=1.5
            if j<n:
                c+=max(0,sp[j]-.04)*12+(4 if sp[j]>.1 and db[j]>-25 else 0)+max(0,min(1,(db[j]+10)/20))*.5+(1.5 if (ws[j-1].lower(),ws[j].lower()) in PAIR else 0)
                l,r=ws[j-1].lower(),ws[j].lower()
                if l in STICK_L: c+=1.3
                if r in STICK_R: c+=.7
                if commas[j-1]: c-=1
            if any(commas[k] for k in range(i,j-1)): c+=1
            if best[i][0]+c<best[j][0]: best[j]=(best[i][0]+c,i)
    cuts=[];j=n
    while j: i=best[j][1];cuts.append((i,j));j=i
    return cuts[::-1]
res={}
for id in ids:
    raw=[w for w in T[id].split() if words(w)]; ws=words(T[id]); f=f'{root}/dictation/{id}.mp3'; a=load(f)
    tt=[x for x in pre[id]['t']]
    if len(tt)<4: tt=tt+[separately(a,ws,v) for v in ('id+f2','id','ms+f3','id+m3')]
    tt=np.array(tt); t=np.median(tt,0); sp=np.percentile(tt,85,axis=0)-np.percentile(tt,15,axis=0)
    commas=[bool(re.search(r'[,.?!:;]$',w.rstrip('”"'))) for w in raw]
    env=np.convolve(a**2,np.ones(320)/320,'same');loud=np.percentile(env,90);db=[10*np.log10(env[int(refine(a,x,y)*SR)]/loud+1e-9) for x,y in zip(t,sp)]
    cuts=plan(ws,t,sp,commas,db)
    hi=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','1','-ar','24000','-'],capture_output=True).stdout,np.float32)
    edge=[max(0,t[0]-.05)]+[refine(a,t[i],sp[i]) for i,_ in cuts[1:]]+[min(len(a)/SR,t[-1]+.12)]
    env=np.convolve(a**2,np.ones(320)/320,'same');loud=np.percentile(env,90)
    pieces=[np.zeros(int(.25*24000))];pos=.25;segs=[];q=[]
    for (i,j),s,e in zip(cuts,edge,edge[1:]):
        x=hi[int(s*24000):int(e*24000)].copy();k=int(.008*24000);x[:k]*=np.linspace(0,1,k);x[-k:]*=np.linspace(1,0,k)
        d=len(x)/24000;segs.append([round(pos,3),round(pos+d,3),' '.join(raw[i:j])]);pieces+=[x,np.zeros(int(.6*24000))];pos+=d+.6
        if j<len(ws): q.append([round(float(10*np.log10(env[int(e*SR)]/loud+1e-9)),1),round(float(sp[j]),3)])
    wav=np.concatenate(pieces).astype(np.float32).tobytes()
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','24000','-ac','1','-i','-','-c:a','libmp3lame','-b:a','48k','-map_metadata','-1','-fflags','+bitexact',f'{out_dir}/{id}.mp3'],input=wav,check=True)
    syl=sum(c in 'aiueo' for c in T[id].lower()); res[id]={'pace':round(syl/(t[-1]-t[0]),1),'parts':segs,'q':q}
json.dump(res,open(f'{TMP}/seg{sys.argv[1]}.json','w'),ensure_ascii=False)
