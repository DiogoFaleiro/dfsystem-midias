import sys,json;sys.path.insert(0,'src');import audio,musica
for k in('fa','fb','s1','s2','longo'):
    s=json.load(open(f'out/{k}.sc'));audio.go(k,s[-1][2],[x[1] for x in s[1:]],musica.moderna,.109,k+'_n',.66)
