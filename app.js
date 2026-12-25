const $=i=>document.getElementById(i), T=Math.PI*2;
// 슬롯: 중심 x, 중심 y, 너비, 높이, 회전
const box=(x,y,w,h)=>({x:x+w/2,y:y+h/2,w,h,r:0});
const grid=(xs,ys,w,h)=>ys.flatMap(y=>xs.map(x=>box(x,y,w,h)));
const LAY={
 strip:{n:'세로 네컷',W:600,H:1800,B:232,s:grid([40],[60,425,854,1219],520,349),t:[300,814,470]},
 four:{n:'2×2 네컷',W:1200,H:1800,B:290,s:grid([50,610],[70,840],540,670),t:[600,790,960]},
 wide:{n:'가로 네컷',W:1800,H:1200,B:220,s:grid([50,910],[60,565],840,415),t:[900,520,1200]},
 pola:{n:'폴라로이드',W:600,H:1800,B:250,s:[[285,372,-.07],[318,810,.06],[285,1248,-.05]].map(([x,y,r])=>({x,y,w:384,h:330,r})),t:[300,112,410],pola:1},
 six:{n:'여섯컷',W:1200,H:1800,B:270,s:grid([50,610],[70,616,1082],540,446),t:[600,566,960]},
 five:{n:'큰 컷 + 네컷',W:1800,H:1200,B:220,s:[box(50,60,900,920),...grid([970,1370],[60,565],380,415)],t:[1360,520,700]}
};
const COL={
 red:{n:'빨강',a:'#d3192f',b:'#e4475a',hill:'#fff',t:'#fff',tree:'#2f8f5b',slot:'#74282c'},
 green:{n:'초록',a:'#14623f',b:'#2b7d58',hill:'#fff',t:'#fff',tree:'#4fae78',slot:'#0c3b27'},
 pink:{n:'분홍',a:'#f7a9ba',b:'#fbc6d1',hill:'#fff',t:'#c21a35',tree:'#3f9c6a',slot:'#a8566a'},
 cream:{n:'크림',a:'#ffe9c4',b:'#ffd894',hill:'#fff',t:'#c21a35',tree:'#4c9a6d',slot:'#9b6a4a'},
 night:{n:'밤하늘',a:'#1c2c5e',b:'#33478a',hill:'#eef3ff',t:'#fff',tree:'#2d7d68',slot:'#101a3b'}
};
const now=new Date,YEAR=now.getFullYear()+(now.getMonth()>5?1:0);
const THEME={xmas:{n:'크리스마스',t:'MERRY CHRISTMAS'},ny:{n:'새해',t:'HAPPY '+YEAR}};
const FIL={none:'원본',mono:'흑백',warm:'따뜻하게',bright:'뽀얗게'};
const S={theme:'xmas',lay:'strip',col:'red',fil:'none',ph:[],sel:-1};
const cv=$('cv'),c0=cv.getContext('2d');
let frame,target=0,running=false,token=0;

/* ---------- 그림 ---------- */
const OUT='#4a2523';
function sh(c,fill,path,lw=5){c.beginPath();path();if(fill){c.fillStyle=fill;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=OUT;c.lineJoin=c.lineCap='round';c.stroke()}}
const el=(c,f,x,y,rx,ry=rx,r=0,lw=5)=>sh(c,f,()=>c.ellipse(x,y,rx,ry,r,0,T),lw);
const at=(c,x,y,k,f,r=0)=>{c.save();c.translate(x,y);c.scale(k,k);c.rotate(r);f(c);c.restore()};
const eyes=(c,x,y)=>{for(const s of[-1,1]){el(c,OUT,s*x,y,6.5,8,0,0);el(c,'#fff',s*x-2,y-3,2.4,2.4,0,0);el(c,'#ff9fb0',s*(x+17),y+16,11,7,0,0)}};
function feet(c,f){for(const s of[-1,1])el(c,f,s*24,-6,20,12)}
function puppy(c,ny){ // 산타 모자 강아지 / 갓 쓴 강아지
 feet(c,'#fff');
 sh(c,ny?'#4a7cc4':'#d3192f',()=>{c.moveTo(-34,-82);c.quadraticCurveTo(-60,-40,-52,-16);c.quadraticCurveTo(0,-2,52,-16);c.quadraticCurveTo(60,-40,34,-82)});
 if(!ny)sh(c,'#fff',()=>c.roundRect(-57,-28,114,17,8));
 for(const s of[-1,1])el(c,'#fff',s*47,-52,13,19,s*.5);
 el(c,'#fff',0,-120,68,54);
 for(const s of[-1,1])sh(c,'#d9a273',()=>{c.moveTo(s*48,-160);c.bezierCurveTo(s*92,-158,s*96,-96,s*76,-84);c.bezierCurveTo(s*58,-80,s*56,-118,s*48,-160)});
 el(c,'#f3d3b4',30,-126,17,20,.2,0);
 eyes(c,27,-122);
 el(c,OUT,0,-109,9,6.5,0,0);
 sh(c,0,()=>{c.moveTo(0,-104);c.quadraticCurveTo(-2,-92,-13,-94);c.moveTo(0,-104);c.quadraticCurveTo(2,-92,13,-94)},4);
 if(ny){collar(c,'#d3192f');
  sh(c,'#33282b',()=>c.roundRect(-31,-222,62,58,10));el(c,'#33282b',0,-166,78,13);c.fillStyle='#d9a441';c.fillRect(-29,-182,58,7);return}
 sh(c,'#2f8f5b',()=>c.roundRect(-42,-78,84,17,8));sh(c,'#2f8f5b',()=>c.roundRect(14,-68,18,36,6));
 sh(c,'#d3192f',()=>{c.moveTo(-46,-164);c.bezierCurveTo(-34,-226,34,-236,74,-190);c.quadraticCurveTo(48,-196,46,-162)});
 sh(c,'#fff',()=>c.roundRect(-55,-176,110,22,11));el(c,'#fff',76,-184,13)}
