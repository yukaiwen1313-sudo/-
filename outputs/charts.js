/* 可交互 SVG 图表引擎 —— 悬停高亮、滚动生长动画、数字计数 */
const NS="http://www.w3.org/2000/svg";
const el=(t,a={})=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e;};
const PAL={rose:"#e79cb3",roseDeep:"#c76b8c",blue:"#6ea6d6",blueDeep:"#4d84b8",gold:"#f2c14e",ink:"#3c4763",mist:"#efe9df"};

let TIP;
function tip(){ if(!TIP){TIP=document.createElement("div");TIP.className="tip";document.body.appendChild(TIP);} return TIP; }
function showTip(html,x,y){const t=tip();t.innerHTML=html;t.style.opacity=1;
  const w=t.offsetWidth,h=t.offsetHeight;let nx=x+14,ny=y-h-10;
  if(nx+w>innerWidth-8)nx=x-w-14; if(ny<8)ny=y+18; t.style.left=nx+"px";t.style.top=ny+"px";}
function hideTip(){if(TIP)TIP.style.opacity=0;}

const easeOut=t=>1-Math.pow(1-t,3);
function animateVal(from,to,dur,cb,done){const t0=performance.now();
  function step(now){let p=Math.min(1,(now-t0)/dur);cb(from+(to-from)*easeOut(p));
    if(p<1)requestAnimationFrame(step);else if(done)done();}requestAnimationFrame(step);}

const CHARTS=[];
function registerChart(node,playFn){CHARTS.push({node,playFn,played:false});}

/* ===== 图1：横向条形图（致病因素 1~5分）===== */
function chartFig1(mount){
  const data=DATA.fig1, W=680,rowH=54,padL=150,padR=70,H=data.length*rowH+30;
  const max=5, x=v=>padL+(v/max)*(W-padL-padR);
  const svg=el("svg",{viewBox:`0 0 ${W} ${H}`,class:"chart-svg"});
  const grad=el("linearGradient",{id:"g1",x1:"0",x2:"1",y1:"0",y2:"0"});
  grad.append(el("stop",{offset:"0","stop-color":PAL.rose}),el("stop",{offset:"1","stop-color":PAL.roseDeep}));
  const defs=el("defs");defs.append(grad);svg.append(defs);
  for(let t=0;t<=5;t++){const gx=x(t);
    svg.append(el("line",{x1:gx,y1:20,x2:gx,y2:H-20,stroke:"#eee","stroke-width":1}));
    const tx=el("text",{x:gx,y:H-6,"text-anchor":"middle","font-size":11,fill:"#aaa"});tx.textContent=t;svg.append(tx);}
  const bars=[];
  data.forEach((d,i)=>{const y=24+i*rowH;
    const lbl=el("text",{x:padL-12,y:y+22,"text-anchor":"end","font-size":14,fill:PAL.ink,"font-weight":i===0?700:400});
    lbl.textContent=d.label;svg.append(lbl);
    svg.append(el("rect",{x:padL,y:y+6,width:W-padL-padR,height:28,rx:14,fill:"#f3f0ea"}));
    const bar=el("rect",{x:padL,y:y+6,width:0,height:28,rx:14,fill:i===0?"url(#g1)":PAL.blue,style:"cursor:pointer;transition:opacity .2s"});
    const val=el("text",{x:padL+6,y:y+25,"font-size":13,fill:"#fff","font-weight":700,opacity:0});
    val.textContent=d.value.toFixed(2);
    bar.addEventListener("mousemove",e=>{bars.forEach(b=>b.style.opacity=.35);bar.style.opacity=1;
      showTip(`${d.label}<br><b>${d.value.toFixed(2)}</b> / 5 分`,e.clientX,e.clientY);});
    bar.addEventListener("mouseleave",()=>{bars.forEach(b=>b.style.opacity=1);hideTip();});
    svg.append(bar,val);bars.push(bar);
    bar._to=x(d.value)-padL;bar._val=val;});
  mount.append(svg);
  registerChart(mount,()=>{data.forEach((d,i)=>{const bar=bars[i];
    setTimeout(()=>{animateVal(0,bar._to,900,w=>{w=Math.max(0,w);bar.setAttribute("width",w);
      bar._val.setAttribute("x",padL+w-6);bar._val.setAttribute("text-anchor","end");bar._val.setAttribute("opacity",w>40?1:0);});},i*120);});});
}

