H=172;var N=130,L=[['CHAMADOS NO ATLAS','-60% DE TEMPO',.6,'#34D399'],['DIAGNÓSTICO COM IA','EM ~2 MIN',1,'#22D3EE'],['CRISE NO PAINEL','+10 MIL ALERTAS',1,'#F87171'],['TIME QUE USOU','20 ANALISTAS',1,'#FBBF24'],['RELATÓRIOS MANUAIS','-2 A 3 H/DIA',1,'#A78BFA']];
function quadro(f){
  r(0,0,W,H,'#0B1030');for(var i=0;i<40;i++)r((i*73)%W,(i*41)%H,1,1,(i+Math.floor(f/7))%7?'#1E2A5A':'#3B4A8A');
  caixa(4,4,W-8,H-8,'#0D1338');txt('FICHA DO PERSONAGEM',14,12,'#22D3EE');txt('SÃO MIGUEL/RN',W-14-larg('SÃO MIGUEL/RN'),12,'#64748B');r(12,23,W-24,1,'#2A3670');
  caixa(13,30,78,88,'#1E1B4B');r(15,98,74,18,'#2B2358');r(15,97,74,1,'#4C3F8F');disco(74,46,7,'#E2E8F0');
  var h=f>=58||f===0;Boneco.draw(g,32,42,h?{arms:Math.floor(f/4)%2?'wave1':'wave2',eyes:'happy',mouth:'open'}:{eyes:f%30<2?'closed':'R'});
  meio('ERICKSON',126,'#FFFFFF',1,null,52);meio('ANALISTA',138,'#94A3B8',1,null,52);meio('SOFTPLAN',149,'#94A3B8',1,null,52);
  L.forEach(function(l,k){var y=33+k*26,t=lim((f-2-k*9)/14);t=1-Math.pow(1-t,3);if(f===0||f>=86)t=1;txt(l[0],102,y,'#94A3B8');txt(l[1],W-14-larg(l[1]),y,t>.5?'#FFFFFF':'#0D1338');
    r(102,y+11,204,7,'#1B2450');for(var i=0;i<34;i++)if(i/34<l[2]*t)r(103+i*6,y+12,5,5,l[3]);if(t>0&&t<1)r(102+204*l[2]*t,y+10,2,9,'#FFFFFF');});
}
