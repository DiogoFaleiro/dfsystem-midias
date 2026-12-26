import re
from playwright.sync_api import sync_playwright
P='/root/clinica/node_modules/lucide-static/icons/'
ic=lambda n,s:f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="#393939" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+re.search(r'<svg[^>]*>(.*)</svg>',open(P+n+'.svg').read(),re.S)[1]+'</svg>'
css=open('src/style.css').read()
card=lambda n,t,x,y,r:f'<div class="card" style="position:absolute;left:{x}px;top:{y}px;transform:rotate({r}deg);padding:20px 30px;display:flex;gap:20px;align-items:center;box-shadow:0 10px 0 rgba(57,57,57,.2)">{ic(n,76)}<span class="big" style="font-size:54px">{t}</span></div>'
h=f'''<!doctype html><meta charset=utf8><base href="file:///root/v/"><style>{css}</style><body style="--W:1280px;--H:720px"><div class=sc>
<div style="position:absolute;left:60px;top:76px"><div class=k style="font-size:96px">Contas de</div><div class="k inv" style="font-size:96px">janeiro</div></div>
<div class=big style="position:absolute;left:64px;top:335px;font-size:62px">4 exames antes<br>de pagar</div>
<div class=tag style="position:absolute;left:64px;top:535px;background:#36D7AD;font-size:52px">Calcule em 10 min</div>
{card('car','IPVA',925,52,-5)}{card('house','IPTU',860,215,4)}{card('backpack','Escola',835,370,-4)}{card('credit-card','Cartão',800,525,4)}
</div><img src="logo.png" style="position:absolute;left:636px;top:500px;width:140px"></body>'''
open('out/thumb.html','w').write(h)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files']);g=b.new_page(viewport={'width':1280,'height':720});g.goto('file:///root/v/out/thumb.html');g.wait_for_timeout(600);g.screenshot(path='out/capa.jpg',type='jpeg',quality=92);b.close()
