/* desenho em pixel: r = retângulo, txt = fonte 5x7 com acentos, tri = alerta */
var W=320,H=160,F=112,cv=document.createElement('canvas'),g=cv.getContext('2d');
function r(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));}
var G={A:'0E1111111F111111',B:'1E11111E11111E',C:'0E11101010110E',D:'1E11111111111E',E:'1F10101E10101F',F:'1F10101E101010',G:'0E11101711110F',H:'1111111F111111',I:'0E04040404040E',J:'0702020202120C',K:'11121418141211',L:'1010101010101F',M:'111B1515111111',N:'11191513111111',O:'0E11111111110E',P:'1E11111E101010',Q:'0E11111115120D',R:'1E11111E141211',S:'0F10100E01011E',T:'1F040404040404',U:'1111111111110E',V:'11111111110A04',W:'11111115151B11',X:'11110A040A1111',Y:'11110A04040404',Z:'1F01020408101F','0':'0E11131519110E','1':'040C040404040E','2':'0E11010204081F','3':'1F02040201110E','4':'02060A121F0202','5':'1F101E0101110E','6':'0608101E11110E','7':'1F010204080808','8':'0E11110E11110E','9':'0E11110F01020C','.':'00000000000C0C',',':'000000000C0408',':':'000C0C000C0C00','!':'04040404040004','?':'0E110102040004','-':'0000001F000000','+':'0004041F040400','/':'01010204081010','%':'18190204081303','>':'10080402040810','<':'01020408040201','~':'00000815020000','(':'02040808080402',')':'08040202020408',"'":'04040000000000','{':'02040408040402','}':'08040402040408','_':'0000000000001F','=':'00001F001F0000','*':'00150E1F0E1500'};
G.A='0E11111F111111';
var AC={'Á':'A1','É':'E1','Í':'I1','Ó':'O1','Ú':'U1','Ã':'A2','Õ':'O2','Â':'A3','Ê':'E3','Ô':'O3','Ç':'C4','À':'A5'};
var AP={1:[[3,-3],[2,-2]],2:[[1,-2],[2,-3],[3,-2],[4,-3]],3:[[1,-2],[2,-3],[3,-2]],4:[[2,7],[2,8],[1,8]],5:[[1,-3],[2,-2]]};
function txt(s,x,y,c,k,som){k=k||1;if(som)txt(s,x+k,y+k,som,k);g.fillStyle=c;for(var i=0;i<s.length;i++,x+=6*k){var ch=s[i],a=AC[ch];if(a)ch=a[0];var m=G[ch];if(!m)continue;for(var j=0;j<7;j++){var b=parseInt(m.substr(j*2,2),16);for(var q=0;q<5;q++)if(b&(16>>q))g.fillRect(x+q*k,y+j*k,k,k);}if(a)AP[a[1]].forEach(function(p){g.fillRect(x+p[0]*k,y+p[1]*k,k,k);});}}
function larg(s,k){return s.length*6*(k||1)-(k||1);}
function meio(s,y,c,k,som,cx){txt(s,Math.round((cx||W/2)-larg(s,k)/2),y,c,k,som);}
function disco(x,y,R,c){g.fillStyle=c;x=Math.round(x);y=Math.round(y);for(var j=-R;j<=R;j++){var w=Math.floor(Math.sqrt(R*R+R*.6-j*j));g.fillRect(x-w,y+j,w*2+1,1);}}
function mapa(x,y,L,P,k){k=k||1;L.forEach(function(l,j){for(var i=0;i<l.length;i++)if(P[l[i]]){g.fillStyle=P[l[i]];g.fillRect(Math.round(x)+i*k,Math.round(y)+j*k,k,k);}});}
function tri(x,y,c){x=Math.round(x);y=Math.round(y);for(var j=0;j<9;j++){var w=Math.floor(j/2)+1;r(x-w,y+j,w*2+1,1,c||'#EF4444');}r(x,y+3,1,3,'#FFF');r(x,y+7,1,1,'#FFF');}
function ok(x,y){[[0,3],[1,4],[2,5],[3,4],[4,3],[5,2],[6,1]].forEach(function(p){r(x+p[0],y+p[1],1,2,'#34D399');});}
function mix(a,b,t){function h(s,i){return parseInt(s.substr(i,2),16);}return 'rgb('+[1,3,5].map(function(i){return Math.round(h(a,i)+(h(b,i)-h(a,i))*t);}).join(',')+')';}
function lim(v){return v<0?0:v>1?1:v;}
function rnd(n){var s=Math.sin(n*127.1+3.7)*43758.5;return s-Math.floor(s);}
function caixa(x,y,w,h,b){r(x+1,y,w-2,h,'#E2E8F0');r(x,y+1,w,h-2,'#E2E8F0');r(x+2,y+1,w-4,h-2,b||'#0B1030');r(x+1,y+2,w-2,h-4,b||'#0B1030');}
