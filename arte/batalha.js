var N=192,NOITE=['#070A1E','#0D1030','#171541','#241A50','#33205C'],CRISE=['#16060F','#2A0A18','#430F20','#5E1526','#7A1E2B'],AURORA=['#2C2F7A','#6B3F86','#C4587A','#F08A62','#FBC687'];
var CAB=["..cc....................","...ccc..cc..............","....ccc..ccc............",".cc..cooooooooo.........","..cccobbbbbbbbboooo.....","....obbbllbbbbbbbbboooo.","cc.obbbbbbyybbbbbbbbbboo",".ccobbbbbbykbbbbbbbbkbbo","..obbbbbbbbbbbbbbbbbbbbo","..obbbllbbbbbbwrwrwrwrwo","cc.obbllllbbrrrrrrrrrr..",".ccobblllllbrrrrrr......","...obbbllllbbwrwrwrwo...","....obbbllllllllllloo...",".....ooobbbbbbbooo......","........ooooooo........."],PD={c:'#A5F3FC',o:'#0A1B4D',b:'#2563EB',l:'#60A5FA',y:'#FDE047',k:'#111827',w:'#FFFFFF',r:'#7F1D3A'};
function serra(y,a,f,o,c){for(var x=0;x<W;x++){var h=Math.round(y-a*(Math.sin(x*f+o)+.5*Math.sin(x*f*2.3+o*2)));r(x,h,1,F-h,c);}}
function cacto(x,h,a,b){r(x,F-h,6,h,a);r(x+1,F-h,1,h,b);r(x-6,F-h*.62,6,3,a);r(x-6,F-h*.62-9,3,10,a);r(x+6,F-h*.45,6,3,a);r(x+9,F-h*.45-11,3,12,a);r(x+1,F-h-2,3,2,'#F472B6');}
function raio(x,y,x2,y2,s,c){var n=8,px=x,py=y;for(var i=1;i<=n;i++){var t=i/n,qx=x+(x2-x)*t+(i<n?(rnd(s+i)*18-9):0),qy=y+(y2-y)*t;for(var k=0;k<=24;k++)r(px+(qx-px)*k/24,py+(qy-py)*k/24,3,3,c);px=qx;py=qy;}}
function serpente(q,f,abre){ /* corpo em S, sai do chão atrás do Erickson */
  var P=[];for(var i=0;i<=40;i++){var t=i/40;P.push([98+Math.sin(t*5.2+f*.16)*17*(1-t*.35)+t*26,F+6-t*84,Math.round(10-t*2.5)]);}
  var dy=(1-q)*104;g.save();g.beginPath();g.rect(0,0,W,F);g.clip();
  P.forEach(function(p){disco(p[0],p[1]+dy,p[2]+1,'#0A1B4D');});
  P.forEach(function(p,i){if(i%4===1){r(p[0]-p[2]-4,p[1]+dy-1,5,3,'#A5F3FC');r(p[0]-p[2]-6,p[1]+dy-2,3,2,'#A5F3FC');}});
  P.forEach(function(p,i){disco(p[0],p[1]+dy,p[2],i%4<2?'#2563EB':'#1D4ED8');});P.forEach(function(p,i){r(p[0]+1,p[1]+dy,p[2]-2,1,i%3?'#7DD3FC':'#38BDF8');});
  var h=P[40];mapa(h[0]-22,h[1]+dy-20,CAB,PD,2);g.restore();return [h[0]+24,h[1]+dy+1];}
