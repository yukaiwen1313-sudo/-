/* 滚动引擎：天空由阴沉→晴朗、天气标记、进场动画、图表触发、数字计数 */

// ---- 天空色标（scroll 进度 0→1）----
const SKY=[
  {p:0.00,top:"#39415a",mid:"#4a5270",bot:"#6d6f8e"}, // 阴沉·压抑
  {p:0.30,top:"#4c5170",mid:"#6a6a8c",bot:"#9a8aa0"}, // 阴云
  {p:0.55,top:"#7d7aa2",mid:"#b58bab",bot:"#e0a9b0"}, // 转变·暮色玫瑰
  {p:0.78,top:"#f3b98f",mid:"#f6cf9a",bot:"#f7dcb0"}, // 破晓暖光
  {p:1.00,top:"#7ec2ef",mid:"#a9d8f5",bot:"#e6f4fb"}  // 晴朗
];
const hx=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
const rgb=a=>`rgb(${a.map(Math.round).join(",")})`;
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
function skyAt(p){let i=0;while(i<SKY.length-1&&p>SKY[i+1].p)i++;
  const a=SKY[i],b=SKY[Math.min(i+1,SKY.length-1)];const t=b.p===a.p?0:(p-a.p)/(b.p-a.p);
  return{top:rgb(mix(hx(a.top),hx(b.top),t)),mid:rgb(mix(hx(a.mid),hx(b.mid),t)),bot:rgb(mix(hx(a.bot),hx(b.bot),t))};}

const WEATHER=[
  {p:0,   t:"阴沉",  ic:"☁"},{p:.3,t:"阴云",ic:"🌧"},
  {p:.55, t:"转晴",  ic:"⛅"},{p:.78,t:"破晓",ic:"🌤"},{p:.92,t:"晴朗",ic:"☀"}];

// ---- 生成云、雨、星、鸟 ----
function seed(){
  const clouds=document.getElementById("clouds");
  const conf=[[6,60,.9],[24,180,.7],[46,120,1],[64,90,.6],[80,150,.85],[14,110,.75]];
  conf.forEach((c,i)=>{const d=document.createElement("div");d.className="cloud";
    d.style.top=c[0]+"%";d.style.left=(-20+i*22)+"%";d.style.width=c[1]+"px";d.style.color="#c9cede";
    d.style.opacity=c[2];d.innerHTML=ILLO.cloud(c[1]);
    const dur=40+i*8;d.style.animation=`drift${i} ${dur}s linear infinite`;clouds.append(d);
    const kf=`@keyframes drift${i}{from{transform:translateX(0)}to{transform:translateX(${window.innerWidth*1.3}px)}}`;
    const s=document.createElement("style");s.textContent=kf;document.head.append(s);});

  const rain=document.getElementById("rain");
  for(let i=0;i<70;i++){const r=document.createElement("div");r.className="raindrop";
    r.style.left=Math.random()*100+"%";r.style.top=(-20+Math.random()*40)+"%";
    r.style.animationDuration=(.5+Math.random()*.5)+"s";r.style.animationDelay=(Math.random()*2)+"s";
    r.style.opacity=.4+Math.random()*.4;rain.append(r);}

  const stars=document.getElementById("stars");
  for(let i=0;i<60;i++){const s=document.createElement("div");s.className="star";
    const sz=Math.random()*2.5+1;s.style.width=s.style.height=sz+"px";
    s.style.left=Math.random()*100+"%";s.style.top=Math.random()*70+"%";
    s.style.animationDelay=(Math.random()*3)+"s";stars.append(s);}

  const birds=document.getElementById("birds");
  for(let i=0;i<5;i++){const b=document.createElement("div");b.className="bird";
    b.style.top=(15+Math.random()*35)+"%";b.style.animationDuration=(18+Math.random()*14)+"s";
    b.style.animationDelay=(Math.random()*8)+"s";
    b.innerHTML=`<svg width="34" height="16" viewBox="0 0 34 16"><path d="M2,12 Q9,2 16,10 Q23,2 32,12" fill="none" stroke="#4a4a5a" stroke-width="2.2" stroke-linecap="round"/></svg>`;
    birds.append(b);}
  document.getElementById("hills").innerHTML=ILLO.hills();
}

// ---- 滚动更新 ----
const grad=document.getElementById("sky-gradient"),sun=document.getElementById("sun"),
  starsL=document.getElementById("stars"),cloudsL=document.getElementById("clouds"),
  rainL=document.getElementById("rain"),birdsL=document.getElementById("birds"),
  bar=document.getElementById("progress-bar"),wIcon=document.getElementById("weather-icon"),
  wText=document.getElementById("weather-text"),badge=document.getElementById("weather-badge");
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

function onScroll(){
  const max=document.body.scrollHeight-innerHeight;
  const p=clamp(max>0?scrollY/max:0,0,1);
  const s=skyAt(p);
  grad.style.background=`linear-gradient(180deg,${s.top} 0%,${s.mid} 48%,${s.bot} 100%)`;
  bar.style.width=(p*100)+"%";
  // 云：由铅灰渐白，后段淡出
  const cloudCol=rgb(mix(hx("#c9cede"),hx("#ffffff"),clamp(p*1.4,0,1)));
  cloudsL.querySelectorAll(".cloud").forEach(c=>c.style.color=cloudCol);
  cloudsL.style.opacity=clamp(1-(p-0.75)/0.25,0.15,1);
  // 雨：仅前段
  rainL.style.opacity=clamp(1-p/0.4,0,1);
  // 太阳：后段升起
  const su=clamp((p-0.62)/0.34,0,1);
  sun.style.opacity=su;sun.style.transform=`scale(${0.4+su*0.9}) translateY(${(1-su)*40}px)`;
  // 星：转变期微弱闪现，晴天淡出
  starsL.style.opacity=clamp(1-Math.abs(p-0.5)/0.32,0,1)*0.55;
  // 鸟：晴天出现
  birdsL.style.opacity=clamp((p-0.7)/0.25,0,1);
  // 天气标记
  let w=WEATHER[0];for(const x of WEATHER)if(p>=x.p)w=x;
  wIcon.textContent=w.ic;wText.textContent=w.t;
  badge.style.color=p>0.72?"#3c4763":"#fff";
  badge.style.background=p>0.72?"rgba(255,255,255,.5)":"rgba(30,38,58,.32)";
}

// ---- 进场 + 图表触发 ----
function initObservers(){
  const io=new IntersectionObserver((es)=>{es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("in");});},{threshold:0.15});
  document.querySelectorAll(".reveal").forEach(n=>io.observe(n));
  const cio=new IntersectionObserver((es)=>{es.forEach(e=>{if(e.isIntersecting){
    const c=CHARTS.find(c=>c.node===e.target);if(c&&!c.played){c.played=true;c.playFn();}}});},{threshold:0.3});
  CHARTS.forEach(c=>cio.observe(c.node));
  // 关键数字计数
  const sio=new IntersectionObserver((es)=>{es.forEach(e=>{if(e.isIntersecting){
    const n=e.target,to=parseFloat(n.dataset.to),suf=n.dataset.suffix||"%";
    animateVal(0,to,1400,v=>n.innerHTML=v.toFixed(1)+`<span class="unit">${suf}</span>`);sio.unobserve(n);}});},{threshold:0.6});
  document.querySelectorAll(".stat .num[data-to]").forEach(n=>sio.observe(n));
}

seed();initObservers();onScroll();
addEventListener("scroll",()=>requestAnimationFrame(onScroll),{passive:true});
addEventListener("resize",onScroll);
