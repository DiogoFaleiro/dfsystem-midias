import json,re,difflib,unicodedata,soundfile as sf
R=[("dez minutos","10 minutos"),("raio-xis","Raio-X"),("quatro mil e trezentos","R$ 4.300"),("quatro mil reais","R$ 4.000"),("dois mil e oitocentos","R$ 2.800"),("mais mil e quinhentos","mais R$ 1.500"),("mil e quinhentos reais","R$ 1.500"),("trezentos reais","R$ 300"),("quatrocentos por cento","400%"),("mil reais podem virar dois mil","R$ 1.000 podem virar R$ 2.000"),("dois mil e vinte e sete","2027"),("cento e vinte e cinco reais por mês","R$ 125 por mês"),("cento e vinte e cinco por mês","R$ 125 por mês"),("quarenta e cinco reais","R$ 45"),("zero a cem","0 a 100"),("por doze","por 12"),("sete dias","7 dias"),("DF Money","DFmoney"),("Exame um:","Exame 1:"),("Exame dois:","Exame 2:"),("exame três:","exame 3:"),("Exame quatro:","Exame 4:"),("seis meses","6 meses"),("três faturas","3 faturas"),("sete perguntas","7 perguntas"),("seis faturas","6 faturas"),("faça este check-up","faça este check-up")]
def nz(w):
    w=unicodedata.normalize('NFD',w.lower().replace(',00',''));return re.sub(r'[^a-z0-9%$]','',''.join(c for c in w if unicodedata.category(c)!='Mn'))
eq={'quatro':'4','tres':'3','seis':'6','sete':'7','dfmoney':'money','raiox':'raio'}
for k,src in(('longo','longo'),('s1','s1'),('s2','s2')):
    t=open(f'src/{src}.txt').read()
    for a,b in R:t=t.replace(a,b)
    W=t.split();A=json.load(open(f'a/{k}_f_asr.json'))
    a=[eq.get(nz(w),nz(w)) for w in W];b=[eq.get(nz(w),nz(w)) for w,_ in A]
    T=[None]*len(W)
    for m in difflib.SequenceMatcher(None,a,b,False).get_matching_blocks():
        for i in range(m.size):T[m.a+i]=A[m.b+i][1]
    miss=[W[i] for i in range(len(W)) if T[i] is None]
    D=sf.info(f'a/{k}_f.wav').duration;T.append(D)
    for i in range(len(W)):
        if T[i] is None:
            j=next(x for x in range(i,len(T)) if T[x] is not None);p=T[i-1] if i else 0;T[i]=p+(T[j]-p)/(j-i+1)
    # legendas
    mx=62 if k=='longo' else 54;C=[];cur=[]
    def fl():
        global cur
        if cur:C.append(cur);cur=[]
    for i,w in enumerate(W):
        if cur and len(' '.join(W[x] for x in cur+[i]))>mx: fl()
        cur.append(i)
        if re.search(r'[.?!:]$',w) or (w.endswith(',') and len(' '.join(W[x] for x in cur))>24): fl()
    fl()
    # evita legenda com 1 palavra curta sobrando
    i=1
    while i<len(C):
        if len(C[i])==1 and not re.search(r'[.?!:]$',W[C[i-1][-1]]) and len(C[i-1])>3: C[i].insert(0,C[i-1].pop())
        i+=1
    json.dump({'dur':D,'words':[[w,round(t,3),nz(w)] for w,t in zip(W,T)],'caps':[[c[0],c[-1]] for c in C]},open(f'out/{k}.json','w'),ensure_ascii=False)
    print(k,round(D,1),len(W),'sem par:',miss)
