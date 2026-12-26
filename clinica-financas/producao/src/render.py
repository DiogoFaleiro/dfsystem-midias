import sys,base64,subprocess,json,os
from playwright.sync_api import sync_playwright
k,mode=sys.argv[1:3];W,H=(1920,1080) if k=='longo' else (1080,1920)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files','--disable-gpu'])
    g=b.new_page(viewport={'width':W,'height':H});er=[];g.on('pageerror',lambda e:er.append(str(e)))
    g.goto(f'file:///root/v/out/{k}.html');g.wait_for_timeout(500)
    if er or not g.evaluate('window.OK'): print('ERRO',er);sys.exit(1)
    g.evaluate('Promise.all([document.fonts.load("900 20px A"),document.fonts.ready,...[...document.images].map(i=>i.decode())])')
    c=g.context.new_cdp_session(g)
    shot=lambda q=92:base64.b64decode(c.send('Page.captureScreenshot',{'format':'jpeg','quality':q})['data'])
    T=g.evaluate('TOTAL')
    if mode=='scenes': print(json.dumps(g.evaluate('SC.map((c,i)=>[i,+c.t.toFixed(2),+c.e.toFixed(2)])')))
    elif mode=='sheet':
        import cv2,numpy as np
        ts=[float(x) for x in sys.argv[4:]] or [round(e-.12,2) for _,_,e in g.evaluate('SC.map((c,i)=>[i,c.t,c.e])')]
        ims=[]
        for t in ts:
            g.evaluate(f'seek({t})');im=cv2.imdecode(np.frombuffer(shot(),np.uint8),1);w=640 if W>H else 400;im=cv2.resize(im,(w,w*H//W),interpolation=cv2.INTER_AREA);cv2.putText(im,f'{t:.1f}',(6,24),0,.8,(0,0,255),2);ims.append(im)
        n=3 if W>H else 5
        while len(ims)%n: ims.append(np.full_like(ims[0],255))
        cv2.imwrite(sys.argv[3],np.vstack([np.hstack(ims[i:i+n]) for i in range(0,len(ims),n)]),[1,88])
    elif mode=='frame':
        g.evaluate(f'seek({sys.argv[4]})');open(sys.argv[3],'wb').write(shot(95))
    else:
        a,z=int(sys.argv[4]),int(sys.argv[5]);z=min(z,int(T*30));o=sys.argv[3]
        f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p','-r','30',o+'.tmp.mp4'],stdin=subprocess.PIPE)
        for i in range(a,z): g.evaluate(f'seek({i/30})');f.stdin.write(shot())
        f.stdin.close()
        if f.wait()==0: os.rename(o+'.tmp.mp4',o)
        print('ok',a,z)
    b.close()
