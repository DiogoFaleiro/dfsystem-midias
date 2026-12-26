const C={s:'#A3AFAD',d:'#393939',b:'#DBC1AA',g:'#36D7AD',y:'#E3CE31',p:'#E6829B',w:'#fff'};
const ic=(n,s=64,c=C.d,w=2)=>{if(!IC[n])throw Error('icone '+n);return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" style="flex:none;vertical-align:middle">${IC[n]}</svg>`};
const at=(x,y,w,h,extra='')=>`position:absolute;left:${x}px;top:${y}px;${w?`width:${w}px;`:''}${h?`height:${h}px;`:''}${extra}`;
const K=(t,sz,inv,i,a='wipe')=>`<div class="k ${inv?'inv':''}" style="font-size:${sz}px" data-i="${i}" data-a="${a}">${t}</div>`;
const nz=w=>w.normalize('NFD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(',00','').replace(/[^a-z0-9%$]/g,'');
function find(ph,from){const q=ph.split(' ').map(nz).filter(Boolean);for(let i=0;i<D.words.length;i++){if(D.words[i][1]<from-.35)continue;if(q.every((x,j)=>D.words[i+j]&&D.words[i+j][2]===x))return D.words[i][1]}throw Error('frase nao achada: '+ph+' @'+from)}
function tm(e,s){if(e===undefined||e===null)return null;let m=e.match(/^(.*?)([+-][\d.]+)?$/);let b=m[1].trim(),o=+(m[2]||0);return(b?find(b,s):s)+o}
const cl=x=>Math.max(0,Math.min(1,x)),eo=x=>1-Math.pow(1-x,3),bk=x=>{const c=1.5;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)},io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const fmt=(v,d=0)=>v.toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d});
let S=[],EL=[],CAPS=[];
function build(){
 const st=document.getElementById('st');let prev=0;
 SC.forEach((c,i)=>{c.t=i?tm(c.s,prev)-(c.lead??.18):0;prev=c.t+.4});
 SC.forEach((c,i)=>{c.e=i<SC.length-1?SC[i+1].t:TOTAL;const d=document.createElement('div');d.className='sc '+(c.bg||'');d.innerHTML=(c.h?head(c.h,c.bg):'')+c.html;st.appendChild(d);c.el=d;
  d.querySelectorAll('[data-i]').forEach(e=>{EL.push({e,i,c,t:tm(e.dataset.i,c.t),o:tm(e.dataset.o,c.t),a:e.dataset.a||'up',d:+(e.dataset.d||0)||({grow:.7,growy:.7,count:1,draw:.9,wipe:.4}[e.dataset.a]||.42)})})});
 const cp=document.getElementById('cap');D.caps.forEach(([a,b],i)=>{const d=document.createElement('div');d.className='cp';d.innerHTML='<span>'+D.words.slice(a,b+1).map((w,j)=>`<i>${w[0]==='R$'?'R$':w[0]}</i>${w[0]==='R$'?'&nbsp;':' '}`).join('')+'</span>';cp.appendChild(d);const s=D.words[a][1]-.06,n=D.caps[i+1]?D.words[D.caps[i+1][0]][1]-.06:D.dur+.2;CAPS.push({d,s,e:Math.min(n,D.words[b][1]+1.5),w:[...d.querySelectorAll('i')],a})});
}
function head(h,bg){const dots=h.ex?`<div class="dots">${[1,2,3,4].map(n=>`<b class="${n<h.ex?'ok':n==h.ex?'on':''}">${n}</b>`).join('')}</div>`:'';return `<div class="hd"><img src="logo.png"><div><small>${h.k}</small><strong>${h.t}</strong></div>${dots}</div>`}
function seek(t){
 S=[];SC.forEach((c,i)=>{const on=t>=c.t-.001&&t<c.e+.22;c.el.style.display=on?'block':'none';if(!on)return;const p=i?eo(cl((t-c.t)/.38)):1,q=cl((t-c.e)/.22);c.el.style.zIndex=q>0?1:2;
  if(c.bg==='dark'&&i){c.el.style.clipPath=`circle(${(p*125).toFixed(2)}% at ${c.cx||'12% 85%'})`;c.el.style.opacity=1;c.el.style.transform=''}
  else{const x=SC[i-1]&&SC[i-1].bg==='dark';c.el.style.clipPath='';c.el.style.opacity=i&&!x?p:1;if(x)c.el.style.clipPath=`inset(0 0 0 ${((1-p)*100).toFixed(2)}%)`;c.el.style.transform=''}});
 EL.forEach(o=>{if(o.c.el.style.display==='none')return;const x=cl((t-o.t)/o.d),z=o.o!==null?1-cl((t-o.o)/.28):1;const s=o.e.style;const q=eo(x);let op=z,tr='';
  switch(o.a){case'up':op*=q;tr=`translateY(${(1-q)*46}px)`;break;case'down':op*=q;tr=`translateY(${(q-1)*70}px)`;break;case'left':op*=q;tr=`translateX(${(1-q)*90}px)`;break;case'right':op*=q;tr=`translateX(${(q-1)*90}px)`;break;case'fade':op*=q;break;
   case'pop':op*=cl(x*3);tr=`scale(${.55+.45*bk(x)})`;break;case'drop':op*=cl(x*4);tr=`translateY(${(1-bk(x))*-160}px) rotate(${(1-q)*(+(o.e.dataset.r||8))+(+(o.e.dataset.r0||0))}deg)`;break;
   case'wipe':s.clipPath=`inset(0 ${((1-io(x))*100).toFixed(2)}% 0 0)`;break;case'grow':s.transformOrigin='left';tr=`scaleX(${io(x)})`;break;case'growy':s.transformOrigin='bottom';tr=`scaleY(${io(x)})`;break;
   case'draw':s.strokeDasharray='1';s.strokeDashoffset=1-io(x);op*=x>0?1:0;break;
   case'rot':{const[a,b]=o.e.dataset.v.split(',').map(Number);tr=`rotate(${a+(b-a)*io(x)}deg)`;break}
   case'move':{const[a,b]=o.e.dataset.v.split(',').map(Number);const m=io(x);tr=`translate(${a*m}px,${b*m}px)`;break}
   case'wid':{const[a,b]=o.e.dataset.v.split(',').map(Number);s.width=(a+(b-a)*io(x))+'%';break}
   case'dim':op=1-.72*q;break;case'col':s.background=x>0?o.e.dataset.v:'';break;
   case'count':{const[a,b,pre,suf]=o.e.dataset.v.split('|');op*=cl(x*5);o.e.textContent=(pre||'')+fmt(Math.round(+a+(b-a)*io(x)))+(suf||'');break}}
  s.opacity=op;if(tr)s.transform=tr});
 CAPS.forEach(c=>{const on=t>=c.s&&t<c.e;c.d.style.display=on?'flex':'none';if(on)c.w.forEach((w,j)=>{const n=D.words[c.a+j][1];const nx=(D.words[c.a+j+1]||[0,1e9])[1];w.className=t>=n-.05&&t<nx-.05?'on':''})});
 const cur=SC.findLast(c=>t>=c.t);document.body.classList.toggle('dk',cur.bg==='dark');
 document.getElementById('ecgp').style.strokeDashoffset=1-t/TOTAL;
}
