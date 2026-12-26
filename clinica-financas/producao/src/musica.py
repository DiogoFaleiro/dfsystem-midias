# Trilhas alegres (tom maior, com ritmo). Troca a trilha antiga, que o Diogo achou melancolica (26/12/2026).
import numpy as np
from scipy.signal import butter,sosfilt,lfilter
SR=44100;m=lambda n:440*2**((n-69)/12)
def env(n,a,k):
    t=np.arange(n)/SR;return np.minimum(1,t/a)*np.exp(-t*k)
def marimba(n,d=.7,v=1):
    N=int(d*SR);t=np.arange(N)/SR;f=m(n)
    return v*(np.sin(2*np.pi*f*t)*env(N,.002,6)+.35*np.sin(2*np.pi*f*4*t)*env(N,.001,22)+.10*np.sin(2*np.pi*f*10*t)*env(N,.001,50))
def corda(n,d=.9,v=1,g=.992,seed=1):
    S2=2*SR;p=int(round(S2/m(n)-.5));N=int(d*S2);x=np.zeros(N);x[:p]=np.random.default_rng(seed+n).uniform(-1,1,p)
    x=lfilter([.5,.5],[1],x);c=np.zeros(p+2);c[0]=1;c[p]=-g*.5;c[p+1]=-g*.5
    x=sosfilt(butter(4,16000,fs=S2,output='sos'),lfilter([1],c,x))[::2];return v*x*env(len(x),.001,2.2)
def baixo(n,d=.4,v=1):
    N=int(d*SR);t=np.arange(N)/SR;f=m(n);return v*(np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)+.12*np.sin(6*np.pi*f*t))*env(N,.006,4)*np.minimum(1,(d-t)/.03)
def bumbo(v=1):
    N=int(.22*SR);t=np.arange(N)/SR;return v*np.sin(2*np.pi*(52*t+ (95/32)*(1-np.exp(-32*t))))*env(N,.001,16)
R=np.random.default_rng(7);_n=R.standard_normal(SR)
hp=lambda x,f:sosfilt(butter(2,f,'high',fs=SR,output='sos'),x);bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def palma(v=1):
    N=int(.16*SR);x=bp(_n[:N],900,3800)*env(N,.001,30);y=x.copy()
    for d in(.011,.021): k=int(d*SR);y[k:]+=x[:-k]*.7
    return v*y*.8
def chocalho(v=1): N=int(.06*SR);return v*hp(_n[2000:2000+N],6500)*env(N,.008,60)*.5
def compor(D,bpm,prog,estilo):
    b=60/bpm;N=int((D+4)*SR);y=np.zeros((N,2))
    def add(x,t,p=.5,g=1):
        i=int(t*SR)
        if i>=N:return
        x=x[:N-i]*g;y[i:i+len(x),0]+=x*np.cos(p*np.pi/2)*1.41;y[i:i+len(x),1]+=x*np.sin(p*np.pi/2)*1.41
    nb=int((D+2)/(4*b))+1
    for k in range(nb):
        t=k*4*b;r,ch,mel=prog[k%len(prog)];cheio=k>=1;melodia=(k//4)%2==1 or k<4
        if estilo=='leve':
            for q in(.5,1.5,2.5,3.5):
                for j,n in enumerate(ch): add(corda(n,.35,.20),t+q*b+j*.008,.3)
            for q,n in((0,r),(1.5,r+7),(2,r+12),(3,r+7)): add(baixo(n,.36,.42),t+q*b)
            if melodia:
                for q,n in mel: add(marimba(n,.8,.30),t+q*b,.66)
            if cheio:
                for q in(0,2): add(bumbo(.6),t+q*b)
                for q in(1,3): add(palma(.32),t+q*b,.52)
                for q in range(8): add(chocalho(.20 if q%2 else .11),t+q*.5*b,.7)
        else:
            for q in range(8):
                n=ch[[0,2,1,2,0,2,1,2][q]]+(12 if q in(3,6) else 0);add(corda(n,.28,.30 if q%2==0 else .22),t+q*.5*b,.32 if q%2 else .6)
            for q in(0,1.5,3):
                for j,n in enumerate(ch): add(marimba(n+12,.6,.12),t+q*b,.4+.1*j)
            for q in range(8): add(baixo(r+(12 if q%4==3 else 0),.22,.36),t+q*.5*b)
            if melodia:
                for q,n in mel: add(marimba(n,.9,.24),t+q*b,.7)
            if cheio:
                for q in range(4): add(bumbo(.55),t+q*b)
                for q in(1,3): add(palma(.28),t+q*b,.5)
                for q in range(4): add(chocalho(.24),t+(q+.5)*b,.68)
    y=y-.5*sosfilt(butter(1,[1100,3600],'band',fs=SR,output='sos'),y,axis=0)  # abre espaco para a voz
    e=int(b*.75*SR);w=y.copy();w[e:]+=y[:-e][:,::-1]*.16
    w=sosfilt(butter(2,[45,9000],'band',fs=SR,output='sos'),w,axis=0);w=np.tanh(w/np.percentile(np.abs(w),99.8)*.9)
    return w/np.abs(w).max()
# (baixo, acorde, melodia[(tempo,nota)]) so acordes maiores e com 6a/9a
LEVE=[(48,[64,67,72],[(0,76),(1,79),(1.5,81),(2.5,79)]),(53,[65,69,72],[(0,77),(1,81),(2,84),(3,81)]),(48,[64,67,72],[(0,79),(.5,76),(1.5,79),(2.5,84)]),(43,[62,67,71],[(0,83),(1,79),(2,74),(3,79)])]
MODERNA=[(50,[62,66,69],[(0,81),(1.5,78),(3,81)]),(45,[61,64,69],[(0,85),(1.5,81),(3,76)]),(43,[62,67,71],[(0,83),(1.5,86),(3,83)]),(45,[61,64,69],[(0,81),(1.5,85),(3,88)])]
leve=lambda D:compor(D,112,LEVE,'leve')
moderna=lambda D:compor(D,104,MODERNA,'moderna')
