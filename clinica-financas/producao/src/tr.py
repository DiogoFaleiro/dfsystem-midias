import sherpa_onnx,soundfile as sf,sys,json,glob
P=glob.glob('/tmp/sherpa-onnx-nemo*')[0]+'/'
r=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=P+'encoder.int8.onnx',decoder=P+'decoder.int8.onnx',joiner=P+'joiner.int8.onnx',tokens=P+'tokens.txt',num_threads=2,model_type='nemo_transducer')
def tr(f,cuts):
    x,sr=sf.read(f,dtype='float32');W=[]
    for a,b in cuts:
        s=r.create_stream();s.accept_waveform(sr,x[int(a*sr):int(b*sr)]);r.decode_stream(s)
        for t,ts in zip(s.result.tokens,s.result.timestamps):
            if t.startswith((' ','▁')) or not W: W.append([t.strip(' ▁'),round(a+ts,2)])
            else: W[-1][0]+=t
    return W
if __name__=='__main__':
    import subprocess,re
    f=sys.argv[1];x,sr=sf.read(f);D=len(x)/sr
    o=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','silencedetect=n=-42dB:d=0.35','-f','null','-'],capture_output=True,text=True).stderr
    st=[float(v) for v in re.findall(r'silence_start: ([\d.]+)',o)];en=[float(v) for v in re.findall(r'silence_end: ([\d.]+)',o)]
    mid=[(a+b)/2 for a,b in zip(st,en)];c=[0]
    for i,m in enumerate(mid):
        if m-c[-1]>12: c.append(m)
    c.append(D);W=tr(f,list(zip(c,c[1:])))
    json.dump(W,open(f.replace('.wav','_asr.json'),'w'),ensure_ascii=False);print(' '.join(f'{w}@{t}' for w,t in W))
