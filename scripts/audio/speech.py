"""產生單詞和句子的內置音檔（Supertonic 3，印尼語，F1），並用語音辨識核對。App 和部署用不到。

需要 ffmpeg、pip install sherpa-onnx numpy，以及 sherpa-onnx 發布頁的三個模型，解壓到 $MODELS：
  sherpa-onnx-supertonic-3-tts-int8-2026-05-11（tts-models）
  sherpa-onnx-whisper-small、sherpa-onnx-omnilingual-asr-1600-languages-300M-ctc-int8-2025-11-12（asr-models）
用法：
  node scripts/audio/speech-list.ts > list.json
  MODELS=... python3 scripts/audio/speech.py list.json words|sentences <第幾份> <共幾份>
已有的音檔會略過。單詞最多試 6 次，取最似的一次；記錄寫在 $MODELS/log-*.jsonl。
"""
import json,os,re,subprocess,sys
import numpy as np, sherpa_onnx as so
M=os.environ['MODELS']; OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','public','speech')
T=M+'/sherpa-onnx-supertonic-3-tts-int8-2026-05-11/'; W=M+'/sherpa-onnx-whisper-small/small-'; O=M+'/sherpa-onnx-omnilingual-asr-1600-languages-300M-ctc-int8-2025-11-12/'
tts=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(
    duration_predictor=T+'duration_predictor.int8.onnx',text_encoder=T+'text_encoder.int8.onnx',vector_estimator=T+'vector_estimator.int8.onnx',
    vocoder=T+'vocoder.int8.onnx',tts_json=T+'tts.json',unicode_indexer=T+'unicode_indexer.bin',voice_style=T+'voice.bin'),num_threads=1)))
def say(text,speed):
    g=so.GenerationConfig(); g.sid=0; g.speed=speed; g.num_steps=8; g.extra={'lang':'id'}
    a=tts.generate(text,g); x=np.array(a.samples,np.float32); sr=a.sample_rate
    v=np.where(np.sqrt(np.convolve(x**2,np.ones(441)/441,'same'))>.006)[0]
    if len(v): x=x[max(0,v[0]-sr//20):v[-1]+sr//8]
    return x/max(1e-3,abs(x).max())*.8,sr
def norm(t): return re.sub(r'[^a-z0-9]','',t.lower())
def hear(r,x,sr):
    pad=np.zeros(sr//3,np.float32); st=r.create_stream(); st.accept_waveform(sr,np.concatenate([pad,x,pad])); r.decode_stream(st); return norm(st.result.text)
def dist(a,b):
    p=list(range(len(b)+1))
    for i,c in enumerate(a,1):
        q=[i]
        for j,e in enumerate(b,1): q.append(min(p[j]+1,q[-1]+1,p[j-1]+(c!=e)))
        p=q
    return p[-1]
def save(name,x,sr):
    f=f'{OUT}/{name}.mp3'
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-ar','24000','-b:a','32k','-map_metadata','-1','-f','mp3',f+'.part'],input=x.tobytes(),check=True)
    os.replace(f+'.part',f)
if __name__=='__main__':
    src,kind,k,n=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); os.makedirs(OUT,exist_ok=True)
    omni=so.OfflineRecognizer.from_omnilingual_asr_ctc(model=O+'model.int8.onnx',tokens=O+'tokens.txt',num_threads=1)
    whisper=so.OfflineRecognizer.from_whisper(encoder=W+'encoder.int8.onnx',decoder=W+'decoder.int8.onnx',tokens=W+'tokens.txt',language='id',num_threads=1) if kind=='words' else None
    TAKES=[('.',1.0),('',1.0),('.',.85),('.',.95),('',.85),('!',.95)] if whisper else [('',.95),('',.9),('',1.0)]
    log=open(f'{M}/log-{kind}-{k}.jsonl','a')
    for name,text in json.load(open(src))[kind][k::n]:
        if os.path.exists(f'{OUT}/{name}.mp3'): continue
        want=norm(text); best=None
        for end,speed in TAKES:
            x,sr=say(text[0].upper()+text[1:]+end if whisper else text,speed); o=hear(omni,x,sr)
            h=hear(whisper,x,sr) if whisper else o
            score=(min(dist(want,h),dist(want,o))*10+dist(want,h)+dist(want,o))/len(want)
            if best is None or score<best[0]: best=(score,x,h,o)
            if want in(h,o) or (not whisper and dist(want,o)<=.2*len(want)): break
        save(name,best[1],sr); log.write(json.dumps([text,best[2],best[3]])+'\n'); log.flush()
