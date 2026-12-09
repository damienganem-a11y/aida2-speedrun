// AIDA Speedrun · study diagrams. Original schematic drawings of the concepts taught in the AIDA2 and AIDA3 courses.
// window.FIGS[id] = {t: title, c: caption, s: svg markup}. window.FIGMAP[course][chapter][part] = [fig ids].
(function(){
const W=340, C={tx:"#EAF6FF",mu:"rgba(234,246,255,.62)",ln:"rgba(234,246,255,.28)",cy:"#5FE3FF",bl:"#4C9BFF",ye:"#FFD23F",re:"#FF6B6B",gr:"#49E39B",pu:"#B38CFF",or:"#FFA24C",bg:"rgba(255,255,255,.07)"};
let ID="";
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.s||12}" fill="${o.f||C.tx}" font-weight="${o.w||500}" text-anchor="${o.a||"start"}"${o.i?' font-style="italic"':""}>${o.raw?s:esc(s)}</text>`;
const TL=(x,y,lines,o={})=>lines.map((l,k)=>T(x,y+k*((o.s||12)+3),l,o)).join("");
const R=(x,y,w,h,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r??8}" fill="${o.f||C.bg}" stroke="${o.st||"none"}" stroke-width="${o.sw||1.2}"${o.da?` stroke-dasharray="${o.da}"`:""}/>`;
const L=(x1,y1,x2,y2,o={})=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.st||C.ln}" stroke-width="${o.sw||1.5}"${o.da?` stroke-dasharray="${o.da}"`:""}${o.ar?` marker-end="url(#a${o.ar}-${ID})"`:""} stroke-linecap="round"/>`;
const P=(d,o={})=>`<path d="${d}" fill="${o.f||"none"}" stroke="${o.st||C.ln}" stroke-width="${o.sw||1.5}"${o.da?` stroke-dasharray="${o.da}"`:""}${o.ar?` marker-end="url(#a${o.ar}-${ID})"`:""} stroke-linecap="round" stroke-linejoin="round"/>`;
const Ci=(x,y,r,o={})=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${o.f||"none"}" stroke="${o.st||"none"}" stroke-width="${o.sw||1.5}"${o.da?` stroke-dasharray="${o.da}"`:""}/>`;
const chip=(x,y,w,txt,col,o={})=>R(x,y,w,o.h||24,{f:col+"26",st:col,r:12})+T(x+w/2,y+(o.h||24)/2+4.5,txt,{a:"middle",s:o.s||12,w:700,f:o.tf||C.tx});
const mk=(k,col)=>`<marker id="a${k}-${ID}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${col}"/></marker>`;
const svg=(id,h,body,label)=>`<svg viewBox="0 0 ${W} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(label)}" font-family="Inter,system-ui,sans-serif"><defs>${mk("w",C.mu)}${mk("c",C.cy)}${mk("y",C.ye)}${mk("r",C.re)}${mk("g",C.gr)}${mk("b",C.bl)}${mk("p",C.pu)}</defs>${body}</svg>`;
const F={};
const def=(id,t,c,h,fn)=>{ID=id;F[id]={t,c,s:svg(id,h,fn(),t)};};

/* ---------- shared ---------- */
def("ladder","The AIDA ladder","Each level goes deeper and asks for longer holds. AIDA4 adds first aid.",232,()=>{
  const rows=[["AIDA1","10","No performance requirement",C.gr],["AIDA2","20","STA 2:00 · DYNB 40 m · CWTB 12 m",C.cy],["AIDA3","30","STA 2:45 · DYNB 55 m · CWTB 24 m",C.bl],["AIDA4","38","STA 3:30 · DYNB 70 · CWTB 32 · first aid",C.pu]];
  let s=L(304,14,304,214,{st:C.ln,sw:2});
  [0,10,20,30,38].forEach(d=>{const y=14+d*5;s+=L(300,y,308,y)+T(312,y+4,d+" m",{s:10,f:C.mu});});
  rows.forEach(([n,d,req,col],k)=>{const y=14+k*52, x=4+k*6;
    s+=R(x,y,284-k*6,44,{f:col+"1f",st:col})+T(x+12,y+19,n,{s:15,w:800,f:col})+T(x+78,y+19,"max "+d+" m",{s:13,w:700})+T(x+12,y+35,req,{s:10.5,f:C.mu});
    s+=L(288,y+22,304,14+d*5,{st:col,sw:1.2,da:"3 3"})+Ci(304,14+d*5,4,{f:col});});
  return s;});

def("airway","The path of air","From nose or mouth to the alveoli, where gas exchange happens.",262,()=>{
  const st=["Nose / mouth","Pharynx","Larynx","Trachea","2 bronchi","Bronchioles","Alveoli"];let s="";
  st.forEach((n,k)=>{const y=10+k*34, last=k===st.length-1;s+=R(8,y,120,26,{f:last?C.cy+"30":C.bg,st:last?C.cy:C.ln,r:13})+T(68,y+17.5,n,{a:"middle",s:12,w:last?800:600});if(!last)s+=L(68,y+27,68,y+33,{st:C.mu,ar:"w"});});
  s+=T(68,256,"gas exchange here",{a:"middle",s:10.5,f:C.cy});
  // tree
  s+=P("M248,18 L248,78",{st:C.tx,sw:5})+P("M248,78 Q238,96 214,112 M248,78 Q258,96 282,112",{st:C.tx,sw:4});
  [[214,112,-1],[282,112,1]].forEach(([x,y,d])=>{s+=P(`M${x},${y} Q${x+d*4},${y+24} ${x-d*14},${y+46} M${x},${y} Q${x+d*14},${y+26} ${x+d*20},${y+52} M${x},${y} Q${x-d*20},${y+14} ${x-d*30},${y+28}`,{st:C.mu,sw:2.2});
    [[x-d*14,y+46],[x+d*20,y+52],[x-d*30,y+28]].forEach(([a,b])=>{for(let i=0;i<4;i++)s+=Ci(a+(i%2?5:-5)*(i>1?1:-1)*0.8,b+(i>1?6:0),4.2,{f:C.cy+"55",st:C.cy,sw:1});});});
  s+=P("M196,92 C160,110 166,206 214,214 C236,216 244,196 242,170 L242,102",{st:C.pu,sw:1.4,da:"4 3"})+P("M300,92 C336,110 330,206 282,214 C260,216 252,196 254,170 L254,102",{st:C.pu,sw:1.4,da:"4 3"});
  s+=T(262,30,"trachea",{s:10.5,f:C.mu})+T(262,86,"bronchi",{s:10.5,f:C.mu})+T(248,236,"lungs",{a:"middle",s:10.5,f:C.pu});
  return s;});

def("alveolus","Gas exchange in an alveolus","Walls one cell thick. Gases diffuse from high to low concentration.",200,()=>{
  let s=Ci(92,92,62,{f:C.cy+"18",st:C.cy,sw:2})+T(92,64,"ALVEOLUS",{a:"middle",s:11,w:800,f:C.cy})+T(92,80,"air",{a:"middle",s:11,f:C.mu});
  s+=T(92,104,"O₂ high",{a:"middle",s:12,w:700,f:C.cy})+T(92,120,"CO₂ low",{a:"middle",s:12,w:700,f:C.ye});
  s+=`<defs><linearGradient id="bg-${ID}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${C.pu}"/><stop offset="1" stop-color="${C.re}"/></linearGradient></defs>`;
  s+=R(196,14,46,164,{f:`url(#bg-${ID})`,r:23})+T(219,190,"capillary",{a:"middle",s:11,f:C.mu});
  s+=L(219,160,219,34,{st:"#fff",sw:1.5,ar:"w"})+T(250,98,"blood",{s:10.5,f:C.mu})+T(250,112,"flow",{s:10.5,f:C.mu});
  s+=L(150,70,192,70,{st:C.cy,sw:3,ar:"c"})+T(171,62,"O₂",{a:"middle",s:12,w:800,f:C.cy});
  s+=L(192,124,150,124,{st:C.ye,sw:3,ar:"y"})+T(171,142,"CO₂",{a:"middle",s:12,w:800,f:C.ye});
  s+=T(262,40,"arrives",{s:10.5,f:C.pu})+T(262,52,"O₂-poor",{s:10.5,f:C.pu})+T(262,160,"",{});
  s+=T(262,150,"leaves",{s:10.5,f:C.re})+T(262,162,"O₂-rich",{s:10.5,f:C.re});
  return s;});

def("circulation","Two loops in series","Arteries leave the heart, veins return to it. The lungs are the exception to the colours.",268,()=>{
  let s=R(120,110,100,50,{f:C.bg,st:C.tx,r:20})+L(170,112,170,158,{st:C.ln})+T(145,132,"right",{a:"middle",s:10.5,f:C.mu})+T(145,146,"heart",{a:"middle",s:10.5,f:C.mu})+T(195,132,"left",{a:"middle",s:10.5,f:C.mu})+T(195,146,"heart",{a:"middle",s:10.5,f:C.mu});
  s+=R(110,12,120,40,{f:C.cy+"22",st:C.cy,r:20})+T(170,30,"LUNGS",{a:"middle",s:12,w:800,f:C.cy})+T(170,44,"O₂ in · CO₂ out",{a:"middle",s:10.5,f:C.mu});
  s+=R(110,220,120,40,{f:C.or+"22",st:C.or,r:20})+T(170,238,"BODY TISSUES",{a:"middle",s:12,w:800,f:C.or})+T(170,252,"use O₂ · make CO₂",{a:"middle",s:10.5,f:C.mu});
  s+=P("M135,110 C100,96 92,62 112,40",{st:C.bl,sw:3.5,ar:"b"})+P("M228,40 C250,62 240,96 205,110",{st:C.re,sw:3.5,ar:"r"});
  s+=P("M205,160 C248,176 250,214 230,236",{st:C.re,sw:3.5,ar:"r"})+P("M112,236 C88,214 92,176 135,160",{st:C.bl,sw:3.5,ar:"b"});
  s+=TL(8,60,["pulmonary","ARTERY","O₂-poor"],{s:10.5,f:C.bl,w:700})+TL(258,60,["pulmonary","VEIN","O₂-rich"],{s:10.5,f:C.re,w:700});
  s+=TL(258,188,["arteries","O₂-rich"],{s:10.5,f:C.re,w:700})+TL(8,188,["veins","O₂-poor"],{s:10.5,f:C.bl,w:700});
  s+=T(170,82,"pulmonary loop",{a:"middle",s:10.5,f:C.mu,i:1})+T(170,196,"systemic loop",{a:"middle",s:10.5,f:C.mu,i:1});
  return s;});

def("diaphragm","Breathing: the diaphragm does the work","Inhale = the diaphragm contracts and flattens. Exhale = it relaxes and air flows out passively.",210,()=>{
  let s="";[[8,"INHALE",1],[176,"EXHALE",0]].forEach(([x,lab,inh])=>{
    const cx=x+78;s+=T(cx,16,lab,{a:"middle",s:12,w:800,f:inh?C.cy:C.ye});
    s+=P(`M${cx-58},${40} Q${cx-66},${120} ${cx-54},${168} M${cx+58},40 Q${cx+66},120 ${cx+54},168`,{st:C.mu,sw:1.4});
    for(let k=0;k<5;k++)s+=P(`M${cx-58},${52+k*22} Q${cx},${62+k*22} ${cx+58},${52+k*22}`,{st:C.ln,sw:1});
    const lw=inh?42:34, lh=inh?100:76;
    s+=`<ellipse cx="${cx-26}" cy="${48+lh/2+4}" rx="${lw/2+4}" ry="${lh/2}" fill="${C.cy}${inh?"40":"22"}" stroke="${C.cy}"/><ellipse cx="${cx+26}" cy="${48+lh/2+4}" rx="${lw/2+4}" ry="${lh/2}" fill="${C.cy}${inh?"40":"22"}" stroke="${C.cy}"/>`;
    const dy=inh?160:128;s+=P(`M${cx-62},${dy+8} Q${cx},${inh?dy-10:dy-48} ${cx+62},${dy+8}`,{st:C.or,sw:3.5});
    s+=L(cx,inh?dy-18:dy+4,cx,inh?dy+8:dy-26,{st:C.or,sw:2.5,ar:"w"});
    s+=T(cx,196,inh?"contracts · flattens · belly out":"relaxes · rises · passive",{a:"middle",s:10.5,f:C.mu});});
  s+=T(170,184,"diaphragm",{a:"middle",s:10.5,f:C.or,w:700});
  return s;});

def("hypervent","Why hyperventilation is a trap","It barely adds O₂. It lowers CO₂, so the urge to breathe comes too late.",266,()=>{
  const pan=(y0,title,c0,c1,o2end,col,note)=>{const x0=30,x1=330,yT=y0+16,yB=y0+106,yU=yT+24,yBO=yT+72;
    let r=T(8,y0+4,title,{s:12,w:800,f:col})+T(x1,y0+4,note,{a:"end",s:10.5,w:800,f:col});
    r+=L(x0,yT,x0,yB,{st:C.ln})+L(x0,yB,x1,yB,{st:C.ln})+T(x1,yB+12,"time →",{a:"end",s:9.5,f:C.mu});
    r+=L(x0,yU,x1,yU,{st:C.ye,sw:1.1,da:"4 3"})+T(x0+4,yU-4,"CO₂: strong urge to breathe",{s:9.5,f:C.ye});
    r+=L(x0,yBO,x1,yBO,{st:C.re,sw:1.1,da:"4 3"})+T(x0+4,yBO-4,"O₂: blackout ≈ 45%",{s:9.5,f:C.re});
    r+=P(`M${x0},${yT+4} C${x0+140},${yT+6} ${x0+200},${yT+30} ${o2end},${yBO+12}`,{st:C.cy,sw:2.5})+T(x0+150,yT+2,"O₂",{s:10,w:800,f:C.cy});
    r+=L(x0,yB-c0,x1,yB-c1,{st:C.ye,sw:2.5})+T(x1-4,yB-c1+14,"CO₂",{a:"end",s:10,w:800,f:C.ye});
    return r;};
  let s=pan(4,"Normal breathe-up",12,104,326,C.gr,"urge first: you stop in time ✓");
  s+=Ci(30+300*((106-24-16-12+0)/(104-12)),20+24,5,{f:C.ye});
  s+=pan(136,"After hyperventilating",2,52,262,C.re,"blackout first, no warning ✕");
  s+=T(250,136+16+72+4,"✕",{s:16,w:800,f:C.re,a:"middle"});
  return s;});

def("cycle","The freedive breathing cycle","No special breath-up: the same 4 phases every time.",232,()=>{
  const pos=[[170,26],[262,116],[170,206],[78,116]],st=[["1","Relaxation",C.gr],["2","One full breath",C.cy],["3","Breath hold",C.bl],["4","Recovery breathing",C.ye]];
  let s=`<ellipse cx="170" cy="116" rx="92" ry="90" fill="none" stroke="${C.ln}" stroke-width="2" stroke-dasharray="5 5"/>`;
  [[218,44,250,80],[250,152,218,188],[122,188,90,152],[90,80,122,44]].forEach(([a,b,c,d])=>s+=P(`M${a},${b} Q${(a+c)/2+(c>a?14:-14)*(d>b?1:-1)*0},${(b+d)/2} ${c},${d}`,{st:C.mu,sw:2,ar:"w"}));
  st.forEach(([n,lab,col],k)=>{const [x,y]=pos[k];s+=R(x-74,y-17,148,34,{f:col+"2a",st:col,r:17})+T(x-60,y+5.5,n,{s:14,w:800,f:col})+T(x+8,y+4.5,lab,{a:"middle",s:11,w:700});});
  return s;});

def("fullbreath","One full breath, in two stages","Belly first, then chest. Shoulders soft, then close the glottis.",214,()=>{
  let s=P("M110,30 Q170,10 230,30 L246,70 Q252,150 232,196 L108,196 Q88,150 94,70 Z",{st:C.mu,sw:1.5});
  s+=`<clipPath id="cl-${ID}"><path d="M110,30 Q170,10 230,30 L246,70 Q252,150 232,196 L108,196 Q88,150 94,70 Z"/></clipPath>`;
  s+=`<g clip-path="url(#cl-${ID})">${R(80,118,180,80,{f:C.gr+"40",r:0})}${R(80,10,180,108,{f:C.cy+"33",r:0})}</g>`;
  s+=L(94,118,246,118,{st:C.tx,da:"4 3",sw:1});
  s+=T(170,162,"1",{a:"middle",s:26,w:800,f:C.gr})+T(170,182,"belly",{a:"middle",s:12,w:700})+T(170,72,"2",{a:"middle",s:26,w:800,f:C.cy})+T(170,92,"chest & ribs",{a:"middle",s:12,w:700});
  s+=TL(8,40,["Before:","exhale a bit","more than usual"],{s:11,f:C.mu})+TL(258,40,["Shoulders","stay soft"],{s:11,f:C.mu})+TL(258,150,["Then close","the glottis,","release tension"],{s:11,f:C.mu});
  s+=TL(8,150,["Slow and","relaxed,","no strain"],{s:11,f:C.mu});
  return s;});

def("boyle","Boyle's law: depth vs air volume","Pressure rises 1 bar every 10 m. Air shrinks fastest near the surface.",236,()=>{
  const rows=[[0,1,"1"],[10,2,"½"],[20,3,"⅓"],[30,4,"¼"]];let s=T(30,16,"DEPTH",{a:"middle",s:10,w:800,f:C.mu})+T(96,16,"PRESSURE",{a:"middle",s:10,w:800,f:C.mu})+T(176,16,"AIR VOLUME",{a:"middle",s:10,w:800,f:C.mu});
  s+=`<defs><linearGradient id="sea-${ID}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.cy}" stop-opacity=".12"/><stop offset="1" stop-color="${C.bl}" stop-opacity=".32"/></linearGradient></defs>`+R(4,26,332,206,{f:`url(#sea-${ID})`,r:12});
  rows.forEach(([d,p,v],k)=>{const y=58+k*50, rad=22/Math.sqrt(p);
    s+=T(30,y+5,d+" m",{a:"middle",s:14,w:800})+T(96,y+5,p+" bar",{a:"middle",s:14,w:800,f:C.cy})+Ci(176,y,rad,{f:C.ye+"55",st:C.ye,sw:2})+T(212,y+5,v,{s:15,w:800,f:C.ye});});
  [["−50%",C.re],["−33%",C.or],["−25%",C.ye]].forEach(([t,col],k)=>{const y=58+k*50+25;s+=R(254,y-12,70,24,{f:col+"2a",st:col,r:12})+T(289,y+4.5,t,{a:"middle",s:12,w:800,f:col});});
  s+=T(289,44,"change",{a:"middle",s:10,w:800,f:C.mu});
  return s;});

def("ear","Anatomy of the ear","Outer ear: flooded with water. Middle ear: air, you equalize it. Inner ear: fluid, nothing to do.",226,()=>{
  let s=P("M28,40 C6,60 6,130 30,160 C44,176 56,150 52,128 C48,108 60,92 66,96",{st:C.mu,sw:2})+T(12,190,"outer ear",{s:10.5,f:C.mu});
  s+=R(60,88,86,26,{f:C.bl+"40",st:C.bl,r:6})+T(103,82,"ear canal (water)",{a:"middle",s:10.5,f:C.bl,w:700});
  s+=P("M148,80 Q154,101 148,122",{st:C.ye,sw:4})+T(150,140,"eardrum",{a:"middle",s:10.5,f:C.ye,w:700});
  s+=R(154,72,64,58,{f:C.cy+"1c",st:C.cy,r:14})+T(186,66,"middle ear (air)",{a:"middle",s:10.5,f:C.cy,w:700});
  s+=P("M160,100 L176,96 L190,104 L204,98",{st:C.tx,sw:2.5})+T(186,124,"ossicles",{a:"middle",s:9.5,f:C.mu});
  s+=P("M246,98 m-16,0 a16,16 0 1,1 32,0 a12,12 0 1,1 -24,0 a8,8 0 1,1 16,0 a4,4 0 1,1 -8,0",{st:C.pu,sw:2.5})+L(218,100,230,100,{st:C.pu});
  s+=TL(268,86,["inner ear","(cochlea)","fluid-filled"],{s:10.5,f:C.pu,w:700});
  s+=P("M196,130 C206,160 230,180 268,196",{st:C.gr,sw:7})+P("M196,130 C206,160 230,180 268,196",{st:"#0b2540",sw:3})+R(270,184,64,28,{f:C.gr+"26",st:C.gr,r:14})+T(302,202,"nose/throat",{a:"middle",s:10,w:700});
  s+=T(212,214,"Eustachian tube",{a:"middle",s:10.5,f:C.gr,w:700});
  return s;});

def("middleear","Why you equalize","Descending without equalizing pushes the eardrum in. Equalizing sends air up the Eustachian tube.",196,()=>{
  let s="";[[6,"NOT EQUALIZED",0],[174,"EQUALIZED",1]].forEach(([x,lab,ok])=>{
    s+=T(x+80,14,lab,{a:"middle",s:11.5,w:800,f:ok?C.gr:C.re});
    s+=R(x,70,56,28,{f:C.bl+"40",st:C.bl,r:6})+T(x+28,64,"water",{a:"middle",s:10,f:C.bl});
    s+=ok?P(`M${x+60},58 L${x+60},110`,{st:C.ye,sw:4}):P(`M${x+58},58 Q${x+78},84 ${x+58},110`,{st:C.ye,sw:4});
    s+=R(x+64,50,70,68,{f:C.cy+(ok?"30":"12"),st:C.cy,r:14})+T(x+99,44,"middle ear",{a:"middle",s:10,w:700,f:C.cy});
    if(!ok){[76,84,92].forEach(y=>s+=L(x+36,y,x+52,y,{st:C.tx,sw:2,ar:"w"}));s+=T(x+99,90,"air",{a:"middle",s:10,f:C.mu})+T(x+99,104,"compressed",{a:"middle",s:10,f:C.mu});
      s+=T(x+80,186,"pressure → pain → stop!",{a:"middle",s:10.5,w:700,f:C.re});}
    else{s+=T(x+99,90,"volume",{a:"middle",s:10,f:C.mu})+T(x+99,104,"restored",{a:"middle",s:10,f:C.mu})+T(x+80,186,"air in · eardrum neutral",{a:"middle",s:10.5,w:700,f:C.gr});}
    s+=P(`M${x+110},118 C${x+116},140 ${x+130},150 ${x+150},160`,{st:ok?C.gr:C.mu,sw:5});
    if(ok)s+=L(x+146,162,x+118,128,{st:C.gr,sw:2.5,ar:"g"});
    s+=T(x+156,174,ok?"open":"closed",{a:"end",s:9.5,f:C.mu});});
  return s;});

def("sinuses","The sinuses","Rigid, air-filled cavities. They drain toward the nose and equalize with your ears.",214,()=>{
  let s=`<ellipse cx="170" cy="112" rx="96" ry="104" fill="none" stroke="${C.mu}" stroke-width="1.5"/>`;
  s+=`<ellipse cx="138" cy="102" rx="20" ry="11" fill="none" stroke="${C.ln}"/><ellipse cx="202" cy="102" rx="20" ry="11" fill="none" stroke="${C.ln}"/>`+P("M170,108 L162,150 L178,150",{st:C.ln});
  s+=`<path d="M150,58 Q170,40 190,58 Q180,76 170,72 Q160,76 150,58Z" fill="${C.ye}55" stroke="${C.ye}"/>`;
  s+=R(162,86,16,30,{f:C.gr+"55",st:C.gr,r:5});
  s+=`<path d="M118,122 Q128,116 150,124 Q156,150 140,160 Q118,158 116,140Z" fill="${C.cy}44" stroke="${C.cy}"/><path d="M222,122 Q212,116 190,124 Q184,150 200,160 Q222,158 224,140Z" fill="${C.cy}44" stroke="${C.cy}"/>`;
  s+=Ci(170,98,7,{f:C.pu+"44",st:C.pu,da:"2 2"});
  s+=L(152,140,164,148,{st:C.cy,ar:"c"})+L(188,140,176,148,{st:C.cy,ar:"c"});
  s+=TL(8,46,["frontal"],{s:11,w:700,f:C.ye})+L(46,44,148,58,{st:C.ye,sw:1,da:"2 2"});
  s+=TL(8,90,["ethmoid"],{s:11,w:700,f:C.gr})+L(56,88,160,98,{st:C.gr,sw:1,da:"2 2"});
  s+=TL(336,40,["sphenoid","(deep,","behind)"],{s:11,w:700,f:C.pu,a:"end"})+L(286,46,178,96,{st:C.pu,sw:1,da:"2 2"});
  s+=TL(8,180,["maxillary","(cheeks)"],{s:11,w:700,f:C.cy})+L(58,176,122,150,{st:C.cy,sw:1,da:"2 2"});
  s+=TL(262,170,["drain via","the ostia","to the nose"],{s:10.5,f:C.mu});
  return s;});

def("valfren","Valsalva vs Frenzel","Same goal, different engine: lungs and belly vs tongue with the throat locked.",248,()=>{
  let s="";[[6,"VALSALVA",C.re,0],[176,"FRENZEL",C.gr,1]].forEach(([x,lab,col,fr])=>{
    s+=T(x+79,14,lab,{a:"middle",s:12.5,w:800,f:col});
    s+=P(`M${x+30},40 Q${x+40},26 ${x+92},34 L${x+132},48`,{st:C.mu,sw:1.4})+T(x+112,30,"nose",{s:9.5,f:C.mu});
    s+=Ci(x+136,52,6,{st:C.ye,sw:2})+T(x+136,70,"tubes",{a:"middle",s:9.5,f:C.ye});
    s+=P(`M${x+40},74 Q${x+80},58 ${x+112},74`,{st:fr?C.gr:C.mu,sw:fr?6:4})+T(x+76,92,"tongue",{a:"middle",s:9.5,f:fr?C.gr:C.mu});
    s+=L(x+52,108,x+104,108,{st:fr?C.re:C.ln,sw:fr?4:1.5,da:fr?null:"3 3"})+T(x+132,112,fr?"closed":"open",{a:"middle",s:9.5,w:700,f:fr?C.re:C.mu})+T(x+132,100,"glottis",{a:"middle",s:9.5,f:C.mu});
    s+=L(x+78,108,x+78,170,{st:C.mu,sw:5})+`<ellipse cx="${x+56}" cy="${186}" rx="20" ry="28" fill="${C.cy}${fr?"12":"40"}" stroke="${C.cy}"/><ellipse cx="${x+100}" cy="${186}" rx="20" ry="28" fill="${C.cy}${fr?"12":"40"}" stroke="${C.cy}"/>`;
    s+=T(x+78,232,fr?"belly fully relaxed":"belly & chest push",{a:"middle",s:10.5,w:700,f:fr?C.gr:C.re});
    if(fr){s+=P(`M${x+76},70 C${x+80},50 ${x+110},44 ${x+128},50`,{st:C.gr,sw:2.5,ar:"g"});}
    else{s+=P(`M${x+78},196 L${x+78},120 C${x+80},60 ${x+108},46 ${x+128},50`,{st:C.re,sw:2.5,ar:"r"});}});
  s+=T(170,246,"Valsalva fails around 8–10 m head-down",{a:"middle",s:10,f:C.mu});
  return s;});

def("duckdive","The duck dive in 5 steps","Stretch, bend at the waist, arm pull, equalize, kick once fully vertical.",162,()=>{
  let s=L(4,58,336,58,{st:C.cy,sw:1.5,da:"5 4"})+T(334,52,"surface",{a:"end",s:9.5,f:C.cy});
  const fig=(x,parts)=>parts.map(d=>P(d.split(" ").map((v,i)=>i%2?v:(+v?(+v+x):v)).join(" "),{st:C.tx,sw:2.4})).join("");
  const frames=[["Stretch out",(x)=>P(`M${x+6},56 L${x+56},56`,{st:C.tx,sw:2.4})+Ci(x+60,55,4,{st:C.tx,sw:2})+P(`M${x+64},55 L${x+66},55`,{st:C.tx})],
    ["Bend at waist",(x)=>P(`M${x+8},56 L${x+34},56 L${x+34},84`,{st:C.tx,sw:2.4})+Ci(x+34,88,4,{st:C.tx,sw:2})],
    ["Arm pull",(x)=>P(`M${x+20},40 L${x+34},56 L${x+34},90`,{st:C.tx,sw:2.4})+Ci(x+34,94,4,{st:C.tx,sw:2})+P(`M${x+34},84 Q${x+14},86 ${x+20},70 M${x+34},84 Q${x+54},86 ${x+48},70`,{st:C.ye,sw:2})],
    ["Equalize",(x)=>P(`M${x+34},36 L${x+34},96`,{st:C.tx,sw:2.4})+Ci(x+34,100,4,{st:C.tx,sw:2})+P(`M${x+34},88 L${x+42},96 L${x+38},100`,{st:C.gr,sw:2})],
    ["Kick",(x)=>P(`M${x+34},62 L${x+34},118`,{st:C.tx,sw:2.4})+Ci(x+34,122,4,{st:C.tx,sw:2})+P(`M${x+30},62 L${x+28},72 M${x+38},62 L${x+40},70`,{st:C.bl,sw:3})+P(`M${x+34},60 L${x+34},50`,{st:C.mu,sw:1.2,da:"2 2"})]];
  const sh=["Stretch","Bend","Arm pull","Equalize","Kick"];frames.forEach(([lab,fn],k)=>{const x=4+k*67;s+=fn(x)+T(x+34,140,String(k+1),{a:"middle",s:13,w:800,f:C.cy})+T(x+34,154,sh[k],{a:"middle",s:10,w:700,f:k===3?C.gr:C.tx});});
  return s;});

def("tumble","The forward tumble turn","Grab with the thumb up, tuck and roll forward, then one firm pull and fin up.",180,()=>{
  let s="";for(let k=0;k<4;k++){const x=10+k*82;s+=L(x+40,8,x+40,140,{st:C.ye,sw:1.5});}
  const lab=["Grab, thumb up","Tuck forward","Head up, below hand","One pull, fin up"];
  s+=P("M44,40 L44,96",{st:C.tx,sw:2.4})+Ci(44,100,4,{st:C.tx,sw:2})+P("M44,92 L50,104",{st:C.gr,sw:2})+T(58,108,"👍",{s:10,raw:1});
  s+=P("M126,96 Q150,96 150,76 Q150,56 132,62",{st:C.tx,sw:2.4})+Ci(128,100,4,{st:C.tx,sw:2})+P("M142,104 A26,26 0 1,0 116,82",{st:C.mu,sw:1.4,da:"3 3",ar:"w"});
  s+=P("M212,64 L212,118",{st:C.tx,sw:2.4})+Ci(212,58,4,{st:C.tx,sw:2})+P("M212,66 L218,58 L220,46",{st:C.gr,sw:2});
  s+=P("M294,60 L294,114",{st:C.tx,sw:2.4})+Ci(294,54,4,{st:C.tx,sw:2})+L(300,96,300,30,{st:C.gr,sw:2.5,ar:"g"})+P("M290,114 L288,124 M298,114 L300,124",{st:C.bl,sw:3});
  [["Grab,","thumb up"],["Tuck and","roll forward"],["Head up,","below hand"],["One pull,","fin up"]].forEach((t,k)=>s+=T(50+k*82,160,(k+1)+". "+t[0],{a:"middle",s:10,w:700})+T(50+k*82,173,t[1],{a:"middle",s:10,f:C.mu}));
  return s;});

def("safety","When the safety diver meets you","The last 10 m are the most critical. Meet the diver there, in front of them and about 1 m below.",236,()=>{
  const X=t=>34+t*2.9, Y=d=>22+d*6;let s=R(30,Y(0),300,Y(10)-Y(0),{f:C.re+"18",r:0})+T(X(10)+4,Y(5)+4,"critical zone",{s:10.5,w:700,f:C.re});
  [0,10,20,30].forEach(d=>s+=L(30,Y(d),330,Y(d),{st:C.ln,sw:1,da:"2 4"})+T(26,Y(d)+4,d+" m",{a:"end",s:10,f:C.mu}));
  s+=P(`M${X(0)},${Y(0)} L${X(42)},${Y(30)} L${X(84)},${Y(0)}`,{st:C.cy,sw:3})+T(X(20),Y(14),"diver",{s:11,w:700,f:C.cy,a:"end"});
  s+=P(`M${X(60)},${Y(0)} L${X(69)},${Y(11)} L${X(84)},${Y(0)}`,{st:C.ye,sw:3,da:"6 4"})+T(X(66)+8,Y(3),"safety diver",{s:11,w:700,f:C.ye});
  s+=Ci(X(69),Y(11),6,{st:C.ye,sw:2})+T(X(69),Y(11)+22,"meets at ≥10 m",{a:"middle",s:10,w:700,f:C.ye});
  s+=TL(34,214,["Deeper than 30 m: meet for about the last third of the ascent.","Shallow dives: leave when you feel the diver turn."],{s:10.5,f:C.mu});
  return s;});

def("safebtt","Blackout rescue: SAFE, then BTT","Take your time. Blowing on the face is the most effective step, so remove all facial equipment first.",188,()=>{
  let s=T(8,18,"SAFE",{s:14,w:800,f:C.cy});const a=[["S","Surface","the diver"],["A","Airways","out of water"],["FE","Facial equip.","off: mask, clip"]];
  a.forEach(([k,t1,t2],i)=>{const x=8+i*112;s+=R(x,26,106,58,{f:C.cy+"1c",st:C.cy,r:14})+T(x+10,52,k,{s:k.length>1?16:20,w:800,f:C.cy})+T(x+36,48,t1,{s:10.5,w:700})+T(x+36,64,t2,{s:9.5,f:C.mu});if(i<2)s+=L(x+104,55,x+112,55,{st:C.mu,ar:"w"});});
  s+=T(8,112,"then BTT",{s:14,w:800,f:C.ye});const b=[["B","Blow","around nose"],["T","Tap","the cheeks"],["T","Talk","say their name"]];
  b.forEach(([k,t1,t2],i)=>{const x=8+i*112;s+=R(x,120,104,58,{f:C.ye+(i?"14":"30"),st:C.ye,r:14,sw:i?1.2:2.4})+T(x+12,146,k,{s:20,w:800,f:C.ye})+T(x+34,142,t1,{s:11,w:700})+T(x+34,158,t2,{s:10,f:C.mu});if(i<2)s+=L(x+104,149,x+112,149,{st:C.mu,ar:"w"});});
  s+=T(60,176,"most effective",{a:"middle",s:9.5,w:700,f:C.ye});
  return s;});

def("line","The dive line setup","Every part has a safety job: the stopper keeps your lanyard from snagging on the weight.",292,()=>{
  let s=R(0,26,340,266,{f:C.bl+"14",r:0})+L(0,26,340,26,{st:C.cy,sw:1.5,da:"5 4"});
  s+=`<ellipse cx="120" cy="24" rx="40" ry="12" fill="${C.re}55" stroke="${C.re}"/>`+L(150,14,150,-2,{st:C.tx})+`<path d="M150,-2 L172,4 L150,10Z" fill="${C.re}"/>`+R(150,0,0,0);
  s+=TL(178,10,["buoy + flag"],{s:11,w:700});
  s+=R(108,38,24,16,{f:C.ye+"55",st:C.ye,r:4})+T(140,50,"pulley with brake",{s:10.5,w:700,f:C.ye});
  s+=L(120,54,120,236,{st:C.tx,sw:2});
  s+=P("M80,110 L80,160",{st:C.tx,sw:2.4})+Ci(80,164,4,{st:C.tx,sw:2})+P("M80,120 Q100,112 118,104",{st:C.or,sw:2})+Ci(120,104,4,{st:C.or,sw:2})+TL(6,110,["lanyard","clipped to","the line"],{s:10.5,w:700,f:C.or});
  s+=R(112,196,16,8,{f:C.pu,r:2})+L(132,200,196,200,{st:C.pu,sw:1,da:"2 2"})+TL(200,198,["lanyard stopper","1.5–2 m above weight"],{s:10.5,w:700,f:C.pu});
  s+=`<ellipse cx="120" cy="226" rx="26" ry="5" fill="${C.gr}55" stroke="${C.gr}"/>`+L(148,226,196,232,{st:C.gr,sw:1,da:"2 2"})+T(200,236,"bottom plate (target)",{s:10.5,w:700,f:C.gr});
  s+=R(106,240,28,26,{f:C.mu,r:6})+L(136,254,196,262,{st:C.mu,sw:1,da:"2 2"})+TL(200,262,["bottom weight 7–10 kg","keeps the line vertical"],{s:10.5,w:700,f:C.tx});
  return s;});

def("disciplines","The freediving disciplines","Pool disciplines on the left, depth disciplines on the right.",280,()=>{
  const tile=(x,y,t,sub,col,draw)=>R(x,y,160,82,{f:col+"16",st:col,r:14})+T(x+10,y+20,t,{s:12.5,w:800,f:col})+T(x+10,y+35,sub,{s:9.5,f:C.mu})+draw(x,y);
  let s=T(84,14,"POOL",{a:"middle",s:10.5,w:800,f:C.mu})+T(256,14,"DEPTH",{a:"middle",s:10.5,w:800,f:C.mu});
  s+=tile(4,22,"STA","static, face down",C.cy,(x,y)=>P(`M${x+40},${y+62} L${x+110},${y+62}`,{st:C.tx,sw:2.4})+Ci(x+114,y+62,4,{st:C.tx,sw:2})+T(x+76,y+76,"time",{a:"middle",s:9.5,f:C.mu}));
  s+=tile(4,110,"DYNB · DYN · DNF","horizontal distance",C.bl,(x,y)=>L(x+20,y+60,x+140,y+60,{st:C.bl,sw:2.5,ar:"b"})+T(x+80,y+76,"bi-fins · monofin · no fins",{a:"middle",s:9.5,f:C.mu}));
  s+=tile(176,22,"FIM","pull down & up the line",C.gr,(x,y)=>L(x+120,y+8,x+120,y+78,{st:C.ye})+L(x+108,y+44,x+108,y+70,{st:C.gr,sw:2.5,ar:"g"})+L(x+132,y+70,x+132,y+44,{st:C.gr,sw:2.5,ar:"g"}));
  s+=tile(176,110,"CWTB · CWT · CNF","swim down & up, no pulling",C.cy,(x,y)=>L(x+108,y+44,x+108,y+72,{st:C.cy,sw:2.5,ar:"c"})+L(x+132,y+72,x+132,y+44,{st:C.cy,sw:2.5,ar:"c"})+T(x+10,y+60,"bi · mono · none",{s:9.5,f:C.mu}));
  s+=tile(176,198,"VWT · NLT","sled down",C.pu,(x,y)=>L(x+108,y+44,x+108,y+72,{st:C.pu,sw:2.5,ar:"p"})+L(x+132,y+72,x+132,y+44,{st:C.ye,sw:2.5,ar:"y"})+TL(x+10,y+54,["up: swim/pull (VWT)","or lift bag (NLT)"],{s:9.5,f:C.mu}));
  s+=R(4,198,160,82,{f:C.bg,r:14})+TL(14,222,["Competition:","STA · DYN family","CWT family · FIM","No Limits: no longer","in competition"],{s:10,f:C.mu});
  return s;});

/* ---------- AIDA3 ---------- */
def("blood","What blood is made of","About 8% of body weight. Hemoglobin in red cells carries most of the oxygen.",204,()=>{
  let s=`<path d="M116,14 L116,170 Q116,194 140,194 Q164,194 164,170 L164,14" fill="none" stroke="${C.mu}" stroke-width="2"/>`;
  s+=R(118,16,44,82,{f:C.ye+"55",r:0})+R(118,98,44,6,{f:"#fff",r:0})+`<path d="M118,104 L162,104 L162,170 Q162,192 140,192 Q118,192 118,170Z" fill="${C.re}aa"/>`;
  s+=L(170,56,196,56,{st:C.ye})+TL(200,46,["Plasma","the liquid: carries CO₂,","nutrients, hormones, heat"],{s:10.5,f:C.tx}).replace(">Plasma<",' font-weight="800" fill="'+C.ye+'">Plasma<');
  s+=L(170,101,196,101,{st:"#fff"})+TL(200,98,["White cells + platelets","protection"],{s:10.5});
  s+=L(170,150,196,150,{st:C.re})+TL(200,140,["Red cells","hemoglobin carries O₂","(iron-rich, makes blood red)"],{s:10.5});
  s+=TL(8,40,["Functions:","• transport","• protection","• regulation","  (pH, water)"],{s:11,f:C.mu});
  return s;});

def("lungvol","Lung volumes","VC = IRV + TV + ERV · FRC = ERV + RV · TLC = VC + RV",250,()=>{
  const Y=l=>200-l*30, x0=12, x1=168;let s="";
  const band=(a,b,col,lab,sub)=>R(x0,Y(b),x1-x0,Y(a)-Y(b),{f:col+"26",r:0})+L(x0,Y(b),x1,Y(b),{st:col,sw:.8})+T(x1+6,(Y(a)+Y(b))/2+1,lab,{s:11,w:800,f:col})+T(x1+6,(Y(a)+Y(b))/2+13,sub,{s:9,f:C.mu});
  s+=band(0,1.5,C.pu,"RV","≈25% TLC")+band(1.5,2.8,C.or,"ERV","")+band(2.8,3.3,C.gr,"","")+band(3.3,6.2,C.cy,"IRV","");
  s+=T(x1+6,Y(3.05)+4,"TV ≈0.5 L",{s:10,w:800,f:C.gr});
  s+=P(`M${x0},${Y(3.05)} q7,-8 14,0 q7,8 14,0 q7,-8 14,0 L${x0+52},${Y(3.05)} L${x0+66},${Y(6.2)} L${x0+82},${Y(1.5)} L${x0+96},${Y(3.05)} q7,-8 14,0 q7,8 14,0 q7,-8 14,0 q7,8 14,0`,{st:C.tx,sw:2});
  s+=T(x0+66,Y(6.2)-4,"max in",{a:"middle",s:9.5,f:C.mu})+T(x0+82,Y(1.5)+12,"max out",{a:"middle",s:9.5,f:C.mu});
  const br=(x,a,b,col,lab,sub)=>P(`M${x},${Y(b)+1} l5,0 l0,${Y(a)-Y(b)-2} l-5,0`,{st:col,sw:1.6})+T(x+9,(Y(a)+Y(b))/2,lab,{s:11,w:800,f:col})+T(x+9,(Y(a)+Y(b))/2+12,sub,{s:9,f:C.mu});
  s+=br(234,1.5,6.2,C.cy,"VC","3–5 L")+br(276,0,2.8,C.or,"FRC","≈50%")+br(306,0,6.2,C.tx,"TLC","5–7 L");
  s+=T(170,224,"VC = IRV + TV + ERV   ·   TLC = VC + RV",{a:"middle",s:10.5,w:700})+T(170,240,"FRC = ERV + RV (after a relaxed exhale)",{a:"middle",s:10,f:C.mu});
  return s;});

def("mdrmap","The mammalian dive response","Several triggers, several adaptations: a response, not a single reflex.",270,()=>{
  let s=T(66,14,"TRIGGERS",{a:"middle",s:10.5,w:800,f:C.ye})+T(272,14,"ADAPTATIONS",{a:"middle",s:10.5,w:800,f:C.cy});
  const tr=["Apnea (CO₂ ↑)","Immersion","Pressure (< RV)","Cold"], ad=["Vasoconstriction (limbs)","Bradycardia","Spleen effect","Blood shift","Hypometabolism"];
  tr.forEach((t,k)=>{const y=24+k*40;s+=R(4,y,124,30,{f:C.ye+"1c",st:C.ye,r:15})+T(66,y+19,t,{a:"middle",s:11,w:700})+L(128,y+15,146,108,{st:C.ye+"88",sw:1.2});});
  s+=Ci(170,108,26,{f:C.bl+"40",st:C.bl,sw:2})+T(170,113,"MDR",{a:"middle",s:13,w:800});
  ad.forEach((t,k)=>{const y=24+k*34;s+=R(206,y,130,26,{f:C.cy+"1a",st:C.cy,r:13})+T(271,y+17,t,{a:"middle",s:9.8,w:700})+L(196,108,206,y+13,{st:C.cy+"88",sw:1.2});});
  s+=L(170,134,170,206,{st:C.gr,sw:2.5,ar:"g"});
  [["Save O₂",8],["Use O₂ better",120],["Protect lungs",232]].forEach(([t,x])=>s+=R(x,214,100,30,{f:C.gr+"26",st:C.gr,r:15})+T(x+50,233,t,{a:"middle",s:11.5,w:800,f:C.gr}));
  s+=T(170,264,"Stronger with training and warm-ups",{a:"middle",s:10.5,f:C.mu});
  return s;});

def("orange","The blood shift: the orange","Air (flesh) shrinks, blood vessels (peel) fill up: the whole shrinks much less than the air alone.",196,()=>{
  let s="";const draw=(cx,ro,ri,lab,sub)=>Ci(cx,90,ro,{f:C.or+"77",st:C.or,sw:2})+Ci(cx,90,ri,{f:C.cy+"55",st:C.cy,sw:1.5})+T(cx,180,lab,{a:"middle",s:12,w:800})+T(cx,194,sub,{a:"middle",s:10,f:C.mu});
  s+=draw(84,62,54,"Surface","thin peel, lots of air")+draw(256,48,26,"Deep (below RV)","thick peel, little air");
  s+=Ci(256,90,36,{st:C.tx,sw:1.2,da:"3 3"})+T(256,32,"air alone would shrink to here",{a:"middle",s:9.5,f:C.mu}).replace('y="32"','y="34"');
  s+=L(150,90,196,90,{st:C.mu,sw:2,ar:"w"});
  s+=T(84,94,"air",{a:"middle",s:11,w:700})+T(84,24,"peel = blood vessels",{a:"middle",s:10,w:700,f:C.or});
  return s;});

def("freefall","Effort on a 30 m CWTB dive","Neutral buoyancy at 10 m. Only about 20 m of hard kicking.",256,()=>{
  const Y=d=>18+d*6.6;let s=L(36,Y(0),36,Y(30),{st:C.ln});
  [0,5,10,20,30].forEach(d=>s+=T(30,Y(d)+4,d+" m",{a:"end",s:10,f:C.mu})+L(36,Y(d),330,Y(d),{st:C.ln,sw:.6,da:"2 4"}));
  s+=L(40,Y(10),330,Y(10),{st:C.ye,sw:1.5,da:"6 3"})+T(330,Y(10)-4,"neutral buoyancy",{a:"end",s:10,w:700,f:C.ye});
  const seg=(x,a,b,col,lab)=>R(x,Y(a),26,Y(b)-Y(a),{f:col+"aa",r:5})+T(x+32,(Y(a)+Y(b))/2+4,lab,{s:10.5,w:700,f:col});
  s+=T(62,Y(0)-4,"DOWN ↓",{a:"middle",s:10,w:800,f:C.mu})+seg(50,0,10,C.re,"strong kicks")+seg(50,10,20,C.or,"easing off")+seg(50,20,30,C.gr,"freefall");
  s+=T(208,Y(0)-4,"UP ↑",{a:"middle",s:10,w:800,f:C.mu})+seg(196,20,30,C.re,"strong kicks")+seg(196,5,20,C.or,"easing off")+seg(196,0,5,C.gr,"float up");
  s+=T(170,Y(30)+20,"≈20 m hard · ≈25 m easing · ≈15 m effortless",{a:"middle",s:11,w:700});
  return s;});

def("wetsuit","Wetsuit thickness changes the whole dive","Same neutral depth, but a thick suit is more buoyant up top and heavier deep down.",214,()=>{
  let s=L(170,20,170,196,{st:C.ln})+T(170,14,"neutral",{a:"middle",s:10,f:C.mu})+T(40,14,"← more positive",{s:10,f:C.gr})+T(300,14,"more negative →",{a:"end",s:10,f:C.re});
  s+=L(20,20,20,196,{st:C.ln,ar:"w"})+T(14,110,"depth",{s:10,f:C.mu,a:"middle"}).replace('y="110"','y="110" transform="rotate(-90 14 110)"');
  s+=L(20,90,330,90,{st:C.ye,sw:1,da:"4 3"})+T(330,86,"same NB depth",{a:"end",s:10,f:C.ye});
  s+=P("M100,22 C130,40 150,70 170,90 C190,110 212,140 236,192",{st:C.cy,sw:2.5})+P("M64,22 C110,42 146,70 170,90 C198,114 240,150 292,192",{st:C.or,sw:2.5});
  s+=R(30,136,8,3,{f:C.cy,r:1})+T(42,140,"thin suit: smaller swing",{s:10.5,f:C.cy,w:700})+R(30,156,8,3,{f:C.or,r:1})+TL(42,160,["thick suit: harder start,","faster freefall"],{s:10.5,f:C.or,w:700});
  return s;});

def("steer","Steering your freefall","Two ways to drift off the line, two different fixes.",214,()=>{
  let s=T(84,14,"FORWARD / BACK",{a:"middle",s:11,w:800,f:C.cy})+T(256,14,"SIDE TO SIDE",{a:"middle",s:11,w:800,f:C.or});
  s+=L(84,24,84,150,{st:C.ye,sw:1.5})+P("M70,40 L56,120",{st:C.tx,sw:2.4})+Ci(55,126,5,{st:C.tx,sw:2})+P("M98,40 L112,120",{st:C.tx,sw:2.4,da:"3 3"})+Ci(113,126,5,{st:C.tx,sw:2,da:"2 2"});
  s+=TL(8,170,["Weight front/back or leg tension.","Fix: small head moves,","eyes on the rope, neck weight."],{s:10.5,f:C.mu});
  s+=L(256,24,256,150,{st:C.ye,sw:1.5})+P("M226,40 L212,120",{st:C.tx,sw:2.4})+Ci(211,126,5,{st:C.tx,sw:2})+R(214,70,22,8,{f:C.pu,r:3})+T(206,78,"uneven belt",{s:9.5,f:C.pu,a:"end"});
  s+=TL(176,170,["Uneven weight or tension.","Fix the cause early.","FIM/CNF: foot as a rudder."],{s:10.5,f:C.mu});
  return s;});

def("eardrum","Eardrum injuries","A perforation is a pinhole, a rupture is a large tear. Stay dry, see a doctor.",142,()=>{
  let s="";[["Normal",0,C.gr],["Perforated",1,C.or],["Ruptured",2,C.re]].forEach(([t,k,col],i)=>{const cx=58+i*112;
    s+=Ci(cx,62,44,{f:C.ye+"22",st:C.ye,sw:2})+P(`M${cx-6},40 L${cx+2},70`,{st:C.ye+"99",sw:2});
    if(k===1)s+=Ci(cx+14,74,5,{f:"#0b2540",st:col,sw:1.5});
    if(k===2)s+=P(`M${cx-10},46 Q${cx+20},52 ${cx+26},84 Q${cx+4},92 ${cx-14},74 Z`,{f:"#0b2540",st:col,sw:1.5});
    s+=T(cx,126,t,{a:"middle",s:12,w:800,f:col});});
  return s;});

def("swb","Shallow water blackout: why the last 10 m","Illustrative model of a 30 m dive. The O₂ left in the lungs drops steadily, but the pressure halves in the last 10 m.",262,()=>{
  const st=[["0",.21],["10",.40],["20",.57],["30",.68],["20",.39],["10",.18],["0",.09]], X=k=>38+k*42, Y=v=>178-v*220;
  let s=L(32,20,32,180,{st:C.ln})+L(32,180,330,180,{st:C.ln})+T(10,24,"ppO₂",{s:10,f:C.mu})+T(10,36,"(bar)",{s:9,f:C.mu});
  [0,.2,.4,.6].forEach(v=>s+=T(28,Y(v)+4,v.toFixed(1),{a:"end",s:9.5,f:C.mu}));
  s+=L(32,Y(.1),330,Y(.1),{st:C.re,sw:1.5,da:"5 3"})+L(196,16,214,16,{st:C.re,sw:1.5,da:"5 3"})+T(218,20,"blackout ≈ 0.1 bar",{s:10,w:700,f:C.re});
  st.forEach(([lab,v],k)=>{const col=k<4?C.gr:v<.1?C.re:v<.25?C.ye:C.cy;s+=R(X(k),Y(v),30,Y(0)-Y(v),{f:col+"aa",r:4})+T(X(k)+15,Y(v)-4,v.toFixed(2),{a:"middle",s:10,w:700,f:col})+T(X(k)+15,194,lab+" m",{a:"middle",s:10,f:C.mu});});
  s+=T(X(1.5),212,"descent: pressure ↑",{a:"middle",s:10.5,f:C.gr,w:700})+T(X(5),212,"ascent: pressure ↓",{a:"middle",s:10.5,f:C.ye,w:700});
  s+=TL(8,234,["10 m → surface: pressure −50%, so ppO₂ halves.","With 0.18 bar at 10 m, you cross 0.1 bar around 4 m."],{s:10.5,f:C.tx});
  return s;});

def("surfint","Surface interval rules of thumb","Rest at the surface before the next dive. Also depends on number of dives, fitness and health.",128,()=>{
  let s="";[["Up to 30 m","3 × dive time","1:10 dive → 3:30",C.gr],["30–55 m","6 × dive time","AIDA4 level",C.ye],["Over 55 m","1 dive / 24 h","deep dives",C.re]].forEach(([a,b,c,col],i)=>{const x=4+i*112;
    s+=R(x,6,108,112,{f:col+"18",st:col,r:16})+T(x+54,30,a,{a:"middle",s:11,w:700,f:C.mu})+T(x+54,60,b.split(" ")[0]+" "+b.split(" ")[1],{a:"middle",s:17,w:800,f:col})+T(x+54,80,b.split(" ").slice(2).join(" "),{a:"middle",s:11,w:700})+TL(x+54,100,[c],{a:"middle",s:9.5,f:C.mu});});
  return s;});

const table=(id,title,cap,head,rows,o={})=>def(id,title,cap,34+rows.length*24+(o.foot?22:0),()=>{
  const cw=o.cw||head.map(()=>(W-8)/head.length);let s="",x=4;
  head.forEach((h,i)=>{s+=R(x,4,cw[i]-3,26,{f:C.bl+"55",r:6})+T(x+(cw[i]-3)/2,21,h,{a:"middle",s:10.5,w:800});x+=cw[i];});
  rows.forEach((r,j)=>{let x=4;const hi=o.hi&&o.hi(r,j);r.forEach((v,i)=>{s+=R(x,34+j*24,cw[i]-3,21,{f:hi?C.ye+"30":C.bg,r:5})+T(x+(cw[i]-3)/2,49+j*24,v,{a:"middle",s:o.fs||10.5,w:i===0?700:500,f:hi?C.ye:C.tx});x+=cw[i];});});
  if(o.foot)s+=T(W/2,34+rows.length*24+14,o.foot,{a:"middle",s:10,f:C.mu});
  return s;});
table("wu_sta","Warm-up table: static (STA)","Use the first contraction as your marker, not the clock.",["Relaxation","Breath hold"],[["3 min","to 1st contraction"],["3 min","to 1st contraction"],["3 min","to 1st contraction"],["6 min","MAXIMUM"]],{hi:r=>r[1]==="MAXIMUM"});
table("wu_more","Warm-ups for DYNB and depth","Most DYNB relaxation is done dry. For depth, save your legs with FIM pull-downs.",["Relax","DYNB (competition)","CWT (FIM pull-downs)"],[["3 min","dry STA → 1st contr.","FIM to 10 m or NB, up"],["3 min","dry STA → 1st contr. +20 s","FIM, hang → 1st contr."],["3 min","DYNB 25 m","FIM, hang → 1st contr. +20 s"],["5 min","MAXIMUM","MAXIMUM"]],{cw:[44,144,144],fs:9.6,hi:r=>r[1]==="MAXIMUM"});
table("co2_sta","CO₂ table: static, time-based","Hold fixed at about 50% of your max STA. Rest shrinks by 15 s each round. Alone = dry only.",["Round","Rest (breathing)","Hold"],[["1","2:00","2:00"],["2","1:45","2:00"],["3","1:30","2:00"],["4","1:15","2:00"],["5","1:00","2:00"],["6","0:45","2:00"],["7","0:30","2:00"],["8","0:15","2:00"]],{cw:[70,150,112]});
table("co2_dyn","CO₂ table: dynamic","Shorter efforts, more repetitions: 20 laps of 25 m in total.",["Rest","Distance","Reps"],[["1:15","25 m","× 4"],["1:00","25 m","× 4"],["0:45","25 m","× 4"],["0:30","25 m","× 4"],["0:15","25 m","× 4"]],{foot:"Count-based version: rest 8 → 1 breaths, holds of 2:00"});

def("contractions","What triggers contractions","Not CO₂ alone: the brainstem combines chemical and mechanical signals.",222,()=>{
  let s=T(84,14,"CHEMICAL",{a:"middle",s:10.5,w:800,f:C.ye})+T(256,14,"MECHANICAL",{a:"middle",s:10.5,w:800,f:C.cy});
  [["CO₂ ↑ (acidity)","usually the first trigger",C.ye,4,22],["O₂ ↓","contributes",C.ye,4,66],["Lung volume","stretch receptors",C.cy,176,22],["Muscle activity","respiratory muscles",C.cy,176,66]].forEach(([a,b,col,x,y])=>s+=R(x,y,160,36,{f:col+"1c",st:col,r:12})+T(x+10,y+16,a,{s:11.5,w:800})+T(x+10,y+30,b,{s:9.5,f:C.mu}));
  s+=L(84,104,150,124,{st:C.ye,ar:"y"})+L(256,104,190,124,{st:C.cy,ar:"c"});
  s+=R(100,126,140,36,{f:C.pu+"30",st:C.pu,r:18})+T(170,142,"Brainstem",{a:"middle",s:12,w:800})+T(170,155,"respiratory centres",{a:"middle",s:9.5,f:C.mu});
  s+=L(170,162,170,180,{st:C.mu,ar:"w"})+R(80,182,180,34,{f:C.re+"26",st:C.re,r:17})+T(170,197,"CONTRACTIONS",{a:"middle",s:12,w:800,f:C.re})+T(170,210,"automatic attempt to breathe",{a:"middle",s:9.5,f:C.mu});
  return s;});

def("foodweb","Removing big predators breaks the reef","A chain reaction that ends with algae smothering the coral.",168,()=>{
  const st=[["Big predators","removed","↓",C.re],["Small predators","boom","↑",C.or],["Herbivores","eaten","↓",C.re],["Algae","overgrow","↑",C.gr],["Coral","decays","↓",C.re]];let s="";
  st.forEach(([a,b,ar,col],k)=>{const x=4+k*67;s+=R(x,30,60,84,{f:col+"1c",st:col,r:14})+T(x+30,64,ar,{a:"middle",s:24,w:800,f:col})+TL(x+30,86,a.split(" "),{a:"middle",s:9.8,w:800})+T(x+30,128,b,{a:"middle",s:10,f:C.mu});if(k<4)s+=L(x+60,72,x+67,72,{st:C.mu,ar:"w"});});
  s+=T(170,18,"tuna, sharks, groupers, giant trevally…",{a:"middle",s:10,f:C.mu})+T(170,156,"Spearfish selectively: take only what you need",{a:"middle",s:10.5,w:700,f:C.cy});
  return s;});

def("toxins","Toxins climb the food chain","Each step concentrates more. Humans eat about 50,000 microplastic particles a year.",150,()=>{
  const st=[["Microplastics","& toxins",C.pu],["Plankton","",C.gr],["Small fish","",C.cy],["Large fish","",C.bl],["Humans","",C.ye]];let s="";
  st.forEach(([a,b,col],k)=>{const x=4+k*67, h=20+k*14;s+=R(x+10,108-h,40,h,{f:col+"66",r:6})+TL(x+30,124,[a,b].filter(Boolean),{a:"middle",s:9.8,w:700});if(k<4)s+=L(x+52,60,x+70,60,{st:C.mu,ar:"w"});});
  s+=T(170,16,"concentration of toxins ↑",{a:"middle",s:10.5,w:700,f:C.ye});
  return s;});

window.FIGS=F;
window.FIGMAP={
 aida2:{intro:{1:["ladder"]},physio:{0:["airway","alveolus","circulation"],1:["diaphragm"],3:["hypervent"]},breath:{0:["cycle"],2:["fullbreath"]},
   equal:{0:["boyle"],1:["ear","middleear","sinuses"],2:["valfren"]},tech:{0:["duckdive"],2:["tumble"]},buddy:{2:["safety"]},rescue:{0:["safebtt"]},gear:{3:["line"]},disc:{0:["disciplines"]}},
 aida3:{intro:{4:["ladder"]},physio:{0:["blood"],2:["alveolus"],3:["circulation"],4:["hypervent"]},mdr:{0:["mdrmap"],3:["orange"]},lungs:{0:["lungvol"],2:["boyle"]},
   buoy:{3:["steer"],4:["freefall","wetsuit"]},equal:{0:["ear"],1:["sinuses"],2:["valfren"]},baro:{1:["eardrum"]},hypoxia:{2:["swb"],3:["safety"],4:["surfint"]},
   train:{1:["wu_sta"],2:["wu_more"],4:["co2_sta","co2_dyn"],6:["contractions"]},green:{1:["toxins"],4:["foodweb"]}}
};
})();