function collar(c,f){sh(c,0,()=>{c.moveTo(-26,-74);c.lineTo(4,-46);c.moveTo(26,-74);c.lineTo(0,-46)},15);c.save();c.beginPath();c.moveTo(-26,-74);c.lineTo(4,-46);c.moveTo(26,-74);c.lineTo(0,-46);c.lineWidth=8;c.strokeStyle='#fff';c.stroke();c.restore();sh(c,f,()=>c.roundRect(2,-48,9,34,4),4);sh(c,f,()=>{c.moveTo(4,-48);c.quadraticCurveTo(34,-62,32,-44);c.quadraticCurveTo(24,-36,4,-48)},4)}
function bear(c,ny){ // 루돌프 곰 / 한복 곰
 if(!ny){for(const s of[-1,1])sh(c,0,()=>{c.moveTo(s*24,-164);c.quadraticCurveTo(s*28,-196,s*50,-208);c.moveTo(s*30,-186);c.lineTo(s*14,-206)},17);
 c.save();c.strokeStyle='#e8c08a';c.lineWidth=9;c.lineCap='round';for(const s of[-1,1]){c.beginPath();c.moveTo(s*24,-164);c.quadraticCurveTo(s*28,-196,s*50,-208);c.moveTo(s*30,-186);c.lineTo(s*14,-206);c.stroke()}c.restore()}
 feet(c,'#b9794a');
 sh(c,ny?'#f7a9ba':'#2f8f5b',()=>{c.moveTo(-34,-82);c.quadraticCurveTo(-58,-40,-48,-14);c.quadraticCurveTo(0,-2,48,-14);c.quadraticCurveTo(58,-40,34,-82)});
 if(ny)collar(c,'#7a4fa3');
 else{c.save();c.fillStyle='#fff';for(let i=-2;i<3;i++){c.beginPath();c.arc(i*19,-60+Math.abs(i)*-1,3.6,0,T);c.fill()}c.restore()}
 for(const s of[-1,1]){el(c,'#b9794a',s*50,-156,20);el(c,'#f0b9a6',s*50,-156,10,10,0,0)}
 el(c,'#b9794a',0,-118,64,53);el(c,'#f8e3c8',0,-100,30,22,0,0);eyes(c,30,-124);
 el(c,ny?OUT:'#e5283d',0,-110,ny?9:12,ny?7:10,0,4);el(c,'#fff',-4,-114,3,2.4,0,0);
 sh(c,0,()=>{c.moveTo(-9,-93);c.quadraticCurveTo(0,-84,9,-93)},4);
 if(ny){for(const s of[-1,1])el(c,'#b9794a',s*47,-42,12,14);at(c,49,-20,.62,pouch);return}
 // 선물 상자
 sh(c,'#ffd45e',()=>c.roundRect(-27,-56,54,42,5));c.fillStyle='#d3192f';c.fillRect(-5,-54,10,38);
 for(const s of[-1,1]){el(c,'#d3192f',s*11,-61,10,7,s*-.4,4);el(c,'#b9794a',s*32,-36,12,13)}}
function sheep(c){ // 새해 양
 feet(c,'#6b4a3f');
 sh(c,'#ffd45e',()=>{c.moveTo(-34,-82);c.quadraticCurveTo(-62,-40,-52,-14);c.quadraticCurveTo(0,-2,52,-14);c.quadraticCurveTo(62,-40,34,-82)});
 c.save();c.beginPath();c.moveTo(-54,-34);c.quadraticCurveTo(0,-24,54,-34);c.lineTo(52,-14);c.quadraticCurveTo(0,-2,-52,-14);c.closePath();c.fillStyle='#d3192f';c.fill();c.lineWidth=5;c.strokeStyle=OUT;c.stroke();c.restore();
 collar(c,'#d3192f');for(const s of[-1,1])el(c,'#fffaf0',s*50,-46,13,16,s*.4);
 const w=[...Array(11)].map((_,i)=>{const a=i*T/11-T/4;return[Math.cos(a)*56,-124+Math.sin(a)*46]});
 for(const[x,y]of w)el(c,'#fffaf0',x,y,22);el(c,'#fffaf0',0,-124,60,50,0,0);
 for(const s of[-1,1])sh(c,'#f8d3b8',()=>{c.moveTo(s*44,-124);c.quadraticCurveTo(s*84,-140,s*92,-112);c.quadraticCurveTo(s*70,-94,s*44,-108);c.closePath()});
 el(c,'#fbe3cf',0,-110,47,40);for(const x of[-26,0,26])el(c,'#fffaf0',x,-150,19,17);el(c,'#fffaf0',0,-160,40,16,0,0);
 for(const s of[-1,1]){sh(c,'#e9b04a',()=>{c.moveTo(s*30,-168);c.bezierCurveTo(s*40,-206,s*84,-196,s*78,-164);c.bezierCurveTo(s*74,-142,s*48,-150,s*56,-166);c.bezierCurveTo(s*60,-178,s*48,-178,s*44,-158);c.closePath()})}
 eyes(c,20,-114);sh(c,'#e58a8a',()=>{c.moveTo(-7,-101);c.quadraticCurveTo(0,-105,7,-101);c.lineTo(0,-94);c.closePath()},3);
 sh(c,0,()=>{c.moveTo(0,-94);c.quadraticCurveTo(-3,-85,-11,-88);c.moveTo(0,-94);c.quadraticCurveTo(3,-85,11,-88)},4)}
