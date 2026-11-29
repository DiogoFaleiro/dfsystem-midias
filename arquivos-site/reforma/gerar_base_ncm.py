import sqlite3, json, datetime
import re
def limpa(t):
    t = re.sub(r'<[^>]+>', '', t or '')
    return re.sub(r'^[\s\-–]+', '', t).strip()
HOJE = datetime.date.today().isoformat()
db = sqlite3.connect('calc.db')
viv = lambda ini, fim: (ini or '0000') <= HOJE and (fim is None or fim >= HOJE)

desc = {c: limpa(d) for c, d, i, f in db.execute('select NCM_CD,NCM_DESCRICAO,NCM_INICIO_VIGENCIA,NCM_FIM_VIGENCIA from NCM') if viv(i, f)}
folhas = sorted(c for c in desc if len(c) == 8)

# classificacoes IBS/CBS (situacoes 1-18) vigentes
classes = {}
for cid, cd, cdesc, sitr, sitcd in db.execute('''select c.CLTR_ID,c.CLTR_CD,c.CLTR_DESCRICAO,c.CLTR_SITR_ID,s.SITR_CD from CLASSIFICACAO_TRIBUTARIA c
  join SITUACAO_TRIBUTARIA s on s.SITR_ID=c.CLTR_SITR_ID where c.CLTR_SITR_ID<=18 and c.CLTR_FIM_VIGENCIA is null'''):
    red = db.execute('select max(PERE_VALOR) from PERCENTUAL_REDUCAO where PERE_CLTR_ID=? and PERE_TBTO_ID=2 and PERE_FIM_VIGENCIA is null', (cid,)).fetchone()[0]
    fund = [r[0] for r in db.execute('''select distinct f.FDLG_TEXTO_CURTO from FUNDAMENTACAO_CLASSIFICACAO fc join FUNDAMENTACAO_LEGAL f on f.FDLG_ID=fc.FDCL_FDLG_ID
       where fc.FDCL_CLTR_ID=? and fc.FDCL_FIM_VIGENCIA is null''', (cid,)) if r[0]]
    classes[cid] = dict(c=cd, cst=sitcd, d=cdesc, r=red or 0, f=', '.join(fund[:3]))

publico = lambda d: 'administração pública' in d or 'órgãos' in d or 'soberania' in d
anexos = {}
maps = []  # (prefixo, cltr, anexo_id, ncma_id)
for nid, pre, cl, ax, i, f in db.execute('select NCMA_ID,NCMA_NCM_CD,NCMA_CLTR_ID,NCMA_ANXO_ID,NCMA_INICIO_VIGENCIA,NCMA_FIM_VIGENCIA from NCM_APLICAVEL'):
    if not viv(i, f) or ax is None or cl not in classes or publico(classes[cl]['d']) or classes[cl]['cst'] in ('510', '515'):
        continue
    maps.append((pre, cl, ax, nid))
exc = {}
for pre, nid, i, f in db.execute('select ENCM_NCM_CD,ENCM_NCMA_ID,ENCM_INICIO_VIGENCIA,ENCM_FIM_VIGENCIA from EXCECAO_NCM_APLICAVEL'):
    if viv(i, f): exc.setdefault(nid, []).append(pre)
axtxt = {a: (n, it, t) for a, n, it, t in db.execute('select ANXO_ID,ANXO_NUMERO,ANXO_NUMERO_ITEM,ANXO_TEXTO_ITEM from ANEXO')}

is_pre = set()
for (pre,) in db.execute("select AAVP_NCM_CD from ALIQUOTA_AD_VALOREM_PRODUTO where AAVP_FIM_VIGENCIA>=?", (HOJE,)): is_pre.add(pre)
for (pre,) in db.execute("select AARP_NCM_CD from ALIQUOTA_AD_REM_PRODUTO where AARP_FIM_VIGENCIA>=?", (HOJE,)): is_pre.add(pre)
is_exc = {r[0] for r in db.execute('select EAVP_NCM_CD from EXCECAO_AD_VALOREM_PRODUTO')}

def caminho(c):
    partes = []
    for n in (4, 5, 6, 7):
        p = c[:n]
        if p in desc and desc[p] != desc.get(c):
            t = desc[p].rstrip('.')
            partes.append(t if len(t) <= 110 else t[:107].rsplit(' ', 1)[0] + '…')
    return ' › '.join(partes)

usados_cl, usados_ax, linhas = set(), set(), []
for c in folhas:
    bens = []
    for pre, cl, ax, nid in maps:
        if c.startswith(pre) and not any(c.startswith(e) for e in exc.get(nid, [])):
            k = (cl, ax)
            if k not in bens: bens.append(k)
    is_ = any(c.startswith(p) for p in is_pre) and c not in is_exc
    for cl, ax in bens: usados_cl.add(cl); usados_ax.add(ax)
    linhas.append([c, desc[c].rstrip('.'), caminho(c), [[cl, ax] for cl, ax in bens], 1 if is_ else 0])

versao = db.execute('select VRBD_VERSAO_BASE_DADO,VRBD_DATA from VERSAO_BASE_DADO order by VRBD_ID desc limit 1').fetchone()
alq = {t: v for v, t in db.execute("select ALRE_VALOR,ALRE_TBTO_ID from ALIQUOTA_REFERENCIA where ALRE_INICIO_VIGENCIA<=? and ALRE_FIM_VIGENCIA>=?", (HOJE, HOJE))}
out = dict(
    versao=dict(base=versao[0], data=versao[1][:10], gerado=HOJE),
    aliquotas2026=dict(cbs=alq.get(2, 0), ibsUf=alq.get(3, 0), ibsMun=alq.get(4, 0)),
    classes={str(k): classes[k] for k in usados_cl},
    anexos={str(k): dict(n=axtxt[k][0], i=axtxt[k][1], t=axtxt[k][2]) for k in usados_ax},
    ncm=linhas,
    avisos={'30': 'Medicamentos registrados na Anvisa têm tratamento próprio, que depende do registro do produto e não só do NCM: em regra, redução de 60% (cClassTrib 200032, LC 214/2025, Art. 133); para os medicamentos da lista de alíquota zero, redução de 100% (cClassTrib 200009, Art. 146).'},
)
json.dump(out, open('out/ncm-reforma.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(linhas), sum(1 for l in linhas if l[3]), sum(l[4] for l in linhas), len(usados_cl), len(usados_ax))
