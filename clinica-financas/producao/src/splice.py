import soundfile as sf,numpy as np
SR=44100
L={k:sf.read(f'a/{k}.wav')[0] for k in('longo','s1','s2','fix')}
def sp(x):
    f=x[:len(x)//441*441].reshape(-1,441);r=np.sqrt((f**2).mean(1));return np.sqrt((r[r>.01]**2).mean())
def seg(k,a,b): return L[k][int(a*SR):int(b*SR)].copy()
def fade(x,n=300):
    x[:n]*=np.linspace(0,1,n);x[-n:]*=np.linspace(1,0,n);return x
def build(k,reps,head=.0,tail=.6):
    out=[];p=0;ref=sp(L[k]);marks=[]
    for (a0,a1,fa,fb,g0,g1) in reps:   # troca [a0,a1] do original por fix[fa,fb] com respiro g0/g1
        if a0>p: out.append(fade(seg(k,p,a0)))
        s=seg('fix',fa,fb);s=s*(ref/sp(s));marks.append((sum(map(len,out))/SR,))
        out+= [np.zeros(int(g0*SR)),fade(s),np.zeros(int(g1*SR))];p=a1
    out.append(fade(seg(k,p,len(L[k])/SR)));y=np.concatenate(out);sf.write(f'a/{k}_f.wav',y,SR);print(k,len(y)/SR,marks)
build('longo',[(0,8.9,0,8.18,0,.62),(159.75,164.10,10.19,14.32,.38,.12),(180.45,191.30,16.16,26.62,.2,.12)])
build('s1',[(36.45,41.08,28.51,33.10,.12,.12)])
build('s2',[(34.95,39.35,34.79,38.66,.28,.15)])