function pouch(c){ // 복주머니
 sh(c,'#d3192f',()=>{c.moveTo(-20,-34);c.bezierCurveTo(-62,-8,-50,46,0,46);c.bezierCurveTo(50,46,62,-8,20,-34);c.closePath()});
 sh(c,'#ef5b6c',()=>{c.moveTo(-20,-34);c.quadraticCurveTo(-34,-52,-26,-62);c.quadraticCurveTo(-13,-54,0,-62);c.quadraticCurveTo(13,-54,26,-62);c.quadraticCurveTo(34,-52,20,-34);c.closePath()});
 sh(c,'#ffd45e',()=>c.roundRect(-25,-41,50,12,6),4);el(c,'#ffd45e',0,10,21,21,0,4);
 c.save();c.fillStyle='#d3192f';c.font='27px Jua,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('복',0,12);c.restore()}
function plum(c,x,y,r){for(let i=0;i<5;i++){const a=i*T/5-T/4;el(c,'#ffb3c4',x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,r*.5,r*.5,0,r*.13)}el(c,'#ffb3c4',x,y,r*.5,r*.5,0,0);el(c,'#ffd45e',x,y,r*.25,r*.25,0,0)}
function plums(c){plum(c,0,-2,22);for(const s of[-1,1]){plum(c,s*33,5,14);sh(c,'#4c9a6d',()=>{c.moveTo(s*46,6);c.quadraticCurveTo(s*56,-8,s*68,4);c.quadraticCurveTo(s*56,14,s*46,6)},3)}}
function penguin(c){
 for(const s of[-1,1])el(c,'#f6a531',s*20,-5,18,9);
 for(const s of[-1,1])el(c,'#3c5688',s*50,-50,12,30,s*-.45);
 sh(c,'#3c5688',()=>{c.moveTo(0,-140);c.bezierCurveTo(66,-140,64,-10,34,-8);c.lineTo(-34,-8);c.bezierCurveTo(-64,-10,-66,-140,0,-140)});
 sh(c,'#fff',()=>{c.moveTo(0,-104);c.bezierCurveTo(16,-126,44,-112,38,-82);c.bezierCurveTo(46,-40,34,-13,20,-13);c.lineTo(-20,-13);c.bezierCurveTo(-34,-13,-46,-40,-38,-82);c.bezierCurveTo(-44,-112,-16,-126,0,-104)},0);
 eyes(c,19,-90);sh(c,'#f6a531',()=>{c.moveTo(-9,-84);c.quadraticCurveTo(0,-90,9,-84);c.lineTo(0,-73);c.closePath()},4);
 sh(c,'#e5283d',()=>c.roundRect(-44,-66,88,15,7));sh(c,'#e5283d',()=>c.roundRect(-30,-58,16,30,5));
 sh(c,0,()=>c.arc(0,-94,51,Math.PI*1.08,Math.PI*1.92),9);for(const s of[-1,1])el(c,'#ff9fb0',s*50,-96,13,17)}
function tree(c,col){
 c.fillStyle='#8a5a3c';c.fillRect(-9,-24,18,26);
 for(const[y,w,h]of[[-18,58,62],[-58,46,56],[-96,33,50]]){const p=()=>{c.moveTo(0,y-h);c.quadraticCurveTo(w*.35,y-h*.4,w,y);c.quadraticCurveTo(0,y+13,-w,y);c.quadraticCurveTo(-w*.35,y-h*.4,0,y-h)};
  sh(c,col,p,0);c.save();c.beginPath();p();c.clip();c.fillStyle='#0002';c.fillRect(8,y-h,w,h+14);c.fillStyle='#fff';c.beginPath();c.ellipse(0,y-h,w*.4,h*.32,0,0,T);c.fill();c.restore()}
 star(c,0,-150,13,'#ffd45e')}
function star(c,x,y,r,f){c.beginPath();for(let i=0;i<10;i++){const a=i*T/20*2-T/4,q=i%2?r*.5:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fillStyle=c.strokeStyle=f;c.lineWidth=r*.35;c.lineJoin='round';c.fill();c.stroke()}
function flake(c,x,y,r){c.strokeStyle='#ffffffd9';c.lineWidth=r*.2;c.lineCap='round';for(let i=0;i<6;i++){const a=i*T/6,X=Math.cos(a),Y=Math.sin(a);c.beginPath();c.moveTo(x,y);c.lineTo(x+X*r,y+Y*r);for(const d of[-.6,.6]){c.moveTo(x+X*r*.55,y+Y*r*.55);c.lineTo(x+X*r*.55+Math.cos(a+d)*r*.35,y+Y*r*.55+Math.sin(a+d)*r*.35)}c.stroke()}}
function holly(c){for(const s of[-1,1])at(c,0,0,1,c=>{sh(c,'#2f8f5b',()=>{c.moveTo(0,0);c.quadraticCurveTo(10,-20,22,-14);c.quadraticCurveTo(32,-26,42,-14);c.quadraticCurveTo(56,-16,62,0);c.quadraticCurveTo(54,14,42,11);c.quadraticCurveTo(32,22,22,11);c.quadraticCurveTo(10,16,0,0)},4)},s>0?-.35:Math.PI+.35);
 for(const[x,y]of[[-9,2],[9,2],[0,-11]])el(c,'#e5283d',x,y,10,10,0,4)}
function cane(c){for(const[col,w]of[[OUT,22],['#fff',15]]){c.beginPath();c.moveTo(0,50);c.lineTo(0,-20);c.arc(18,-20,18,Math.PI,0);c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';c.stroke()}
 c.setLineDash([11,13]);c.lineCap='butt';c.strokeStyle='#e5283d';c.lineWidth=15;c.stroke();c.setLineDash([])}

/* ---------- 프레임 (사진 칸은 투명) ---------- */
function buildFrame(L,K,title,date){
 const f=document.createElement('canvas');f.width=L.W;f.height=L.H;const c=f.getContext('2d'),{W,H,B}=L,NY=S.theme=='ny',deco=NY?plums:holly,hook=NY?(c=>at(c,0,8,.62,pouch)):cane,bit=NY?plum:flake;
 c.fillStyle=K.a;c.fillRect(0,0,W,H);
 let q=7;const R=()=>(q=q*16807%2147483647)/2147483647;
 for(let i=0;i<W*H/42000;i++){c.fillStyle=K.b;c.beginPath();c.arc(R()*W,R()*H,18+R()*46,0,T);c.fill()}
 for(let i=0;i<W*H/5200;i++){const x=R()*W,y=R()*H,r=2+R()*5;if(Math.abs(y-L.t[1])<52&&Math.abs(x-L.t[0])<L.t[2]/2)continue;c.fillStyle=S.col=='cream'?'#f0a94ab0':'#ffffffd0';c.beginPath();c.arc(x,y,r,0,T);c.fill()}
 if(L.pola)[[70,220,24],[545,560,22],[60,600,18],[60,1030,24],[552,1010,17],[545,1440,24],[505,215,16]].forEach(a=>bit(c,...a));
 // 폴라로이드 종이
 if(L.pola)for(const s of L.s){c.save();c.translate(s.x,s.y);c.rotate(s.r);c.fillStyle='#0003';c.fillRect(-s.w/2-18,-s.h/2-16,s.w+48,s.h+94);c.fillStyle='#fffdf8';c.fillRect(-s.w/2-24,-s.h/2-24,s.w+48,s.h+94);c.restore()}
 c.globalCompositeOperation='destination-out';c.fillStyle='#000';
 for(const s of L.s){c.save();c.translate(s.x,s.y);c.rotate(s.r);c.beginPath();c.roundRect(-s.w/2,-s.h/2,s.w,s.h,L.pola?2:12);c.fill();c.restore()}
 c.globalCompositeOperation='source-over';
 // 눈 언덕
 const g=H-B*.5;
 for(let i=0,n=Math.round(W/150);i<=n;i++)if(i%2&&!NY)bit(c,i*W/n,H-B*.78,17);
 if(NY){ // 해돋이와 산
  const sun=c.createLinearGradient(0,g-B*.45,0,g+20);sun.addColorStop(0,'#ffd45e');sun.addColorStop(1,'#ff8a4c');
  for(const[q,al]of[[.47,.35],[.39,1]]){c.globalAlpha=al;c.fillStyle=sun;c.beginPath();c.arc(W>700?W*.29:W*.5,g+B*.04,B*q*.95,0,T);c.fill()}c.globalAlpha=1;
  for(const s of[-1,1])for(const[x,w,h,o]of[[.33,.17,.15,.55],[.46,.17,.36,1]]){const X=W/2+s*W*x;c.globalAlpha=o;c.fillStyle=K.tree;c.beginPath();c.moveTo(X-w*W,g+B*.1);c.quadraticCurveTo(X-w*W*.35,g-B*h,X,g-B*h);c.quadraticCurveTo(X+w*W*.35,g-B*h,X+w*W,g+B*.1);c.fill()}c.globalAlpha=1}
 else{
 at(c,W*.09,g+16,B/235,c=>tree(c,K.tree));at(c,W*.91,g+14,B/215,c=>tree(c,K.tree));
 if(W>700){at(c,W*.19,g+10,B/300,c=>tree(c,K.tree));at(c,W*.81,g+6,B/320,c=>tree(c,K.tree))}
 }
 c.fillStyle=K.hill;c.beginPath();c.moveTo(0,g+10);c.bezierCurveTo(W*.25,g-B*.1,W*.35,g+B*.1,W*.55,g+B*.02);c.bezierCurveTo(W*.75,g-B*.08,W*.85,g,W,g+8);c.lineTo(W,H);c.lineTo(0,H);c.fill();
 c.fillStyle='#dfe8f5';c.beginPath();c.moveTo(0,H-B*.1);c.quadraticCurveTo(W*.5,H-B*.28,W,H-B*.08);c.lineTo(W,H);c.lineTo(0,H);c.fill();
 // 제목
 const[tx,ty,tw]=L.t;let fs=L.pola?54:W>700?78:56;
 const font=()=>c.font=fs+'px "Lilita One",Jua,sans-serif';font();
 const lim=L.pola?tw-50:tw-130;while(c.measureText(title).width>lim&&fs>16){fs--;font()}
 const w=c.measureText(title).width;c.textAlign='center';c.textBaseline='middle';
 if(L.pola){const h=88;for(const s of[-1,1])sh(c,'#1f6f45',()=>{c.moveTo(tx+s*180,ty-22);c.lineTo(tx+s*262,ty-22);c.lineTo(tx+s*238,ty+22);c.lineTo(tx+s*262,ty+66);c.lineTo(tx+s*180,ty+66);c.closePath()});
  sh(c,'#2f8f5b',()=>c.roundRect(tx-212,ty-h/2,424,h,10));c.fillStyle='#fff';c.fillText(title,tx,ty+3);
  for(const s of L.s){at(c,s.x+s.r*-200,s.y+s.h/2+36,.5,deco,s.r)}
  at(c,90,612,.8,hook,-.3);at(c,505,1046,.8,hook,.2);star(c,96,212,15,'#ffd45e');star(c,520,1420,17,'#ffd45e')}
 else{c.fillStyle=K.t;c.fillText(title,tx,ty+3);if(title)for(const s of[-1,1])at(c,tx+s*(w/2+46),ty,W>700?.62:.52,deco);
  // 칸 모서리 장식
  const a=L.s[0],z=L.s[L.s.length-1],k=W>700?1:.8;
  at(c,a.x-a.w/2+14,a.y-a.h/2+12,k*.95,deco,-.5);at(c,L.s.at(L.s.length>4?-1:1).x+ (W>700?L.s.at(-1).w/2-10:a.w/2-10),L.s[0].y-L.s[0].h/2+48*k,k*.8,hook,.25);
  star(c,z.x+z.w/2+4,z.y-z.h/2+10,17*k,'#ffd45e');star(c,a.x-a.w/2-4,z.y-z.h/2+z.h*.45,14*k,'#ffd45e')}
 // 친구들
 const k=B/225*(L.pola?.95:1),y=H-B*.2,d=122*k;
 if(NY){at(c,W/2-d,y,k,c=>puppy(c,1));at(c,W/2+d,y,k,c=>bear(c,1));at(c,W/2,y+5,k,sheep);
  if(W>700)for(const s of[-1,1]){at(c,W/2+s*W*.37,y-B*.12,B/250,pouch,s*.1);at(c,W/2+s*W*.27,y-B*.02,B/330,plums)}}
 else{at(c,W/2-d,y,k,c=>puppy(c));at(c,W/2+d*.12,y+4,k*.96,c=>bear(c));at(c,W/2+d*1.08,y+2,k*.95,penguin)}
 if(date){c.fillStyle='#8f0f20';c.font=(W>700?30:26)+'px "Lilita One",Jua,sans-serif';c.fillText(date,W/2,H-B*.085)}
 return f}

/* ---------- 합성 ---------- */
const N=()=>LAY[S.lay].s.length;
const today=()=>{const d=new Date,p=n=>String(n).padStart(2,'0');return d.getFullYear()+'. '+p(d.getMonth()+1)+'. '+p(d.getDate())};
function cover(s,p){const k=Math.max(s.w/p.im.width,s.h/p.im.height)*p.z,w=p.im.width*k,h=p.im.height*k;
 const mx=(w-s.w)/2,my=(h-s.h)/2;p.x=Math.max(-mx,Math.min(mx,p.x));p.y=Math.max(-my,Math.min(my,p.y));return[w,h]}
function render(c,ui){const L=LAY[S.lay],K=COL[S.col];c.clearRect(0,0,L.W,L.H);
 L.s.forEach((s,i)=>{const p=S.ph[i];c.save();c.translate(s.x,s.y);c.rotate(s.r);c.beginPath();c.rect(-s.w/2-2,-s.h/2-2,s.w+4,s.h+4);c.clip();
  if(p){const[w,h]=cover(s,p);c.drawImage(p.im,p.x-w/2,p.y-h/2,w,h);
   const lay=(m,f)=>{c.globalCompositeOperation=m;c.fillStyle=f;c.fillRect(-s.w,-s.h,s.w*2,s.h*2)};
   if(S.fil=='mono')lay('saturation','#808080');if(S.fil=='warm')lay('soft-light','#ffb06a99');if(S.fil=='bright')lay('screen','#4a3a40')}
  else if(ui){c.fillStyle=K.slot;c.fillRect(-s.w,-s.h,s.w*2,s.h*2);c.strokeStyle='#ffffffb0';c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(-24,0);c.lineTo(24,0);c.moveTo(0,-24);c.lineTo(0,24);c.stroke()}
  c.restore()});
 c.drawImage(frame,0,0);
 const s=ui&&L.s[S.sel];if(s){c.save();c.translate(s.x,s.y);c.rotate(s.r);c.strokeStyle='#ffd45e';c.lineWidth=9;c.strokeRect(-s.w/2,-s.h/2,s.w,s.h);c.restore()}}
const draw=()=>render(c0,true);
function chips(){$('chips').innerHTML=LAY[S.lay].s.map((_,i)=>`<button id="chip${i}" data-i="${i}" aria-pressed="${i==S.sel}">${i+1}컷${S.ph[i]?'':' +'}</button>`).join('');
 const p=S.ph[S.sel];$('edit').hidden=!p;cv.style.touchAction=p?'none':'manipulation';if(p){$('zoom').value=p.z;$('zl').textContent=S.sel+1+'컷 확대 (사진을 끌면 위치가 바뀌어요)'}}
function rebuild(){const L=LAY[S.lay];if(cv.width!=L.W||cv.height!=L.H){cv.width=L.W;cv.height=L.H}
 frame=buildFrame(L,COL[S.col],$('title').value.trim(),$('date').checked?today():'');$('twoL').hidden=L.W!=600;draw()}
function thumbs(){for(const k in LAY){const L=LAY[k],t=$('th-'+k),c=t.getContext('2d'),f=buildFrame(L,COL[S.col],$('title').value.trim(),'');t.width=L.W/5;t.height=L.H/5;c.fillStyle=COL[S.col].slot;c.fillRect(0,0,t.width,t.height);c.drawImage(f,0,0,t.width,t.height)}}
function opts(id,o,key,html){$(id).innerHTML=Object.keys(o).map(k=>`<button id="${key}-${k}" data-k="${k}">${html(k)}</button>`).join('');
 const mark=()=>{for(const b of $(id).children)b.setAttribute('aria-pressed',b.dataset.k==S[key])};mark();
 $(id).onclick=e=>{const b=e.target.closest('button');if(!b||running)return;S[key]=b.dataset.k;mark();if(key=='lay')S.sel=-1;if(key=='theme'&&Object.values(THEME).some(t=>t.t==$('title').value.trim()))$('title').value=THEME[S.theme].t;chips();rebuild();if(key=='col'||key=='theme')thumbs();snap()};return mark}
const say=t=>$('msg').textContent=t;

/* ---------- 사진 넣기 ---------- */
// r(가로/세로)을 주면 그 비율로 가운데를 잘라낸다
function shrink(src,w,h,flip,r){const sw=r?Math.min(w,h*r):w,sh=r?Math.min(h,w/r):h,k=Math.min(1,1600/Math.max(sw,sh)),c=document.createElement('canvas');c.width=sw*k;c.height=sh*k;const x=c.getContext('2d');if(flip){x.translate(c.width,0);x.scale(-1,1)}x.drawImage(src,(w-sw)/2,(h-sh)/2,sw,sh,0,0,c.width,c.height);return{im:c,x:0,y:0,z:1}}
const load=f=>new Promise((ok,no)=>{const i=new Image,u=URL.createObjectURL(f);i.onload=()=>{ok(shrink(i,i.naturalWidth,i.naturalHeight));URL.revokeObjectURL(u)};i.onerror=()=>{URL.revokeObjectURL(u);no()};i.src=u});
function pick(i){target=i;$('one').value='';$('one').click()}
function choose(i){if(running)return;if(i>=0&&!S.ph[i])return pick(i);S.sel=S.sel==i?-1:i;chips();draw()}
$('one').onchange=async e=>{const f=e.target.files[0],i=target;if(!f)return;try{S.ph[i]=await load(f);S.sel=i;say('')}catch{say('이 사진은 열 수 없어요. 다른 사진을 골라 주세요.')}chips();draw()};
$('many').onchange=async e=>{$('cdlg').close();const fs=[...e.target.files];e.target.value='';let bad=0,over=0;for(const f of fs){let i=0;while(i<N()&&S.ph[i])i++;if(i>=N()){over++;continue}try{S.ph[i]=await load(f)}catch{bad++}}
 chips();draw();say(bad?`${bad}장은 열 수 없었어요.`:over?`칸이 모두 차서 ${over}장은 넣지 못했어요.`:'')};
$('chips').onclick=e=>{const b=e.target.closest('button');if(b){const i=+b.dataset.i;choose(i);$('chip'+i)?.focus()}};
$('zoom').oninput=e=>{const p=S.ph[S.sel];if(p){p.z=+e.target.value;draw()}};
$('rep').onclick=()=>pick(S.sel);
$('del').onclick=()=>{S.ph[S.sel]=null;S.sel=-1;chips();draw()};
$('swap').onclick=()=>{const a=S.sel,b=(a+1)%N();[S.ph[a],S.ph[b]]=[S.ph[b],S.ph[a]];S.sel=b;chips();draw()};

/* 끌기, 두 손가락 확대 */
const pts=new Map;let moved=0,dist=0;
const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*cv.width/r.width,y:(e.clientY-r.top)*cv.height/r.height}};
const hit=p=>LAY[S.lay].s.findIndex(s=>{const a=p.x-s.x,b=p.y-s.y,C=Math.cos(-s.r),D=Math.sin(-s.r);return Math.abs(a*C-b*D)<s.w/2&&Math.abs(a*D+b*C)<s.h/2});
const gap=()=>{const[a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
cv.onpointerdown=e=>{if(!pts.size)moved=0;pts.set(e.pointerId,pos(e));cv.setPointerCapture(e.pointerId);if(pts.size==2)dist=gap()};
cv.onpointermove=e=>{const o=pts.get(e.pointerId);if(!o)return;const n=pos(e),p=S.ph[S.sel];moved+=Math.hypot(n.x-o.x,n.y-o.y);pts.set(e.pointerId,n);if(!p)return;
 if(pts.size==2){const g=gap();p.z=Math.max(1,Math.min(3,p.z*g/dist));dist=g;$('zoom').value=p.z}else if(moved>12){const r=LAY[S.lay].s[S.sel].r,a=n.x-o.x,b=n.y-o.y;p.x+=a*Math.cos(r)+b*Math.sin(r);p.y+=b*Math.cos(r)-a*Math.sin(r)}draw()};
cv.onpointerup=cv.onpointercancel=e=>{pts.delete(e.pointerId)};
cv.onclick=e=>{if(moved<=12){const i=hit(pos(e));i<0?(S.sel=-1,chips(),draw()):choose(i)}};

/* ---------- 카메라 ---------- */
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const MOBILE=/Android|iPhone|iPad/.test(navigator.userAgent)||(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
const nextCut=()=>[...Array(N()).keys()].find(i=>!S.ph[i])??-1;
const WHY={NotAllowedError:'카메라 사용이 허용되지 않았어요. 주소창의 자물쇠나 카메라 아이콘을 눌러 카메라를 허용한 뒤 다시 해 보세요.',NotFoundError:'연결된 카메라를 찾지 못했어요.',NotReadableError:'노트북이 카메라를 내주지 않고 있어요. 줌이나 카메라 앱을 닫고, 윈도우 설정의 개인 정보 보호에서 카메라가 켜져 있는지 확인한 뒤 다시 해 보세요.'};
function camDlg(msg){const i=nextCut();$('cm').textContent=msg;$('snapL').hidden=!MOBILE||i<0;$('snapT').textContent=i+1+'컷 찍기';$('useF').hidden=MOBILE;$('auto').textContent=MOBILE?'연속으로 찍기':'다시 해 보기';if(!$('cdlg').open)$('cdlg').showModal()}
$('snapF').onchange=async e=>{const f=e.target.files[0],i=nextCut();e.target.value='';if(!f||i<0)return;let m='';try{S.ph[i]=await load(f)}catch{m='사진을 열지 못했어요. 다시 찍어 주세요.'}
 chips();draw();if(nextCut()<0){$('cdlg').close();say('다 찍었어요!')}else camDlg(m||`${i+1}컷을 넣었어요. 이어서 찍어 주세요.`)};
$('cx').onclick=()=>$('cdlg').close();
$('auto').onclick=()=>{$('cdlg').close();shoot()};
$('shoot').onclick=()=>{if(running)return;MOBILE?camDlg(nextCut()<0?'칸이 모두 찼어요. 연속으로 찍으면 처음부터 다시 찍어요. 2장 더 찍은 뒤 골라요.':'한 컷씩 기본 카메라로 찍거나, 5초씩 세면서 연속으로 찍을 수 있어요. 연속 촬영은 2장 더 찍은 뒤 골라요.'):shoot()};
let live;const off=()=>{live?.getTracks().forEach(t=>t.stop());live=null;$('vid').srcObject=null};
addEventListener('pagehide',off);
async function cams(){try{return(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind=='videoinput'&&d.deviceId)}catch{return[]}}
async function fillCams(){const l=await cams(),o=$('camsel').value;$('camsel').replaceChildren(...l.map((d,i)=>new Option(d.label||'카메라 '+(i+1),d.deviceId)));if(l.some(d=>d.deviceId==o))$('camsel').value=o;$('pickW').hidden=l.length<2}
// 설정을 바꿔 가며, 안 되면 다른 카메라까지 차례로 시도
async function openCam(my){const v=$('vid'),id=$('camsel').value;let err;
 const list=[...(id?[{deviceId:{exact:id}}]:[]),{facingMode:'user',width:{ideal:1280}},true,{width:{ideal:640},height:{ideal:480}}],seen=new Set(id?[id]:[]);let more=false;
 for(let k=0;k<list.length&&my==token;k++){
  try{live=await navigator.mediaDevices.getUserMedia({video:list[k]});if(my!=token)return;
   v.srcObject=live;await Promise.race([v.play(),wait(4000)]);for(let n=0;!v.videoWidth&&n<20;n++)await wait(100);
   if(v.videoWidth){const u=live.getVideoTracks()[0].getSettings().deviceId;await fillCams();if(u)$('camsel').value=u;return}
   off();err={name:'NotReadableError'}
  }catch(e){off();err=e;if(e.name=='NotAllowedError'||e.name=='NotFoundError'&&!id)throw e}
  if(k==list.length-1&&!more){more=true;for(const d of await cams())if(!seen.has(d.deviceId))list.push({deviceId:{exact:d.deviceId}})}
  await wait(400)}
 if(my==token)throw err}
async function shoot(){if(running)return;let why;running=true;const my=++token,v=$('vid');say('카메라를 켜고 있어요. 카메라를 쓸지 물으면 허용을 눌러 주세요.');
 try{if(!navigator.mediaDevices?.getUserMedia)throw{name:'none'};
  await openCam(my);if(my!=token)throw 0;
  say('');S.sel=-1;let todo=[...Array(N()).keys()].filter(i=>!S.ph[i]);if(!todo.length)todo=[...Array(N()).keys()];
  chips();$('cam').hidden=false;$('chips').hidden=true;$('edit').hidden=true;$('box').scrollIntoView({block:'nearest'});
  // 채울 칸보다 EXTRA장 더 찍는다
  need=todo;shots=[];const total=todo.length+EXTRA;
  for(let k=0;k<total&&my==token;k++){const s=LAY[S.lay].s[todo[Math.min(k,todo.length-1)]],r=s.w/s.h;$('cam').style.setProperty('--r',r);film(total);for(let n=5;n&&my==token;n--){$('cnt').textContent=n;await wait(1000)}if(my!=token)break;shots.push(shrink(v,v.videoWidth,v.videoHeight,true,r));film(total);$('cnt').textContent='찰칵!';await wait(700)}
 }catch(e){if(e)why=WHY[e.name]||'이 화면에서는 카메라를 켤 수 없어요.'+(MOBILE?'':' Chrome이나 Edge에서 열어 보거나, 사진을 골라 넣어 주세요.')}
 off();$('cnt').textContent='';$('cam').hidden=true;$('film').hidden=true;$('chips').hidden=false;running=false;chips();draw();
 say('');
 // 칸보다 많이 찍었으면 고르고, 적게 찍었으면 순서대로 넣는다
 if(shots.length>need.length)openPick();else fill(shots);
 if(why){await fillCams();camDlg(why+(MOBILE&&nextCut()>=0?' 아래 찍기 버튼으로 한 컷씩 찍을 수도 있어요.':''))}}
$('stop').onclick=()=>{token++};

/* ---------- 찍은 사진 줄 ---------- */
function film(total){const done=shots.length,box=$('cells');
 if(!done)box.replaceChildren(...Array.from({length:total},(_,k)=>{const c=document.createElement('span');c.textContent=k+1;return c}));
 const c=box.children[done-1];if(c&&!c.className){const i=new Image;i.src=shots[done-1].im.toDataURL('image/jpeg',.6);i.alt=done+'번째 사진';c.className='done';c.replaceChildren(i)}
 $('left').textContent=done<total?`${total}장 중 ${done}장 찍었어요. ${total-done}장 남았어요.`:`${total}장 모두 찍었어요.`;
 const first=$('film').hidden;$('film').hidden=false;if(first)$('film').scrollIntoView({block:'nearest'})}

/* ---------- 사진 고르기 ---------- */
const EXTRA=2;
let shots=[],need=[],picked=[];
function fill(list){list.slice(0,need.length).forEach((p,k)=>S.ph[need[k]]=p);shots=[];chips();draw()}
function mark(){[...$('shots').children].forEach((b,k)=>{const n=picked.indexOf(k);b.setAttribute('aria-pressed',n>=0);b.lastChild.textContent=n<0?'':n+1});
 $('pm').textContent=`${shots.length}장 중 ${need.length}장을 넣을 순서대로 눌러 주세요. (${picked.length}/${need.length})`;$('pok').disabled=picked.length!=need.length}
function openPick(){picked=[];$('shots').replaceChildren(...shots.map((p,k)=>{const b=document.createElement('button'),i=new Image;i.src=p.im.toDataURL('image/jpeg',.8);i.alt=k+1+'번째 사진';b.append(i,document.createElement('b'));
  b.onclick=()=>{const n=picked.indexOf(k);if(n>=0)picked.splice(n,1);else if(picked.length<need.length)picked.push(k);mark()};return b}));mark();$('pdlg').showModal()}
$('pok').onclick=()=>$('pdlg').close();
// Esc 등으로 닫혀도 찍은 사진이 사라지지 않게, 고른 것 다음에 남은 순서대로 채운다
$('pdlg').onclose=()=>fill([...picked.map(k=>shots[k]),...shots.filter((_,k)=>!picked.includes(k))]);

/* ---------- 저장 ---------- */
let blob;
function output(){const L=LAY[S.lay],a=document.createElement('canvas');a.width=L.W;a.height=L.H;render(a.getContext('2d'),false);if(!($('two').checked&&L.W==600))return a;
 const b=document.createElement('canvas');b.width=1200;b.height=1800;const c=b.getContext('2d');c.drawImage(a,0,0);c.drawImage(a,600,0);return b}
$('save').onclick=()=>{const o=output();$('out').src=o.toDataURL('image/png');o.toBlob(b=>blob=b,'image/png');$('dlg').showModal()};
$('close').onclick=()=>$('dlg').close();
const download=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='my-4cut.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
if(window.claude?.use)window.claude.use('downloads').then(d=>{if(!d)return;$('dl').hidden=false;$('dl').onclick=async()=>{if(!blob)return;try{await d.save({filename:'my-4cut.png',data:blob})}catch{}}}).catch(()=>{});
else{$('dl').hidden=false;$('dl').onclick=()=>{if(blob)download()}}

/* ---------- 시작 ---------- */
const hot=window.claude?.hot;
const state=()=>({theme:S.theme,lay:S.lay,col:S.col,fil:S.fil,title:$('title').value,date:$('date').checked,two:$('two').checked});
const snap=()=>{hot?.snapshot?.(state)};
let tm;const fonts=()=>Promise.all([document.fonts.load('40px "Lilita One"','A1'),document.fonts.load('40px Jua',$('title').value+'가복')]).catch(()=>{});
$('title').oninput=()=>{rebuild();snap();clearTimeout(tm);tm=setTimeout(()=>fonts().then(()=>{rebuild();thumbs()}),300)};
$('date').onchange=()=>{rebuild();snap()};$('two').onchange=snap;
const start=d=>{if(d&&LAY[d.lay]&&COL[d.col]){S.theme=THEME[d.theme]?d.theme:'xmas';S.lay=d.lay;S.col=d.col;S.fil=FIL[d.fil]?d.fil:'none';$('title').value=d.title??'';$('date').checked=d.date;$('two').checked=d.two}
 opts('themes',THEME,'theme',k=>THEME[k].n);opts('lays',LAY,'lay',k=>`<canvas id="th-${k}"></canvas>${LAY[k].n}`);opts('cols',COL,'col',k=>`<i style="background:${COL[k].a}"></i>${COL[k].n}`);opts('fils',FIL,'fil',k=>FIL[k]);
 chips();rebuild();thumbs();fonts().then(()=>{rebuild();thumbs()})};
hot?.ready?hot.ready(start):start(hot?.data);