/* ===== 图2：雷达图（10维负面情绪频率 %）===== */
function chartFig2(mount){
  const data=DATA.fig2, N=data.length, S=520, C=S/2, R=158, max=40;
  const svg=el("svg",{viewBox:`-95 0 ${S+190} ${S}`,class:"chart-svg"});
  const ang=i=>-Math.PI/2+i*2*Math.PI/N;
  const pt=(i,r)=>[C+r*Math.cos(ang(i)),C+r*Math.sin(ang(i))];
  [10,20,30,40].forEach(t=>{const r=R*t/max;let d="";
    for(let i=0;i<N;i++){const p=pt(i,r);d+=(i?"L":"M")+p[0].toFixed(1)+","+p[1].toFixed(1);}
    svg.append(el("path",{d:d+"Z",fill:"none",stroke:"#ece7de","stroke-width":1}));
    const t2=el("text",{x:C+4,y:C-r+3,"font-size":10,fill:"#c3bcb0"});t2.textContent=t+"%";svg.append(t2);});
  data.forEach((d,i)=>{const p=pt(i,R);
    svg.append(el("line",{x1:C,y1:C,x2:p[0],y2:p[1],stroke:"#ece7de","stroke-width":1}));
    const l=pt(i,R+30);const anchor=Math.abs(l[0]-C)<8?"middle":(l[0]>C?"start":"end");
    const tx=el("text",{x:l[0],y:l[1]+4,"text-anchor":anchor,"font-size":12.5,fill:PAL.ink});
    tx.textContent=d.label;svg.append(tx);});
  const poly=el("path",{fill:"rgba(199,107,140,.22)",stroke:PAL.roseDeep,"stroke-width":2.5,"stroke-linejoin":"round"});
  svg.append(poly);
  const dots=data.map((d,i)=>{const c=el("circle",{cx:C,cy:C,r:5,fill:"#fff",stroke:PAL.roseDeep,"stroke-width":2.5,style:"cursor:pointer"});
    c.addEventListener("mousemove",e=>{c.setAttribute("r",8);showTip(`${d.label}<br><b>${d.value}%</b> 的青少年常出现`,e.clientX,e.clientY);});
    c.addEventListener("mouseleave",()=>{c.setAttribute("r",5);hideTip();});svg.append(c);return c;});
  mount.append(svg);
  registerChart(mount,()=>{animateVal(0,1,1100,prog=>{let d="";
    data.forEach((dd,i)=>{const r=R*(dd.value/max)*prog;const p=pt(i,r);
      d+=(i?"L":"M")+p[0].toFixed(1)+","+p[1].toFixed(1);dots[i].setAttribute("cx",p[0]);dots[i].setAttribute("cy",p[1]);});
    poly.setAttribute("d",d+"Z");});});
}

/* ===== 图3：100%横向堆叠占比条（情感支持对象 %）===== */
function chartFig3(mount){
  const data=[...DATA.fig3].sort((a,b)=>b.value-a.value);
  const W=680,barY=40,barH=88,padX=6;const total=data.reduce((s,d)=>s+d.value,0);
  const cols=[PAL.roseDeep,PAL.rose,PAL.blueDeep,PAL.blue,"#9db8a8","#cdb98e"];
  const H=barY+barH+150;
  const svg=el("svg",{viewBox:`-40 0 ${W+80} ${H}`,class:"chart-svg"});
  const segs=[];let acc=0;
  data.forEach((d,i)=>{const x0=padX+(acc/total)*(W-2*padX);const w=(d.value/total)*(W-2*padX);acc+=d.value;
    const seg=el("rect",{x:x0,y:barY,width:0,height:barH,fill:cols[i%cols.length],style:"cursor:pointer;transition:opacity .2s"});
    seg._x0=x0;seg._w=w;
    // 段内百分比（宽度足够时）
    const inLbl=el("text",{x:x0+w/2,y:barY+barH/2+6,"text-anchor":"middle","font-size":16,fill:"#fff","font-weight":900,opacity:0});
    inLbl.textContent=w>46?d.value+"%":"";
    // 引导标签（下方）
    const lx=Math.max(24,Math.min(W-24,x0+w/2));const ly=barY+barH+26+((i%2)*26);
    const leg=el("g",{opacity:0});
    leg.append(el("line",{x1:lx,y1:barY+barH,x2:lx,y2:ly-14,stroke:cols[i%cols.length],"stroke-width":1.5}));
    const cap=el("text",{x:lx,y:ly,"text-anchor":"middle","font-size":13,fill:PAL.ink,"font-weight":600});
    cap.textContent=d.label+(w>46?"":" "+d.value+"%");
    leg.append(cap);
    seg.addEventListener("mousemove",e=>{segs.forEach(s=>s.el.style.opacity=.4);seg.style.opacity=1;
      showTip(`${d.label}<br><b>${d.value}%</b> 的青少年首选`,e.clientX,e.clientY);});
    seg.addEventListener("mouseleave",()=>{segs.forEach(s=>s.el.style.opacity=1);hideTip();});
    svg.append(seg,inLbl,leg);segs.push({el:seg,inLbl,leg});});
  mount.append(svg);
  registerChart(mount,()=>{segs.forEach((s,i)=>setTimeout(()=>{
    animateVal(0,s.el._w,700,w=>{s.el.setAttribute("width",Math.max(0,w));});
    s.inLbl.setAttribute("opacity",1);s.leg.setAttribute("opacity",1);},i*110));});
}
/* ===== 图4：分组柱状图（成绩焦虑组别 × 抑郁/焦虑风险 %）===== */
function chartFig4(mount,legendHost){
  const g4=DATA.fig4,groups=g4.groups,series=g4.series;
  const W=680,H=430,padL=48,padB=64,padT=20,max=30;
  const cols=[PAL.rose,PAL.roseDeep,PAL.blueDeep];
  const svg=el("svg",{viewBox:`0 0 ${W} ${H}`,class:"chart-svg"});
  const plotW=W-padL-20,plotH=H-padT-padB,base=padT+plotH;
  const y=v=>base-(v/max)*plotH;
  for(let t=0;t<=30;t+=10){const gy=y(t);
    svg.append(el("line",{x1:padL,y1:gy,x2:W-20,y2:gy,stroke:"#eee"}));
    const tx=el("text",{x:padL-8,y:gy+4,"text-anchor":"end","font-size":11,fill:"#aaa"});tx.textContent=t+"%";svg.append(tx);}
  const gW=plotW/groups.length, bW=Math.min(26,gW/(series.length+1));
  const active=series.map(()=>true);const groupsG=[];
  groups.forEach((g,gi)=>{const gx=padL+gi*gW+gW/2;const gg=el("g");const rects=[];
    series.forEach((s,si)=>{const bx=gx-(series.length*bW)/2+si*bW;
      const rect=el("rect",{x:bx,y:base,width:bW-4,height:0,rx:4,fill:cols[si],style:"cursor:pointer;transition:opacity .2s"});
      rect._v=s.data[gi];
      rect.addEventListener("mousemove",e=>{showTip(`${g}<br>${s.name}：<b>${s.data[gi]}%</b>`,e.clientX,e.clientY);rect.style.opacity=.75;});
      rect.addEventListener("mouseleave",()=>{rect.style.opacity=1;hideTip();});
      gg.append(rect);rects.push(rect);});
    const lbl=el("text",{x:gx,y:H-padB+22,"text-anchor":"middle","font-size":12.5,fill:PAL.ink});lbl.textContent=g;
    gg.append(lbl);svg.append(gg);groupsG.push(rects);});
  if(legendHost){series.forEach((s,si)=>{const sp=document.createElement("span");
    sp.innerHTML=`<i style="background:${cols[si]}"></i>${s.name}`;
    sp.onclick=()=>{active[si]=!active[si];sp.style.opacity=active[si]?1:.35;
      groupsG.forEach(rs=>rs[si].setAttribute("opacity",active[si]?1:0));};
    legendHost.append(sp);});}
  mount.append(svg);
  registerChart(mount,()=>{groupsG.forEach((rs,gi)=>rs.forEach((r,si)=>{
    setTimeout(()=>animateVal(0,r._v,800,v=>{const hh=Math.max(0,(v/max)*plotH);r.setAttribute("y",base-hh);r.setAttribute("height",hh);}),gi*80+si*40);}));});
}