function tempestade(x,y,f,vida,bate){ /* nuvem com cara de poucos amigos */
  var c=bate?'#FFE4E6':'#2E2145',d=bate?'#FFFFFF':'#46315F',e=bate?'#FECDD3':'#1B1230',b=Math.round(Math.sin(f*.35)*2);y+=b;
  var B=[[-38,6,15],[-22,-10,18],[2,-16,21],[24,-8,18],[40,7,14],[20,13,17],[-4,15,18],[-24,14,15]];
  B.forEach(function(o){disco(x+o[0],y+o[1],o[2]+1,'#0B0716');});B.forEach(function(o){disco(x+o[0],y+o[1],o[2],c);});[[-22,-13,12],[2,-20,14],[24,-11,11]].forEach(function(o){disco(x+o[0],y+o[1],o[2],d);});disco(x,y+4,17,c);r(x-44,y+14,86,3,e);
  if(!bate){[[-1,-17],[1,9]].forEach(function(s){for(var k=0;k<5;k++)r(x+s[1]+(s[0]<0?k:0),y-4+k,10-k,1,'#0B0716');r(x+s[1]+(s[0]<0?2:1),y-1,6,5,'#F87171');r(x+s[1]+(s[0]<0?5:1),y+1,2,3,'#FEF08A');for(k=0;k<7;k++)r(x+s[1]+k+1,y-5+(s[0]<0?k:6-k)*.7,2,2,'#0B0716');});
   r(x-13,y+11,26,8,'#0B0716');for(var k=0;k<6;k++){r(x-12+k*4+(k>2?1:0),y+11,2,3,'#FFF');r(x-10+k*4,y+16,2,3,'#FFF');}}
  var n=Math.ceil(vida*11);for(var i=0;i<n;i++){var a=i*6.283/11+f*.07;tri(x+Math.cos(a)*62,y+Math.sin(a)*30-4,i%3?'#EF4444':'#F59E0B');}}
