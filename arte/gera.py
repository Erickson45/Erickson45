import sys,subprocess,base64,re,io,os
from PIL import Image
nome,esc=sys.argv[1],int(sys.argv[2]) if len(sys.argv)>2 else 3
d=os.getcwd().replace('\\','/')
html=f'<!doctype html><meta charset=utf-8><body><script src="boneco.js"></script><script src="base.js"></script><script src="{nome}.js"></script><script>try{{cv.width=W;cv.height=H;var C=16,S=document.createElement("canvas");S.width=W*C;S.height=H*Math.ceil(N/C);var s=S.getContext("2d");for(var f=0;f<N;f++){{g.clearRect(0,0,W,H);quadro(f);s.drawImage(cv,f%C*W,Math.floor(f/C)*H);}}document.body.innerHTML="<pre>"+[W,H,N].join(",")+"|"+S.toDataURL()+"</pre>";}}catch(e){{document.body.innerHTML="<pre>ERRO "+e.stack+"</pre>"}}</script>'
open(nome+'.html','w',encoding='utf-8').write(html)
o=subprocess.run([r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe','--headless=new','--disable-gpu','--allow-file-access-from-files',f'--user-data-dir={d}/edge-{nome}','--virtual-time-budget=15000','--dump-dom',f'file:///{d}/{nome}.html'],capture_output=True,timeout=90).stdout.decode('utf-8','replace')
m=re.search(r'<pre>(\d+),(\d+),(\d+)\|data:image/png;base64,([^<]+)</pre>',o)
if not m: print(o[:900]); sys.exit(1)
W,H,N=map(int,m.groups()[:3]); S=Image.open(io.BytesIO(base64.b64decode(m[4]))).convert('RGB')
Q=[S.crop((f%16*W,f//16*H,f%16*W+W,f//16*H+H)) for f in range(N)]
# paleta única para não cintilar
am=Image.new('RGB',(W*8,H*((N+5)//6//8+1)))
for i,f in enumerate(range(0,N,6)): am.paste(Q[f],(i%8*W,i//8*H))
pal=am.quantize(255,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE)
P=[q.resize((W*esc,H*esc),0).quantize(palette=pal,dither=Image.Dither.NONE) for q in Q]
P[0].save(nome+'.gif',save_all=True,append_images=P[1:],duration=100,loop=0,optimize=False,disposal=1)
print(nome,N,'quadros',os.path.getsize(nome+'.gif')//1024,'KB')
qs=[int(x) for x in sys.argv[3].split(',')] if len(sys.argv)>3 else range(0,N,max(1,N//12))
qs=list(qs)[:12]; c=Image.new('RGB',(3*W*2+20,((len(qs)+2)//3)*(H*2+8)),'#888')
for i,f in enumerate(qs): c.paste(Q[f].resize((W*2,H*2),0),(i%3*(W*2+8),i//3*(H*2+8)))
c.save(nome+'-folha.png')
