import numpy as np,soundfile as sf,json,subprocess,sys
from scipy.signal import butter,sosfilt
SR=44100;rng=np.random.default_rng(4)
m=lambda n:440*2**((n-69)/12)
def note(f,d,v=1,att=.012):
    t=np.arange(int(d*SR))/SR;e=np.exp(-t*1.5)*np.minimum(1,t/att)
    return v*e*(np.sin(2*np.pi*f*t+1.1*np.exp(-t*4)*np.sin(2*np.pi*f*t))+.25*np.sin(4*np.pi*f*t)*np.exp(-t*3)+.08*np.sin(2*np.pi*f*7*t)*np.exp(-t*14))
def pad(f,d):
    t=np.arange(int(d*SR))/SR;e=np.minimum(1,t/1.2)*np.minimum(1,(d-t)/1.2);return e*sum(np.sin(2*np.pi*f*(1+c)*t+p) for c,p in((-.002,0),(.002,1),(0,2)))/3
CH=[(48,[64,67,71,74]),(45,[64,67,72,76]),(41,[64,69,72,76]),(43,[62,67,71,74])]
def music(D):
    beat=60/76;bar=4*beat;N=int((D+8)*SR);y=np.zeros((N,2));add=lambda x,t,p:None
    def add(x,t,p):
        i=int(t*SR);x=x[:max(0,N-i)];y[i:i+len(x),0]+=x*(1-p);y[i:i+len(x),1]+=x*p
    b=0
    while b*bar<D+4:
        r,c=CH[(b//1)%4];t=b*bar
        add(note(m(r),bar*1.1,.5),t,.5);add(note(m(r+7),bar,.22),t+2*beat,.5)
        for n in c: add(pad(m(n-12),bar+1.2)*.10,t,.5)
        pat=[(0,0),(1,1),(1.5,2),(2.5,3),(3,1),(3.5,2)] if b%4!=3 else [(0,0),(1,2),(2,3),(3,1)]
        for q,k in pat: add(note(m(c[k]),1.8,.22*(.8+.3*rng.random())),t+q*beat+rng.random()*.008,.3+.13*k)
        if b>=2:
            for q in range(4):
                h=rng.standard_normal(int(.05*SR))*np.exp(-np.arange(int(.05*SR))/SR*90)*.02;add(h,t+(q+.5)*beat,.62)
        b+=1
    y=sosfilt(butter(2,[70,4200],'band',fs=SR,output='sos'),y,axis=0);d=int(.19*SR);w=y.copy()
    for k in range(1,5): w[d*k:]+=y[:-d*k][:,::-1]*.28**k*1.3
    return w/np.abs(w).max()
def go(k,T,cuts,trilha=None,vol=.17,saida=None,duck=.55):
    trilha=trilha or music;saida=saida or k
    v=sf.read(f'a/{k}_f.wav')[0];N=int(T*SR);V=np.zeros(N);V[:len(v)]=v[:N]
    V=sosfilt(butter(2,75,'high',fs=SR,output='sos'),V);rms=np.sqrt((V[np.abs(V)>.01]**2).mean());V*=.13/rms
    e=np.sqrt(np.convolve(V**2,np.ones(4410)/4410,'same'));env=np.clip(e/.05,0,1);env=np.convolve(env,np.ones(13230)/13230,'same')
    M=trilha(T)[:N]*vol;M*=(1-duck*env)[:,None];f=np.ones(N);f[:SR]=np.linspace(0,1,SR);f[-2*SR:]=np.linspace(1,0,2*SR);M*=f[:,None]
    X=M+V[:,None]
    P='/home/claude/dfsystem-midias/producao/terca-fiscal-template/public/sfx/'
    wh,s1=sf.read(P+'whoosh.wav');wh=wh if wh.ndim==2 else np.stack([wh]*2,1);wh=wh/np.abs(wh).max()*.05
    if s1!=SR: wh=np.stack([np.interp(np.arange(0,len(wh),s1/SR),np.arange(len(wh)),wh[:,c]) for c in(0,1)],1)
    for t in cuts:
        i=int(max(0,t-.05)*SR);w=wh[:N-i];X[i:i+len(w)]+=w
    sf.write(f'out/{saida}_mix.wav',X*.8/max(.8,np.abs(X).max()),SR)
    j=subprocess.run(['ffmpeg','-hide_banner','-i',f'out/{saida}_mix.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;j=json.loads(j[j.rindex('{'):])
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'out/{saida}_mix.wav','-af',f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}",'-ar','48000','-c:a','aac','-b:a','192k',f'out/{saida}.m4a'])
    print(k,j['input_i'],T,subprocess.run(f"ffmpeg -hide_banner -i out/{saida}.m4a -af ebur128=peak=true -f null - 2>&1|grep -E '^ +(I:|Peak:)'|tr -s ' \n' ' '",shell=True,capture_output=True,text=True).stdout)