/* ===== 图5：象形图（治疗困境 1~5分，每行5个小人按分值填充）===== */
const PERSON="M9,3 a5,5 0 1,1 -.01,0 Z M0,34 q9,-16 18,0 z";
function chartFig5(mount){
  const data=DATA.fig5, W=680,rowH=60,padL=258,iconW=42;
  const H=data.length*rowH+20;
  const svg=el("svg",{viewBox:`0 0 ${W} ${H}`,class:"chart-svg"});
  const rows=[];
  data.forEach((d,i)=>{const y=16+i*rowH;
    const lbl=el("text",{x:padL-18,y:y+26,"text-anchor":"end","font-size":13.5,fill:PAL.ink,"font-weight":i===0?700:400});
    lbl.textContent=d.label;svg.append(lbl);
    const g=el("g",{style:"cursor:pointer"});const icons=[];
    for(let k=0;k<5;k++){const ix=padL+k*iconW;
      svg.append(el("path",{d:PERSON,transform:`translate(${ix},${y})`,fill:"#e9e3d8"}));
      const fill=el("path",{d:PERSON,transform:`translate(${ix},${y})`,fill:i===0?PAL.roseDeep:PAL.blue,opacity:0});
      g.append(fill);icons.push(fill);}
    const val=el("text",{x:padL+5*iconW+16,y:y+28,"font-size":16,fill:PAL.roseDeep,"font-weight":900,opacity:0});
    g.addEventListener("mousemove",e=>{g.style.opacity=.8;showTip(`${d.label}<br><b>${d.value.toFixed(2)}</b> / 5 分`,e.clientX,e.clientY);});
    g.addEventListener("mouseleave",()=>{g.style.opacity=1;hideTip();});
    g.append(val);svg.append(g);rows.push({icons,val,d});});
  mount.append(svg);
  registerChart(mount,()=>{rows.forEach((r,i)=>setTimeout(()=>{
    animateVal(0,r.d.value,900,v=>{r.icons.forEach((ic,k)=>ic.setAttribute("opacity",Math.max(0,Math.min(1,v-k))));
      r.val.setAttribute("opacity",1);r.val.textContent=v.toFixed(2);});},i*110));});
}
