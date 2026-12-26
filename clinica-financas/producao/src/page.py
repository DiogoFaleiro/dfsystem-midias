import re,json,sys,glob
k=sys.argv[1];sc=open(f'src/sc_{k}.js').read()+open('src/engine.js').read()
P='/root/clinica/node_modules/lucide-static/icons/'
import os
names=[n for n in set(re.findall(r"'([a-z0-9-]+)'",sc)) if os.path.exists(P+n+'.svg')]
IC={}
for n in names:
    s=open(P+n+'.svg').read();IC[n]=re.sub(r'\s+',' ',re.search(r'<svg[^>]*>(.*)</svg>',s,re.S)[1])
D=json.load(open(f'out/{k}.json'));tall=k!='longo'
D2='M0 35'+''.join(f' H{x+70} l12 -8 l10 8 h14 l8 10 l14 -40 l14 52 l10 -22 h16 l12 -10 l12 10' for x in range(0,960 if tall else 1920,320))+f' H{1080 if tall else 1920}'
W=1080 if tall else 1920
html=f'''<!doctype html><meta charset=utf8><base href="file:///root/v/"><style>{open('src/style.css').read()}</style><body class="{'tall' if tall else 'wide'}"><div id=st></div><div id=cap></div>
<svg id=ecg viewBox="0 0 {W} 70" preserveAspectRatio="none" style="z-index:9"><path d="{D2}" fill=none stroke="#fff" stroke-opacity=.45 stroke-width=4 stroke-linejoin=round /><path id=ecgp pathLength=1 stroke-dasharray=1 stroke-dashoffset=1 d="{D2 if not tall else D2}" fill=none stroke="#36D7AD" stroke-width=7 stroke-linejoin=round stroke-linecap=round /></svg>
<script>const D={json.dumps(D,ensure_ascii=False)};const IC={json.dumps(IC)};const TOTAL=D.dur+{2.6 if not tall else 1.4};</script><script>{open('src/engine.js').read()}</script><script>{open(f'src/sc_{k}.js').read()}</script><script>build();window.OK=1</script>'''
open(f'out/{k}.html','w').write(html)
