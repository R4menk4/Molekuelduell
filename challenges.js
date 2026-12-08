/* One-tap rounds. EN data: Pauling scale, PubChem periodic table. */
const EN={H:2.20,C:2.55,N:3.04,O:3.44,F:3.98,Cl:3.16,Br:2.96};
const CHARGE=[["Methanol","CH₃–","O","H","",1],["Ethanol","CH₃–CH₂–","O","H","",1],["Fluorwasserstoff","","H","F","",1],["Chlorwasserstoff","","H","Cl","",1],["Bromwasserstoff","","H","Br","",1],["Chloromethan","","C","Cl","",1,"threeH"],["Bromethan","CH₃–","CH₂","Br","",1],["Propanon","CH₃–","C","O","",2,"methyl"],["Methanal","H–","C","O","",2,"hydrogen"],["Kohlenstoffdioxid","","O","C","=O",2],["Methoxyethan","CH₃–","O","CH₂","–CH₃",1],["Ethansäure","CH₃–","C","O","",2,"hydroxy"],["Ammoniak","","N","H","",1,"twoH"],["Methylamin","CH₃–","N","H","",1,"oneH"]];
const QUICK=[["wat","co2","Welches Molekül ist ein permanenter Dipol?",0,"Wasser ist gewinkelt. Seine O–H-Bindungsdipole heben sich nicht auf. Bei linearem CO₂ heben sich die beiden C=O-Bindungsdipole auf."],["mal","ch4","Welches Molekül ist ein permanenter Dipol?",0,"Methanal besitzt eine polare C=O-Gruppe und einen permanenten Moleküldipol. Beim symmetrischen Methan heben sich die Bindungsdipole auf."],["hcl","cl2","Welches Molekül besitzt zwei dauerhaft verschieden polarisierte Enden?",0,"In HCl zieht Cl die Bindungselektronen stärker an als H. In Cl₂ ziehen beide Atome gleich stark."],["ch3cl","co2","Welches Molekül bleibt insgesamt polar?",0,"Chloromethan ist unsymmetrisch. Bei CO₂ zeigen die gleich großen C=O-Bindungsdipole in Gegenrichtungen."],["etol","chlore","Welches Molekül kann ein H für eine typische Wasserstoffbrücke zu Wasser bereitstellen?",0,"Beim Ethanol ist das H der OH-Gruppe an O gebunden. Chlorethan hat kein an N, O oder F gebundenes H."],["pen","dme","Welches Molekül kann von Wasser eine Wasserstoffbrücke annehmen?",1,"Dimethylether hat freie Elektronenpaare am O und kann H-Brücken annehmen, obwohl ihm eine OH-Gruppe fehlt."],["cl2","br2","Zwischen welchen Molekülen wirken stärkere London-Kräfte?",1,"Br₂ hat die größere, leichter polarisierbare Elektronenwolke. Beide Moleküle sind unpolar."],["eth","pro","Welcher Stoff siedet bei Normaldruck höher?",1,"Propan ist größer und leichter polarisierbar. Zwischen seinen Molekülen wirken stärkere London-Kräfte."],["hep","hex","Welches der beiden unverzweigten Alkane siedet bei Normaldruck höher?",0,"Heptan hat die größere Elektronenwolke. Die stärkere London-Anziehung trägt zum höheren Siedepunkt bei."],["dme","etol","Gleiche Summenformel C₂H₆O: Welcher Stoff siedet bei Normaldruck höher?",1,"Ethanol hat eine OH-Gruppe. Im Reinstoff kann es neben London- und Dipol-Dipol-Wechselwirkungen auch Wasserstoffbrücken bilden."],["but","pal","Beide liegen bei ca. 58 g/mol. Welcher Stoff siedet bei Normaldruck höher?",1,"Propanal hat einen permanenten Dipol durch die Carbonylgruppe. Zwischen seinen Molekülen wirken auch Dipol-Dipol-Wechselwirkungen."],["chs","wat","Welcher Stoff siedet bei Normaldruck höher?",1,"Zwischen Wassermolekülen wirken Wasserstoffbrücken. Das erklärt den hohen Siedepunkt trotz ihrer geringeren molaren Masse."],["pol","hep","Welcher Stoff ohne Wasserstoffbrücken siedet bei Normaldruck trotzdem etwas höher als der andere?",1,"Heptan ist deutlich größer und leichter polarisierbar. Ein höherer Siedepunkt lässt sich nicht allein an der Art der Wechselwirkung ablesen."],["mform","etol","Welches Molekül kann eine Wasserstoffbrücke spenden, statt sie nur anzunehmen?",1,"Ethanol hat ein O-gebundenes H. Der Ester hat O-Atome mit freien Elektronenpaaren, aber kein O–H."]];
const enText=e=>EN[e].toFixed(2).replace('.',',');
const element=x=>x.match(/^[A-Z][a-z]?/)[0];
const elementsFor=c=>[...new Set((c.slice(1,5).join('')+({threeH:'HHH',methyl:'CH',hydrogen:'H',hydroxy:'OH',twoH:'HH',oneH:'H'}[c[6]]||'')).match(/Cl|Br|[HCNOF]/g))];
function chargeHint(c){return '<p class="enbox"><strong>Elektronegativität (Pauling)</strong><span>'+elementsFor(c).map(e=>'<span class="enchip">'+e+' <b>'+enText(e)+'</b></span>').join('')+'</span></p>'}
function chargeFact(c){
 const [a,b]=[element(c[2]),element(c[3])],hi=EN[a]>EN[b]?a:b,lo=hi===a?b:a;
 return hi+' ('+enText(hi)+') zieht die Bindungselektronen stärker an als '+lo+' ('+enText(lo)+'). Deshalb gilt an der markierten Bindung: '+hi+' δ⁻, '+lo+' δ⁺.';
}
function drawCharge(c,incorrect){
 const [,left,a,b,right,n,branch]=c;
 const aNeg=(EN[element(a)]>EN[element(b)])!==incorrect;
 const atomColor={O:'#ff937e',N:'#8bd7ff',F:'#b4eeca',Cl:'#b4eeca',Br:'#f0bd95'};
 const tx=(x,y,t,anch='middle',fill='#edf6ff',size=23)=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anch+'" dominant-baseline="central" fill="'+fill+'" font-weight="750" font-size="'+size+'">'+t+'</text>';
 const l=(x,y,X,Y,hi=false)=>'<path d="M'+x+' '+y+' L'+X+' '+Y+'" fill="none" stroke="'+(hi?'#f7d28f':'#e0eafa')+'" stroke-width="'+(hi?'2.6':'2')+'" stroke-linecap="round"/>';
 const w=t=>t.length===1?10: t.length===2?14:22;
 let ext='';
 if(branch==='threeH'){
   ext=l(115,43,115,31)+tx(115,22,'H')+l(108,58,86,74)+tx(75,80,'H')+l(115,64,115,79)+tx(115,92,'H');
 }else if(branch){
   const series={methyl:'CH₃',hydrogen:'H',hydroxy:'OH',twoH:'H',oneH:'H'};
   ext=l(115,62,115,79)+tx(115,91,series[branch],'middle',branch==='hydroxy'?'#ff937e':'#edf6ff',19);
   if(branch==='twoH')ext+=l(106,45,87,28)+tx(76,19,'H');
 }
 const leftX=115-w(a),rightX=182+w(b);
 let seg=(n===2?[51,57]:[54]).map(y=>l(115+w(a)+3,y,182-w(b)-3,y,true)).join('');
 const aOff=branch==='threeH'||branch==='twoH'?-18:0;
 const leftEnd=left.endsWith('–')?left.slice(0,-1):left;
 const rightStart=right.startsWith('–')||right.startsWith('=')?right.slice(1):right;
 let tails=(leftEnd?tx(leftX-19,54,leftEnd,'end')+l(leftX-16,54,leftX-3,54):'')+(rightStart?tx(rightX+20,54,rightStart,'start')+(right.startsWith('=')?l(rightX+3,51,rightX+16,51)+l(rightX+3,57,rightX+16,57):l(rightX+3,54,rightX+16,54)):'');
 return '<svg class="molSvg chargeSvg" viewBox="0 0 310 104" aria-hidden="true" focusable="false">'+seg+tails+ext+tx(115,54,a,'middle',atomColor[element(a)]||'#edf6ff')+tx(182,54,b,'middle',atomColor[element(b)]||'#edf6ff')+tx(115+aOff,14,aNeg?'δ⁻':'δ⁺','middle','#f7d28f',22)+tx(182,14,aNeg?'δ⁺':'δ⁻','middle','#f7d28f',22)+'</svg>';
}

