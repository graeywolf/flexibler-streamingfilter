from PIL import Image; import os,sys
H='hi/'; O='../../bilder/raum/'; g=0
for z in ('tag','abend','morgen','nacht'):
    for a,b,q in [(f'gross-{z}',f'zimmer-{z}',84),(f'pfl-{z}',f'pflanze-{z}',84)]+[(f'ebene-{z}-{n}',f'wuchs-{n}-{z}',80) for n in range(1,6)]:
        i=Image.open(H+a+'.png'); i=i.convert('RGBA' if 'ebene' in a else 'RGB'); i.save(O+b+'.webp',quality=q,method=6,alpha_quality=85); s=os.path.getsize(O+b+'.webp'); g+=s; print(b,i.size,s//1024,end=' · ')
print('\nzusammen',g//1024,'KB')
