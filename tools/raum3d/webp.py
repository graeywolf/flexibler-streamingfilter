from PIL import Image; import os
H='hi/'; O=os.environ.get('ZIEL','../../bilder/raum/'); g=0
def ab(a,b,q,k=1,alpha=False):
    global g
    if not os.path.exists(H+a+'.png'): return          # nicht neu berechnet: vorhandenes Bild bleibt
    i=Image.open(H+a+'.png').convert('RGBA' if alpha else 'RGB')
    if k!=1: i=i.resize((round(i.width*k),round(i.height*k)),Image.LANCZOS)
    i.save(O+b+'.webp',quality=q,method=6,alpha_quality=85); s=os.path.getsize(O+b+'.webp'); g+=s; print(b,i.size,s//1024,'KB',end=' · ')
for z in ('tag','abend','morgen','nacht'):
    ab(f'gross-{z}',f'zimmer-{z}',84); ab(f'pfl-{z}',f'pflanze-{z}',84)
    for n in range(1,6): ab(f'ebene-{z}-{n}',f'wuchs-{n}-{z}',80,alpha=True)
    ab(f'tv-{z}',f'tv-gross-{z}',82,alpha=True); ab(f'tvwand-{z}',f'tv-wand-{z}',82,alpha=True); ab(f'brett-{z}',f'brett-{z}',80,.7,True); ab(f'kiste-{z}',f'kiste-{z}',82,alpha=True); [ab(f'nah-{w}{z}',f'nah-{w}{z}',80) for w in ('','regal-','tv-')]
for z in ('tag','abend','morgen','nacht'): ab(f'lese-{z}',f'lese-{z}',82); [ab(f'ecke-{t}-{z}',f'ecke-{t}-{z}',80,.7,True) for t in ('klein','gross')]
for z in ('tag','abend','morgen','nacht'): ab(f'atelier-{z}',f'atelier-{z}',84,1000/1400); ab(f'atelier-nah-{z}',f'atelier-nah-{z}',80); ab(f'hocker-{z}',f'hocker-{z}',84,alpha=True); ab(f'terrasse-{z}',f'terrasse-{z}',84,1000/1400,True)
for z in ('tag','abend','morgen','nacht'): ab(f'liege-{z}',f'liege-{z}',84,alpha=True)   # Sofa-Hai
ab('mate','mate',84,alpha=True)
for z in ('tag','abend','morgen','nacht'): ab('kasten-'+z,'kasten-'+z,84,alpha=True); ab('leer-mate-'+z,'leer-mate-'+z,84,alpha=True); ab('karten-'+z,'karten-'+z,84,alpha=True); ab('buch-'+z,'buch-'+z,84,alpha=True); ab('radio-'+z,'radio-'+z,84,alpha=True)
ab('sachen','sachen',82,alpha=True)
print('\nzusammen',g//1024,'KB')
