/* Four intentionally complementary ways of drawing a molecule.
   Model coordinates are schematic projections, not measured geometries. */
const DRAW = (() => {
const ink='#edf6ff', O='#ff937e', N='#8bd7ff', Cl='#a5e9ab';
const artColor={H:'#ecf5ff',C:'#8a9db7',O,N,Cl};
const svg=(body,view='0 0 240 88')=>'<svg class="molSvg" viewBox="'+view+'" aria-hidden="true" focusable="false">'+body+'</svg>';
const line=(x,y,a,b,w=2.7,c=ink)=>'<path d="M'+x+' '+y+' L'+a+' '+b+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>';
const txt=(x,y,s,c=ink,size=20)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="central" fill="'+c+'" font-size="'+size+'" font-weight="750">'+s+'</text>';
const chain=(n,dec={})=>{
 const ox=126-(n-1)*15-(dec.end?14:0), y=49, p=Array.from({length:n},(_,i)=>[ox+i*30,y+(i%2===0?8:-9)]);
 let strokes=p.slice(1).map((v,i)=>line(...p[i],...v)).join('');
 if(dec.end){const [x,v]=p.at(-1),dy=(n%2===0?14:-14);strokes+=line(x,v,x+26,v+dy)+txt(x+41,v+dy,'OH',O,16)}
 if(dec.hal){const [x,v]=p.at(-1);strokes+=line(x,v,x+26,v+16)+txt(x+43,v+16,'Cl',Cl,17)}
 if(dec.branch!==undefined){const [x,v]=p[dec.branch];strokes+=line(x,v,x,v-29)}
 if(dec.carb!==undefined){const [x,v]=p[dec.carb];strokes+=line(x-3,v-1,x-3,v-24,2.4)+line(x+3,v-1,x+3,v-24,2.4)+txt(x,v-29,'O',O,16)}
 return svg(strokes);
};
const sk={but:()=>chain(4),pen:()=>chain(5),hep:()=>chain(7),hex:()=>chain(6),oct:()=>chain(8),iso:()=>chain(4,{branch:1}),pro:()=>chain(3),bol:()=>chain(4,{end:true}),pol:()=>chain(3,{end:true}),etol:()=>chain(2,{end:true}),ace:()=>chain(3,{carb:1}),ket:()=>chain(4,{carb:1}),chlore:()=>chain(2,{hal:true}),eth:()=>chain(2),pal:()=>chain(3,{carb:0})};
const charts={
  wat:{p:[[120,30,'O',0],[90,55,'H',0],[150,55,'H',0]],b:[[0,1],[0,2]]},
  co2:{p:[[76,44,'O',0],[120,44,'C',0],[164,44,'O',0]],b:[[0,1,2],[1,2,2]]},
  ch4:{p:[[120,41,'C',0],[120,9,'H',1],[85,54,'H',1],[146,31,'H',-1],[139,68,'H',2]],b:[[0,1],[0,2],[0,3],[0,4]]},
  ch3cl:{p:[[120,41,'C',0],[120,9,'H',1],[85,54,'H',1],[154,31,'Cl',-1],[139,68,'H',2]],b:[[0,1],[0,2],[0,3],[0,4]]},
  nh3:{p:[[120,28,'N',0],[86,54,'H',1],[155,43,'H',-1],[131,66,'H',2]],b:[[0,1],[0,2],[0,3]]},
  meol:{p:[[108,45,'C',0],[150,37,'O',0],[172,61,'H',1],[80,21,'H',-1],[75,59,'H',0],[116,72,'H',2]],b:[[0,1],[1,2],[0,3],[0,4],[0,5]]},
  mal:{p:[[116,47,'C',0],[116,12,'O',0],[86,66,'H',0],[146,66,'H',0]],b:[[0,1,2],[0,2],[0,3]]},
  eth:{p:[[101,46,'C',0],[141,46,'C',0],[82,21,'H',-1],[67,52,'H',1],[95,72,'H',2],[144,16,'H',2],[169,31,'H',-1],[163,70,'H',1]],b:[[0,1],[0,2],[0,3],[0,4],[1,5],[1,6],[1,7]]}
};
let serial=0;
function diagram(data,balls){
 const {p,b}=data, id='g'+(++serial);
 const atoms=balls?[...p].sort((a,b)=>a[3]-b[3]):p;
 const bonds=b.map(([i,j,n])=>{
  const [x,y,a]=p[i], [u,v,z]=p[j],dx=u-x,dy=v-y,len=Math.hypot(dx,dy),off=n===2?[-3,3]:[0]; const cut=balls?0:12;
  return off.map(o=>line(x+dx/len*cut-dy/len*o,y+dy/len*cut+dx/len*o,u-dx/len*cut-dy/len*o,v-dy/len*cut+dx/len*o,balls?4:2.4,balls?'#9aafc9':ink)).join('');
 }).join('');
 const defs=balls?'<defs>'+Object.entries(artColor).map(([k,c])=>'<radialGradient id="'+id+k+'" cx="30%" cy="28%" r="70%"><stop stop-color="#fff"/><stop offset=".4" stop-color="'+c+'"/><stop offset="1" stop-color="#25324a"/></radialGradient>').join('')+'</defs>':'';
 let art=atoms.map(([x,y,a,depth])=>{if(!balls)return txt(x,y,a,artColor[a]??ink,18);
   const r=(a==='H'?8:a==='Cl'?15:13)+Math.max(-1,Math.min(1,depth));
   return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#'+id+a+')" stroke="'+artColor[a]+'" stroke-width=".65"/>';
 }).join('');
 return svg(defs+bonds+art,'40 -1 160 89');
}
function half(formula){
 let size=formula.length>18?17:formula.length>13?19:22;
 return svg(txt(120,44,formula.replace(/Cl|O|N/g,s=>'<tspan fill="'+(artColor[s]??ink)+'">'+s+'</tspan>'),ink,size));
}
function kinds(k){return ['halb',...(sk[k]?['skelett']:[]),...(charts[k]?['struktur','kugel']:[])];}
function render(k,mode,formula){if(mode==='skelett')return sk[k]();if(mode==='struktur'||mode==='kugel')return diagram(charts[k],mode==='kugel');return half(formula);}
function choose(k,r){
 const available=kinds(k);
 return available[Math.min(available.length-1,Math.floor(r*available.length))];
}
return {render,choose,kinds};
})();