function fala(f,f0,L){caixa(4,115,W-8,44);var n=Math.max(0,Math.floor((f-f0)*3.2)),y=L.length>1?121:131;L.forEach(function(l){var s=l.slice(0,Math.max(0,n));txt(s,12,y,'#F8FAFC',2);n-=l.length;y+=20;});if(n>0&&f%8<4)r(W-16,152,5,3,'#22D3EE');}
function vida(x,y,nome,v,t,cor,w){caixa(x,y,w,23);txt(nome,x+6,y+6,'#F8FAFC');r(x+6,y+16,w-12,3,'#334155');r(x+6,y+16,(w-12)*v,3,cor);if(t)txt(t,x+w-6-larg(t),y+6,'#FDE68A');}
function quadro(f){
  var cr=lim((f-26)/10)*(1-lim((f-134)/12)),au=lim((f-134)/14)*(1-lim((f-184)/6)),sx=0;
  if(f>=52&&f<64&&f%4<2)sx=f%8<4?2:-2;if(f>=108&&f<126&&f%3===0)sx=1;
  g.save();g.translate(sx,0);
  for(var i=0;i<5;i++){var c=NOITE[i];g.fillStyle=au>0?mix(c,AURORA[i],au):mix(c,CRISE[i],cr);g.fillRect(-3,i*23,W+6,23);}
  if(au<.7)for(i=0;i<60;i++)r((i*73)%W,(i*37)%78,1,1,(i+Math.floor(f/7))%7?'#C7D2FE':'#64748B');
  if(cr<1&&au===0&&f<60){disco(262,68,13,'#E2E8F0');disco(258,64,3,'#CBD5E1');disco(267,73,2,'#CBD5E1');}
  if(au>0){var sy=112-au*46;disco(232,sy,20,'#FDBA74');disco(232,sy,16,'#FEF3C7');}
  var m=au>0?mix('#1A1440','#7A4668',au):mix('#1A1440','#2B0B18',cr),m2=au>0?mix('#120E2E','#4A3350',au):mix('#120E2E','#1C0711',cr);serra(86,10,.019,2,m);serra(99,6,.036,5,m2);
  var ca=au>.5?'#2F8F5B':'#14532D',cb=au>.5?'#49B173':'#1F7A45';cacto(16,40,ca,cb);cacto(304,30,ca,cb);cacto(150,16,ca,cb);
  r(-3,F,W+6,H-F,au>0?mix('#1B1533','#8A5A3C',au):'#1B1533');r(-3,F,W+6,1,au>0?mix('#3B2A6B','#C98B5C',au):'#3B2A6B');
  /* invocação */
  var q=lim((f-92)/12);q=q*q*(3-2*q);if(f>=132)q=1-lim((f-132)/10);var boca=null;if(f>=90&&f<143)boca=serpente(q,f);
  /* inimigo */
  var hp=f<108?1:1-lim((f-108)/20),bate=f>=108&&f<128&&f%6<2;
  if(f>=34&&f<130){var qy=lim((f-34)/9);tempestade(236+(f>=108&&f<128?(f%4<2?2:-2):0),-34+qy*92,f,hp,bate);}
  if(f>=128&&f<136){var k=(f-128)*7;for(i=0;i<16;i++){var a=i*.3927;disco(236+Math.cos(a)*k,58+Math.sin(a)*k*.7,Math.max(1,7-(f-128)),i%2?'#7C5FA8':'#F8FAFC');}}
  if(f>=130&&f<172)for(i=0;i<22;i++){var vy=(f-130)*2.1-rnd(i)*26,yy=34+vy;if(vy>0&&yy<F-8)ok(160+rnd(i+40)*150,yy);}
  /* chuva de alertas */
  if(f>=28&&f<60)for(i=0;i<14;i++){var t=(f-28)*5-rnd(i)*70;if(t>0&&t<F-6)tri(20+rnd(i+9)*285,t,i%3?'#EF4444':'#F59E0B');}
  if(f>=50&&f<64&&f%7<3)raio(216,78,66+rnd(f)*16,F-2,f,f%7<1?'#FFFFFF':'#FDE047');
  /* Erickson */
  var p={eyes:f%37<2?'closed':null};if(f<26)p={arms:Math.floor(f/4)%2?'wave1':'wave2',eyes:f%37===20?'closed':null};else if(f<50)p={eyes:'R',mouth:'flat'};else if(f<66)p={eyes:f%7<3?'closed':'R',mouth:'flat'};else if(f<88)p={eyes:'R',mouth:f>80?null:'flat'};else if(f<130)p={arms:'up',eyes:'R',mouth:'open'};else if(f<184)p={arms:'up',eyes:'happy',mouth:'open',legs:Math.floor((f-130)/4)%2&&f<158?'jump':'stand'};
  var py=F-62-(p.legs==='jump'?4:0);if(f>=88&&f<128)for(i=0;i<10;i++){a=i*.628+f*.25;var R=30-((f*2+i*5)%16);r(52+Math.cos(a)*R,F-34+Math.sin(a)*R*1.1,2,2,i%2?'#22D3EE':'#A5F3FC');}
  Boneco.draw(g,32,py,p);
  /* sopro */
  if(f>=108&&f<128&&boca){var L=lim((f-107)/4),x0=boca[0],y0=boca[1],x1=232,y1=58;for(i=0;i<=44*L;i++){t=i/44;var wv=Math.sin(i*.55-f*1.3)*2,h=5+t*7;r(x0+(x1-x0)*t,y0+(y1-y0)*t-h+wv,4,h*2,'#0EA5E9');}for(i=0;i<=44*L;i++){t=i/44;wv=Math.sin(i*.55-f*1.3)*2;h=2+t*4;r(x0+(x1-x0)*t,y0+(y1-y0)*t-h+wv,4,h*2,i%5===(f%5)?'#FFFFFF':'#A5F3FC');}}
  g.restore();
  /* textos */
  if(f<26||f>=188){meio('ERICKSON QUEIROZ',16,'#FFFFFF',2,'#0E7490',188);meio('DEVOPS / SRE / AIOPS',38,'#22D3EE',1,null,188);}
  if(f<26)fala(f+99,0,['OXE, BORA AUTOMATIZAR?']);
  else if(f<50)fala(f,28,['03:00 UMA TEMPESTADE','DE ALERTAS APARECEU!']);
  else if(f<66)fala(f,50,['10 MIL ALERTAS','DE UMA VEZ!']);
  else if(f<88){caixa(4,115,W-8,44);txt('FAZER NA MÃO',34,122,f<75?'#FFFFFF':'#64748B',2);txt('AUTOMATIZAR',34,141,f<75?'#64748B':(f>80&&f%4<2?'#22D3EE':'#FFFFFF'),2);txt('>',16,f<75?122:141,'#22D3EE',2);}
  else if(f<108)fala(f,88,['ERICKSON INVOCOU','O LEVIATÃ!']);
  else if(f<130)fala(f,108,['SOPRO DE PYTHON + IA!']);
  else if(f<152)fala(f,131,['CRISE RESOLVIDA!','DEU TEMPO ATÉ DO CAFÉ.']);
  else if(f<188)fala(f,152,['FEZ DUAS VEZES NA MÃO?','NA TERCEIRA É AUTOMAÇÃO.']);
  else fala(f+99,0,['OXE, BORA AUTOMATIZAR?']);
  if(f>=42&&f<130){vida(178,3,'TEMPESTADE',hp,String(Math.round(hp*10000)),hp>.5?'#EF4444':'#F59E0B',138);vida(4,3,'ERICKSON',f<54?1:f<90?.55:lim(.55+(f-90)/30),null,'#34D399',80);}
  if(f>=134&&f<152)meio('VITÓRIA!',28,'#FDE047',3,'#9A3412');
}
