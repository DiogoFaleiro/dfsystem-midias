import re
from playwright.sync_api import sync_playwright
P='/root/clinica/node_modules/lucide-static/icons/'
ic=lambda n,s,c='#393939',w=2.2:f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" style="flex:none">'+re.search(r'<svg[^>]*>(.*)</svg>',open(P+n+'.svg').read(),re.S)[1]+'</svg>'
css=open('src/style.css').read()
card=lambda n,t,c,y:f'<div class="card row" style="position:absolute;left:980px;top:{y}px;width:460px;height:122px;padding:0 28px;gap:24px;box-shadow:0 8px 0 rgba(57,57,57,.16)"><div style="width:78px;height:78px;border-radius:18px;background:{c};display:grid;place-items:center;flex:none">{ic(n,48)}</div><span class="b8" style="font-size:34px">{t}</span></div>'
beat='h70 l14 -10 l12 10 h16 l12 14 l20 -84 l22 108 l16 -38 h18 l16 -14 l16 14 h70 '
capa=f'''<div class="sc" style="width:1640px;height:720px;overflow:hidden">
<svg style="position:absolute;left:0;top:0" width="1640" height="720"><path d="M-20 612 {beat*7}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-linejoin="round"/></svg>
<div style="position:absolute;left:204px;top:96px"><div class="k" style="font-size:71px">Respeite o</div><div class="k inv" style="font-size:71px">seu dinheiro</div>
<div class="b8" style="font-size:36px;line-height:1.3;margin-top:28px">Passos simples para organizar<br>as contas da sua casa</div>
<div class="tag row" style="background:#36D7AD;font-size:32px;margin-top:28px;gap:16px">{ic('circle-play',44)} Vídeos novos toda semana</div></div>
{card('receipt-text','Contas em dia','#36D7AD',80)}{card('credit-card','Cartão sob controle','#E3CE31',228)}{card('target','Metas que cabem no bolso','#E6829B',376)}</div>'''
base='<!doctype html><meta charset=utf8><base href="file:///root/v/"><style>'+css
prev=base+'''.t{position:absolute;font-weight:800;font-size:30px}.bx{position:absolute;overflow:hidden;background:#fff;border-radius:18px;box-shadow:0 4px 22px rgba(0,0,0,.14)}.av{position:absolute;border-radius:50%;border:7px solid #fff;background:#fff}</style><body style="--W:1800px;--H:900px;background:#eef0f0">
<div class=t style="left:60px;top:40px">No computador</div><div class=bx style="left:60px;top:95px;width:1100px;height:680px"><div style="height:418px;overflow:hidden"><img src="out/capa_fb.png" style="width:1100px;margin-top:-32px;display:block"></div><img class=av src="logo.png" style="left:40px;top:370px;width:220px"><div class=big style="position:absolute;left:290px;top:450px;font-size:42px">Clínica das Finanças</div><div class=b6 style="position:absolute;left:290px;top:514px;width:760px;font-size:26px;line-height:1.4">Seu dinheiro precisa de um check-up? Aprenda a organizar as contas com passos simples, toda semana.</div></div>
<div class=t style="left:1240px;top:40px">No celular</div><div class=bx style="left:1240px;top:95px;width:500px;height:680px"><div style="height:281px;overflow:hidden"><img src="out/capa_fb.png" style="height:281px;margin-left:-70px;display:block"></div><img class=av src="logo.png" style="left:22px;top:222px;width:150px"><div class=big style="position:absolute;left:26px;top:392px;font-size:34px">Clínica das Finanças</div><div class=b6 style="position:absolute;left:26px;top:446px;width:440px;font-size:23px;line-height:1.4">Seu dinheiro precisa de um check-up? Aprenda a organizar as contas com passos simples, toda semana.</div></div></body>'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files'])
    def shot(h,w,hh,out):
        open('out/x.html','w').write(h);g=b.new_page(viewport={'width':w,'height':hh});g.goto('file:///root/v/out/x.html');g.wait_for_timeout(500);g.screenshot(path=out);g.close()
    shot(base+'</style><body style="--W:1640px;--H:720px">'+capa+'</body>',1640,720,'out/capa_fb.png');shot(prev,1800,840,'out/capa_fb_previa.png');b.close()
