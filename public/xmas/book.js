/* 2026 AI 圣诞书。交互与文案来自作者的圣诞书页面。
   背景音乐默认关闭，只有点「开启音乐」才加载 /xmas/score.m4a。
   会话次数与版本号按书中原文保留，不在这里改。 */
'use strict';
try{
function bookOn(){return document.documentElement.dataset.view!=='site'}
const $=id=>document.getElementById(id),tau=Math.PI*2,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const smooth=(a,b,t)=>{const x=clamp((t-a)/(b-a),0,1);return x*x*(3-2*x)};
let seed=20261201;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const small=Math.min(innerWidth,innerHeight)<640;
const N=small?7500:15000;
const basePages=[
 ['封面','2026 · The Christmas Annual','我的 AI<br><em>圣诞书</em>','写代码，做工具，给一座城市配上旁白。我把今年和 AI 一起做出来的东西，装订成这本可以点亮的书。','tree','Clothbound Christmas Edition'],
 ['圣诞树','扉页 · November 30','点一盏灯，<br><em>看一件作品。</em>','从一月到十一月，每个月都留有我使用 AI 的本机记录。这棵树从一个个具体成果长出来：能带走的对话、能自己改的网页、能重跑的测试，还有一部讲家乡的片子。点一点树上的星光，或顺着书页，看看中间发生了什么。','tree','The Wishing Tree'],
 ['起步','一月至四月 · 工具与回归','从接上工具，<br><em>到验证结果。</em>','一月的记录里，我在研究怎么用 MCP 给助手接工具，也在试哪些做法值得写成可复用技能。三月，我拿页面、接口和多语言细节反复调。四月，Claude 输入记录中有 151 条提到测试或回归；验证一次改动，成了当月投入最多心思的事情之一。','code','Tools and Tests'],
 ['技能','五月至六月 · Skills','把讲过的东西，<br><em>做成下一次的起点。</em>','五月，我把三套做法放进公开的 skills 仓库。一套整理风控术语，另外两套用来做科技分享和教程幻灯。六月，我又把需求标注接入多轮修改，让 AI 能沿着同一份反馈继续改。','code','Field Notes','skills'],
 ['AI Relay','七月 · AI Relay','换台电脑，<br><em>接着上次聊。</em>','一个编程问题聊到一半，换机器后还得把来龙去脉再讲一遍。AI Relay 把 Claude Code 和 Codex 的本地会话打成备份，支持检查和恢复。我给恢复操作加了回滚快照，这样搬家也能反悔。','route','The Conversation Relay','ai-relay'],
 ['视频工厂','八月 · Short Video Factory','让一张分镜表，<br><em>开始放电影。</em>','做《企业 AI 是怎么长出来的》时，我把一个选题拆成镜头：先做无字首帧，再在本地叠中文字，接入旁白和转场。分镜表里的次序，最后成了可以播放的 MP4。','film','From Frame to Film','short_video_factory'],
 ['PageOn','九月 · PageOn','生成之后，<br><em>我还想改一笔。</em>','AI 已经写出了整页 HTML，我有时只想调一个标题。于是有了 PageOn：打开现成网页，直接在页面上编辑，再存一份离线文件。那句“这里再改一下”，终于可以自己动手了。','web','The Editable Page','pageon-html'],
 ['演示与视频','十月 · DeckSay × vi-say','同一个想法，<br><em>两种讲法。</em>','技术分享要给听众留时间看一张图，短视频则要决定观众下一秒看哪里。DeckSay 把大纲变成可改的 HTML 演示稿；vi-say 把脚本、配音、字幕和镜头排到同一条时间线上。','film','Two Ways to Tell a Story','decksay','vi-say'],
 ['萌芽','十一月 · Pet Bloom','让一次鼓励，<br><em>长出一只宠物。</em>','我把老师给学生的一次日常评价，做成了看得见的成长：积分推动宠物长大，徽章可以换班级奖励。11 月 27 日，萌芽 v0.0.3 有了 Windows 和两种 Mac 安装包。','pet','A Little Classroom Garden','pet-bloom/releases/tag/v0.0.3'],
 ['Falcon','九月至十一月 · LayaPilot / Falcon','走过的步骤，<br><em>让它再飞一次。</em>','九月的 LayaPilot 把浏览器操作整理成能回放的 Excel 用例。到十一月，这条工作流进了 Falcon 桌面端：登录后回到业务页面，接着跑后面的步骤。11 月 30 日发布了 v0.3.3。','bird','The White Falcon','laya-pilot/releases/tag/v0.3.3'],
 ['软件对比','十一月 · Software Compare','选软件时，<br><em>把差异排在一起。</em>','两款录屏工具都写着“免费”，实际能录多久、导出有没有水印，却要翻好几页才能弄清。我用 AI 协助梳理官网和开源仓库的资料，把价格、免费限制、平台与功能放到同一张对照表里，做成了 Compare 软件对比站。','web','Side by Side','software-compare'],
 ['城市短片','十一月 · 景德镇','最后一页，<br><em>留给我的老家。</em>','上海从过江讲起，南昌从一碗拌粉讲起，杭州沿着几座桥走。轮到《景德镇，我的老家》，我给口播配了中英字幕，又为成片做了三种画幅的封面。今年这本书，就从一盏家乡的灯说声圣诞快乐。','city','A Light Left on for Home']
];

/* ---------- 内容：原有章节 + 每个 AI agent 自己的页面 ---------- */
const MON=['4月','5月','6月','7月','8月','9月','10月','11月'];
const PAL={neon:[[0,.94,1],[1,.17,.84],[1,.88,.29]],matrix:[[.1,1,.45],[0,.8,1],[.9,1,.5]],sunset:[[1,.55,.15],[1,.15,.45],[1,.9,.5]]};
const THEMES=[['neon','霓虹'],['matrix','矩阵'],['sunset','日落']];let themeI=0;
const agents=[
 {k:'Claude Code',shape:'bot',pal:[[1,.48,.24],[1,.18,.62],[1,.83,.42]],m:[1,52,61,111,89,17,25,22],total:378,kick:'四月至十一月 · Claude Code',title:'最常并肩的，<br><em>是它的终端。</em>',body:'378 次会话，从四月一直到十一月，七月最密，有 111 次。我常在它的终端里写代码、跑测试，改到能用为止。',en:'The Terminal Companion'},
 {k:'Codex',shape:'term',pal:[[.2,1,.6],[0,.8,1],[.85,1,.5]],m:[0,0,0,0,0,0,1,98],total:99,kick:'十月至十一月 · Codex',title:'十一月，<br><em>它忽然多起来。</em>',body:'99 次会话，几乎都集中在十一月：这个月就有 98 次，比 Claude Code 和 WorkBuddy 都多。算会话数，它是我这个月最常打开的搭档。',en:'The November Newcomer'},
 {k:'WorkBuddy',shape:'bubble',pal:[[.3,.6,1],[.7,.4,1],[.5,1,.95]],m:[0,0,0,0,0,19,23,64],total:106,kick:'九月至十一月 · WorkBuddy',title:'一个月比一个月，<br><em>聊得更多。</em>',body:'106 份会话记录：九月 19，十月 23，十一月 64，一路往上走。它像办公桌旁边那位随时能搭话的同事。',en:'The Desk Buddy'},
 {k:'OpenCode',shape:'hex',pal:[[.85,.85,1],[.55,.4,1],[1,1,.8]],m:[0,0,0,0,1,0,0,2],total:3,kick:'八月、十一月 · OpenCode',title:'偶尔推开的，<br><em>一扇侧门。</em>',body:'3 次会话：八月 1 次，十一月 2 次。用得不多，但名单里有它一格。',en:'The Side Door'},
 {k:'Cursor',shape:'cursor',pal:[[0,.9,1],[1,1,1],[.4,.7,1]],m:[0,0,0,0,0,0,0,2],total:2,kick:'十一月 · Cursor',title:'只来过一天，<br><em>也要点名。</em>',body:'2 份会话记录，都留在 11 月 19 日。出场不多，但这本书的名单里少不了它。',en:'The One-Day Visitor'},
 {k:'Copilot',shape:'goggles',pal:[[.75,.35,1],[1,.3,.85],[.6,.85,1]],m:[0,0,0,0,0,0,0,2],total:2,kick:'十一月 · Copilot',title:'最近一次，<br><em>就在写书这天。</em>',body:'2 次会话，都在十一月，最近一次在 11 月 30 日，也就是这本书写成的那天。',en:'The Last Light'}
];
const mk=a=>({name:a[0],kick:a[1],title:a[2],body:a[3],shape:a[4],en:a[5],links:a.slice(6)});
const base=basePages.map(mk);
const overview={name:'AI 搭档',kick:'十一月 · 本机会话统计',title:'一台电脑，<br><em>六位搭档。</em>',body:'这台电脑里，我一共留下了 6 位 AI 搭档的会话记录，合计 590 条。Claude Code 最多，WorkBuddy 和 Codex 紧随其后，OpenCode、Cursor、Copilot 各留下几次。点一下柱子，去看它们各自的故事。',shape:'orbit',en:'Six Companions, One Machine',links:[],ov:true};
const agentPages=agents.map(a=>({name:a.k,kick:a.kick,title:a.title,body:a.body,shape:a.shape,en:a.en,links:[],pal:a.pal,ag:a}));
const pages=[base[0],base[1],overview,...agentPages,...base.slice(2)];
const agentIdx=agentPages.map(p=>pages.indexOf(p));
const samples={
 'PageOn':'/xmas/samples/pageon.jpg',
 '萌芽':'/xmas/samples/pet-bloom.jpg',
 'Falcon':'/xmas/samples/falcon.jpg'
};

/* ---------- 存档：等级、徽章 ---------- */
let S={xp:0,lv:1,badges:{},seen:{},pokes:0};
try{Object.assign(S,JSON.parse(localStorage.getItem('aixmas26')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('aixmas26',JSON.stringify(S))}catch(e){}};
const BADGES=[['orb','星光猎手','收集第一颗星光'],['combo','连击大师','达成 5 连击'],['pages','读完全书','翻遍每一页'],['agents','点名完毕','见过全部 6 位搭档'],['boom','超载','触发一次超载'],['poke','手痒','戳粒子 30 次']];
const need=l=>60+40*l;
let ac=null;
function blip(f,t,type,vol){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime;o.type=type||'square';o.frequency.value=f;g.gain.setValueAtTime(vol||.05,n);g.gain.exponentialRampToValueAtTime(.0001,n+(t||.12));o.connect(g);g.connect(ac.destination);o.start(n);o.stop(n+(t||.12))}catch(e){}}
let toastT=0;function toast(m){const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),2800)}
function renderBadges(){$('badges').replaceChildren(...BADGES.map(b=>{const d=document.createElement('i');d.className='bdg'+(S.badges[b[0]]?' on':'');d.title=b[1]+'：'+b[2];return d}))}
function award(id){if(S.badges[id])return;S.badges[id]=1;save();renderBadges();const b=BADGES.find(x=>x[0]===id);toast('解锁徽章 · '+b[1]+'｜'+b[2]);blip(880,.2,'triangle');setTimeout(()=>blip(1320,.25,'triangle'),120)}
let combo=0,comboT=0;
function hud(){$('lv').textContent='LV '+S.lv;$('xpfill').style.width=(100*S.xp/need(S.lv))+'%';$('combo').textContent=combo>1?'COMBO ×'+combo:''}
function addXP(n){S.xp+=n;while(S.xp>=need(S.lv)){S.xp-=need(S.lv);S.lv++;toast('LEVEL UP · LV '+S.lv);overload(true);[523,659,784,1047].forEach((f,i)=>setTimeout(()=>blip(f,.2,'triangle'),i*90))}save();hud()}

/* ---------- 粒子形状 ---------- */
const L=(x,pts,close)=>{x.beginPath();pts.forEach(([u,v],i)=>i?x.lineTo(u,v):x.moveTo(u,v));if(close)x.closePath();x.stroke()};
const C=(x,u,v,r)=>{x.beginPath();x.arc(u,v,r,0,tau);x.stroke()},B=(x,a,b,w,h)=>x.strokeRect(a,b,w,h);
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();x.stroke()}
const ICON={
 code:x=>{L(x,[[106,64],[53,118],[106,168]]);L(x,[[210,64],[263,118],[210,168]]);L(x,[[184,42],[139,195]])},
 route:x=>{const p=[[36,168],[92,108],[134,135],[207,60],[279,91]];L(x,p);p.forEach(([u,v])=>C(x,u,v,10))},
 film:x=>{B(x,33,50,253,143);L(x,[[37,74],[284,74]]);L(x,[[38,171],[284,171]]);for(let u=54;u<280;u+=25){L(x,[[u,53],[u,72]]);L(x,[[u,173],[u,189]])}L(x,[[140,88],[140,157],[195,123]],1)},
 web:x=>{B(x,35,38,249,163);L(x,[[36,70],[283,70]]);for(let j=0;j<3;j++)C(x,51+j*14,54,2);B(x,54,91,61,85);for(let j=0;j<3;j++)L(x,[[138,99+29*j],[246-j*12,99+29*j]])},
 city:x=>{L(x,[[18,197],[302,197]]);for(const [u,h,w] of [[31,81,34],[75,132,35],[130,182,49],[192,112,31],[242,72,42]]){B(x,u,195-h,w,h);for(let v=207-h;v<180;v+=20)L(x,[[u+9,v],[u+w-9,v]])}},
 pet:x=>{x.beginPath();x.moveTo(64,110);x.lineTo(65,40);x.lineTo(118,76);x.quadraticCurveTo(157,62,196,76);x.lineTo(252,40);x.lineTo(253,120);x.bezierCurveTo(281,226,41,226,64,110);x.stroke();C(x,118,120,8);C(x,200,120,8);L(x,[[146,148],[160,156],[173,147]]);L(x,[[160,156],[160,164]])},
 bird:x=>{L(x,[[30,150],[100,80],[150,110],[190,50],[270,40],[230,95],[262,120],[200,135],[150,200],[120,150]],1);C(x,232,66,5)},
 bot:x=>{rr(x,70,80,180,120,22);C(x,120,128,12);C(x,200,128,12);L(x,[[125,170],[195,170]]);L(x,[[160,80],[160,52]]);C(x,160,44,8);L(x,[[70,130],[50,130]]);L(x,[[250,130],[270,130]])},
 term:x=>{rr(x,40,50,240,150,10);L(x,[[40,82],[280,82]]);C(x,56,66,3);C(x,70,66,3);L(x,[[80,115],[115,135],[80,155]]);L(x,[[135,160],[180,160]])},
 bubble:x=>{rr(x,45,50,230,120,24);L(x,[[100,170],[88,208],[138,170]]);C(x,110,110,6);C(x,160,110,6);C(x,210,110,6)},
 cursor:x=>{L(x,[[110,40],[110,190],[150,152],[178,208],[204,195],[176,140],[232,136]],1)},
 hex:x=>{const p=[];for(let i=0;i<6;i++){const a=i*tau/6+tau/12;p.push([160+Math.cos(a)*88,120+Math.sin(a)*88])}L(x,p,1);L(x,[[142,86],[126,120],[142,154]]);L(x,[[178,86],[194,120],[178,154]])},
 goggles:x=>{C(x,110,120,44);C(x,210,120,44);C(x,110,120,16);C(x,210,120,16);L(x,[[154,116],[166,116]]);L(x,[[68,108],[40,86]]);L(x,[[252,108],[280,86]])},
 orbit:x=>{x.save();x.translate(160,120);for(let k=0;k<3;k++){x.save();x.rotate(k*Math.PI/3);x.beginPath();x.ellipse(0,0,125,45,0,0,tau);x.stroke();x.restore()}x.restore();C(x,160,120,14);for(const [u,v] of [[285,120],[97,175],[97,65],[35,120],[223,175],[223,65]])C(x,u,v,6)}
};
function fromCanvas(w,h,draw,sc,thick){
 const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle=x.strokeStyle='#fff';x.lineWidth=7;x.lineJoin=x.lineCap='round';draw(x);
 const d=x.getImageData(0,0,w,h).data,pts=[];for(let v=0;v<h;v++)for(let u=0;u<w;u++)if(d[(v*w+u)*4+3]>110)pts.push(u,v);
 const o=new Float32Array(N*3),n=pts.length/2;
 for(let i=0;i<N;i++){if(!n){const a=rand()*tau,r=120*Math.sqrt(rand());o[i*3]=Math.cos(a)*r;o[i*3+1]=Math.sin(a)*r;continue}const j=Math.floor(rand()*n)*2;o[i*3]=(pts[j]-w/2)*sc+(rand()-.5)*1.4;o[i*3+1]=(h/2-pts[j+1])*sc+(rand()-.5)*1.4;o[i*3+2]=(rand()-.5)*thick}
 return o}
function makeTree(){const o=new Float32Array(N*3);for(let i=0;i<N;i++){let a=rand()*tau,h=Math.pow(rand(),.85),r=(1-h)*135*(.78+.22*((1-h)*7%1))+1,y=-140+h*270;
 if(i%13===0){a=h*34;r=(1-h)*139+2}else if(i%97===0){y=152+rand()*8;r=rand()*12;a=rand()*tau}
 o[i*3]=Math.cos(a)*r;o[i*3+1]=y;o[i*3+2]=Math.sin(a)*r}return o}
const shapeCache={};
function getShape(name){if(shapeCache[name])return shapeCache[name];let s;
 if(name==='tree')s=makeTree();
 else if(name==='xmas')s=fromCanvas(760,240,x=>{x.font='800 150px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('AI 圣诞书',380,122)},.74,18);
 else s=fromCanvas(320,240,ICON[name]||ICON.route,1.15,34);
 return shapeCache[name]=s}

/* ---------- WebGL ---------- */
const cv=$('gl');let gl=null,PP,PF,bA,bB,bS,bC,bF,floorN=0;
const VS=`precision highp float;
attribute vec3 aA;attribute vec3 aB;attribute vec4 aS;attribute float aC;
uniform float uT,uMix,uForm,uBurst,uTravel,uCam,uSize,uDpr,uYaw,uPitch,uForce,uWave,uWaveAmp,uZoom,uExp,uAsp;
uniform vec2 uPtr,uWP,uOff,uAx;uniform vec3 uC0,uC1,uC2;
varying vec3 vC;varying float vB;
void main(){
 float m=uMix*uMix*(3.-2.*uMix);
 vec3 sh=mix(aA,aB,m);
 sh+=(aS.xyz-.5)*110.*sin(3.14159*m);
 sh+=vec3(sin(uT*1.3+aS.x*40.),cos(uT*1.1+aS.y*40.),sin(uT*1.7+aS.z*40.))*1.6;
 sh+=normalize(sh+vec3(.001))*uExp*(60.+aS.w*380.);
 sh*=uZoom;
 float cy=cos(uYaw),sy=sin(uYaw);sh=vec3(cy*sh.x+sy*sh.z,sh.y,-sy*sh.x+cy*sh.z);
 float cp=cos(uPitch),sp=sin(uPitch);sh=vec3(sh.x,cp*sh.y-sp*sh.z,sp*sh.y+cp*sh.z);
 float ang=aS.x*6.28318+uT*.12;float rad=70.+aS.y*aS.y*560.;
 vec3 tn=vec3(cos(ang)*rad,sin(ang)*rad,mod(aS.z*3000.+uTravel,3000.)-2300.);
 vec3 dir=normalize(vec3(cos(ang),sin(ang),aS.w-.35));
 tn+=dir*uBurst*(250.+aS.w*1500.);
 float f=clamp(uForm*1.7-aS.w*.7,0.,1.);f=f*f*(3.-2.*f);
 vec3 p=mix(tn,sh,f);
 float w=uCam-p.z;
 if(w<10.){gl_Position=vec4(3.,3.,3.,1.);gl_PointSize=0.;vC=vec3(0.);vB=0.;return;}
 vec2 nd=p.xy/w*uAx+uOff;
 vec2 d=nd-uPtr;d.x*=uAsp;float r=length(d);vec2 dn=d/(r+1e-4);
 float push=uForce*exp(-r*r*20.);
 vec2 d2=nd-uWP;d2.x*=uAsp;float r2=length(d2);vec2 dn2=d2/(r2+1e-4);
 float ring=exp(-pow((r2-uWave)*6.,2.))*uWaveAmp;
 vec2 sc=vec2(1./uAsp,1.);
 nd+=sc*(dn*push*.12+dn2*ring*.16);
 gl_Position=vec4(nd,0.,1.);
 float spark=aC>.965?1.:0.;
 gl_PointSize=clamp(uSize*uDpr*(.5+aS.w)*(1.+spark*2.2)*(560./w),1.5,46.*uDpr);
 vec3 c=aC<.42?uC0:(aC<.8?uC1:uC2);
 if(spark>.5)c=vec3(1.,.96,.85);
 vC=c;
 vB=(.6+.4*sin(uT*2.2+aS.x*80.))*clamp(1.5-w/2800.,.25,1.3)*(1.+push*3.+ring*2.)*(1.+spark*.7);
}`;
const FS=`precision mediump float;varying vec3 vC;varying float vB;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float a=exp(-d*d*4.)*vB*.85;gl_FragColor=vec4(vC*a,a);}`;
const VF=`precision highp float;attribute vec4 aP;uniform float uTravel,uCam,uZoom,uFloor;uniform vec2 uAx,uOff;uniform vec3 uC0,uC1;varying vec4 vF;
void main(){vec3 p=aP.xyz;p.z+=aP.w*mod(uTravel,100.);p*=uZoom;float w=uCam-p.z;if(w<10.){gl_Position=vec4(3.,3.,3.,1.);vF=vec4(0.);return;}
 gl_Position=vec4(p.xy/w*uAx+uOff,0.,1.);float fade=uFloor*clamp(1.-w/3000.,0.,1.)*clamp(1.-abs(p.x)/(1400.*uZoom),0.,1.);vF=vec4(mix(uC1,uC0,clamp(w/1800.,0.,1.)),fade);}`;
const FF=`precision mediump float;varying vec4 vF;void main(){gl_FragColor=vec4(vF.rgb*vF.a,vF.a);}`;
function shader(t,s){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o}
function prog(v,f,attrs){const p=gl.createProgram();gl.attachShader(p,shader(gl.VERTEX_SHADER,v));gl.attachShader(p,shader(gl.FRAGMENT_SHADER,f));attrs.forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const U={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const nm=gl.getActiveUniform(p,i).name;U[nm]=gl.getUniformLocation(p,nm)}return {p,U}}
function buf(data,usage){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,usage||gl.STATIC_DRAW);return b}
let curShape,prevShape;
function uploadA(a){gl.bindBuffer(gl.ARRAY_BUFFER,bA);gl.bufferData(gl.ARRAY_BUFFER,a,gl.DYNAMIC_DRAW)}
function uploadB(a){gl.bindBuffer(gl.ARRAY_BUFFER,bB);gl.bufferData(gl.ARRAY_BUFFER,a,gl.DYNAMIC_DRAW)}
try{
 gl=cv.getContext('webgl',{antialias:false,alpha:true,premultipliedAlpha:true,powerPreference:'high-performance'})||cv.getContext('experimental-webgl');
 if(!gl)throw new Error('no webgl');
 PP=prog(VS,FS,['aA','aB','aS','aC']);PF=prog(VF,FF,['aP']);
 const sd=new Float32Array(N*4),cc=new Float32Array(N);for(let i=0;i<N;i++){sd[i*4]=rand();sd[i*4+1]=rand();sd[i*4+2]=rand();sd[i*4+3]=rand();cc[i]=rand()}
 bS=buf(sd);bC=buf(cc);bA=buf(new Float32Array(N*3),gl.DYNAMIC_DRAW);bB=buf(new Float32Array(N*3),gl.DYNAMIC_DRAW);
 const fl=[];for(let k=0;k<=29;k++){const z=-2400+k*100;fl.push(-1500,-175,z,1,1500,-175,z,1)}for(let k=0;k<=30;k++){const x=-1500+k*100;fl.push(x,-175,-2400,0,x,-175,500,0)}
 floorN=fl.length/4;bF=buf(new Float32Array(fl));
 curShape=prevShape=getShape('tree');uploadA(prevShape);uploadB(curShape);
}catch(err){gl=null;$('book').classList.add('nogl');console.warn('WebGL unavailable',err)}

/* ---------- 状态与布局 ---------- */
const st={mix:1,form:1,burst:0,travel:0,cam:620,floor:.55};
let W=innerWidth,H=innerHeight,dpr=1,clock=0,last=0;
let yaw=0,pitch=.08,vel=0,drag=false,userZoom=1,zCur=1,offX=0,offY=0,forceV=0,forceT=0,ptrX=2,ptrY=2,wpX=0,wpY=0,waveR=0,waveOn=false,expT=0,expOn=false,mixing=false;
const lay={cx:W/2,cy:H/2,R:150,offX:0,offY:0,zoom:1,K:2.5,minD:600};
const cur=[[0,.94,1],[1,.17,.84],[1,.88,.29]];let tgt=cur.map(c=>c.slice());
function size(){W=innerWidth;H=innerHeight;dpr=Math.min(devicePixelRatio||1,2);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);if(gl)gl.viewport(0,0,cv.width,cv.height);layout()}
function layout(){
 const pr=$('panel').getBoundingClientRect(),br=$('bar').getBoundingClientRect(),rr_=$('nav').getBoundingClientRect();
 const stack=matchMedia('(max-width:760px)').matches;let cx,cy,aw,ah;
 if(stack){const t=br.bottom+6,b=pr.top-6;cx=W/2;cy=(t+b)/2;aw=W;ah=Math.max(120,b-t)}
 else{const l=pr.right+10;cx=(l+W)/2;const t=br.bottom,b=rr_.top;cy=(t+b)/2;aw=W-l;ah=b-t}
 lay.cx=cx;lay.cy=cy;lay.offX=2*cx/W-1;lay.offY=1-2*cy/H;lay.minD=Math.min(W,H);lay.K=W<H?2.7:2.5;
 const ppu=lay.K/620*lay.minD/2;lay.R=150*ppu;
 lay.zoom=clamp(Math.min(1,aw*.9/(2*185*ppu),ah*.9/(2*165*ppu)),.32,1);}
new ResizeObserver(()=>layout()).observe($('panel'));addEventListener('resize',size);
function setPal(p){tgt=p.map(c=>c.slice());const r=$('book').style,css=c=>'rgb('+c.map(v=>Math.round(v*255)).join(',')+')';r.setProperty('--c0',css(p[0]));r.setProperty('--c1',css(p[1]));r.setProperty('--c2',css(p[2]));r.setProperty('--edge','rgba('+p[0].map(v=>Math.round(v*255)).join(',')+',.38)')}
function morphTo(name){const a=getShape(name);if(!gl||a===curShape)return;prevShape=curShape;curShape=a;uploadA(prevShape);uploadB(curShape);st.mix=0;mixing=true}

function draw(){
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
 const ax=[lay.K*lay.minD/W,lay.K*lay.minD/H];
 gl.useProgram(PF.p);gl.bindBuffer(gl.ARRAY_BUFFER,bF);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);for(let k=1;k<4;k++)gl.disableVertexAttribArray(k);
 let U=PF.U;gl.uniform1f(U.uTravel,st.travel);gl.uniform1f(U.uCam,st.cam);gl.uniform1f(U.uZoom,Math.max(.5,zCur));gl.uniform1f(U.uFloor,st.floor);gl.uniform2f(U.uAx,ax[0],ax[1]);gl.uniform2f(U.uOff,offX,offY);gl.uniform3fv(U.uC0,cur[0]);gl.uniform3fv(U.uC1,cur[1]);
 gl.drawArrays(gl.LINES,0,floorN);
 gl.useProgram(PP.p);
 [[bA,0,3],[bB,1,3],[bS,2,4],[bC,3,1]].forEach(([b,i,n])=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,0,0)});
 U=PP.U;const f=(n,v)=>gl.uniform1f(U[n],v);
 f('uT',clock);f('uMix',st.mix);f('uForm',st.form);f('uBurst',st.burst);f('uTravel',st.travel);f('uCam',st.cam);f('uSize',(small?3.1:2.7)*(intro&&textStage===0?.62:1));f('uDpr',dpr);f('uYaw',yaw);f('uPitch',pitch);f('uForce',forceV);f('uWave',waveR);f('uWaveAmp',waveOn?Math.max(0,1-waveR/1.8):0);f('uZoom',zCur);f('uExp',expOn?Math.sin(Math.PI*Math.pow(expT,.6)):0);f('uAsp',W/H);
 gl.uniform2f(U.uPtr,ptrX,ptrY);gl.uniform2f(U.uWP,wpX,wpY);gl.uniform2f(U.uOff,offX,offY);gl.uniform2f(U.uAx,ax[0],ax[1]);gl.uniform3fv(U.uC0,cur[0]);gl.uniform3fv(U.uC1,cur[1]);gl.uniform3fv(U.uC2,cur[2]);
 gl.drawArrays(gl.POINTS,0,N);
}

/* ---------- 3D 开场：隧道 → 引爆 → 聚成标题 → 变成圣诞树 ---------- */
let intro=false,it=0,textStage=0,textShape=null,zText=1;
const BOOT=[[.2,'> BOOT XMAS_2026.EXE'],[1,'> SCANNING LOCAL SESSIONS ... 590'],[1.9,'> LINKING AGENTS ... 6/6'],[2.7,'> OVERCLOCK ▮▮▮▮▮▮▮▯'],[3.35,'> !! IGNITION !!'],[5.4,'> HELLO, ANTHONY.'],[7,'> MERRY CHRISTMAS']];
let bootN=-1;
function startIntro(){
 $('book').classList.remove('pending-intro');
 if(!bookOn())return;
 if(reduce||!gl){endIntro();return}
 intro=true;it=0;textStage=0;bootN=-1;go(0);
 textShape=getShape('xmas');prevShape=curShape=textShape;uploadA(prevShape);uploadB(curShape);
 const ppu=lay.K/620*lay.minD/2;zText=Math.min(1,.46*W/(250*ppu));
 zCur=zText;offX=offY=0;st.mix=0;st.form=0;st.burst=0;st.travel=0;mixing=false;
 $('book').classList.add('intro');$('entry').hidden=false;$('skipEntry').focus({preventScroll:true});}
function stepIntro(dt){
 it+=dt;const T=it;
 st.travel+=dt*(300+1800*smooth(0,3.2,T));
 st.burst=smooth(3.25,3.7,T);if(T>=3.25&&T-dt<3.25){wpX=0;wpY=0;waveR=0;waveOn=true}st.form=smooth(3.5,5.9,T);
 if(T>=6.9&&textStage===0){textStage=1;curShape=getShape('tree');uploadB(curShape)}
 const mv=smooth(6.9,8.3,T);st.mix=textStage?mv:0;
 zCur=zText+(lay.zoom*userZoom-zText)*mv;offX=lay.offX*mv;offY=lay.offY*mv;
 const sh=T>3.25?Math.exp(-(T-3.25)*5):0;offX+=(Math.random()-.5)*.035*sh;offY+=(Math.random()-.5)*.035*sh;
 st.floor=smooth(.2,1.2,T)*(.8-.25*mv);
 $('flash').style.opacity=T>3.25?String(Math.exp(-(T-3.25)*9)*.7):'0';
 const sp=$('speed');sp.style.opacity=String(smooth(.2,1.6,T)*(1-smooth(3,3.4,T))*.5);sp.style.transform='rotate('+(T*24)+'deg) scale('+(1+T*.05)+')';
 $('sub').style.opacity=String(smooth(5.6,6.2,T)*(1-smooth(6.9,7.5,T)));
 let n=-1;BOOT.forEach((b,i)=>{if(T>=b[0])n=i});if(n!==bootN){bootN=n;$('boot').textContent=BOOT.slice(0,n+1).map(b=>b[1]).join('\n')}
 if(T>=8.4&&$('book').classList.contains('intro'))$('book').classList.remove('intro');
 if(T>=8.9)endIntro();
}
function endIntro(){
 const was=intro;intro=false;$('book').classList.remove('intro');$('book').classList.remove('pending-intro');$('entry').hidden=true;$('flash').style.opacity='0';
 st.form=1;st.burst=0;st.mix=1;st.floor=.55;mixing=false;
 if(gl){prevShape=curShape=getShape(pages[page].shape);uploadA(prevShape);uploadB(curShape)}
 layout();zCur=lay.zoom*userZoom;offX=lay.offX;offY=lay.offY;
 if(was){remaining=dwellTime();updateTour();playScore();if(bookOn())setTimeout(()=>$('forward').focus({preventScroll:true}),60)}}
$('skipEntry').onclick=endIntro;
$('replayEntry').onclick=()=>{if(intro)return;startIntro()};
/* entrySound 在音乐区绑定，避免编程式 click 丢掉用户手势 */

/* ---------- 页面 ---------- */
let page=0,started=false;const nav=$('nav');
pages.forEach((p,i)=>{const b=document.createElement('button'),s=document.createElement('span');s.textContent=i===0?'COVER':i===1?'FOREWORD':String(i-1).padStart(2,'0');b.className='chapter';b.append(s,p.name);b.onclick=()=>go(i);nav.append(b)});
function renderChart(p){
 const c=$('chart'),ro=$('readout');c.replaceChildren();ro.textContent='';
 if(p.ag){c.hidden=false;const m=p.ag.m,mx=Math.max(...m),bars=document.createElement('div');bars.className='bars';
  m.forEach((v,i)=>{const b=document.createElement('button');b.className='col';b.style.setProperty('--v',String(v?Math.max(4,100*v/mx):0));b.style.setProperty('--i',String(i));b.innerHTML='<span class="t"><i></i></span><span>'+MON[i]+'</span>';b.setAttribute('aria-label',MON[i]+' '+v+' 次会话');
   b.onclick=()=>{bars.querySelectorAll('.col').forEach(x=>x.classList.remove('on'));b.classList.add('on');ro.textContent='> '+MON[i]+' · '+v+' 次会话';blip(300+v*3,.08,'square',.04);burstAt(b)};bars.append(b)});
  c.append(bars);ro.textContent='> 点柱子看每月数量（共 '+p.ag.total+'）'}
 else if(p.ov){c.hidden=false;const rows=document.createElement('div');rows.className='rows';const mx=Math.max(...agents.map(a=>a.total));
  agents.forEach((a,i)=>{const r=document.createElement('button');r.className='row';r.style.setProperty('--v',String(Math.max(3,100*a.total/mx)));r.style.setProperty('--i',String(i));r.innerHTML='<span>'+a.k+'</span><i></i><b>'+a.total+'</b>';r.onclick=()=>go(agentIdx[i]);rows.append(r)});c.append(rows)}
 else c.hidden=true}
function burstAt(el){const r=el.getBoundingClientRect();shock(r.left+r.width/2,r.top)}
function go(i){
 if(i<0||i>=pages.length)return;const p=pages[i];page=i;
 $('kicker').textContent=p.kick;$('title').innerHTML=p.title;$('desc').textContent=p.body;$('note').replaceChildren();
 p.links.forEach((link,j)=>{const a=document.createElement('a');a.href='https://github.com/anthonyli/'+link;a.target='_blank';a.rel='noopener noreferrer';a.textContent=link.includes('/releases/')?'查看发布记录':link.split('/')[0];if(j)$('note').append(' · ');$('note').append(a)});
 const sm=samples[p.name];$('sample').hidden=!sm;
 if(sm){$('thumb').src=sm;$('sample').onclick=()=>{$('imageTitle').textContent=p.name+' · 作品实图';$('large').src=sm;$('large').alt=p.name+' 公开演示界面';$('lightbox').showModal()}}
 $('caption').textContent=p.en;$('forward').textContent=i===0?'打开这本书':i===1?'读第一章':i===pages.length-1?'合上这本书':'翻到下一页';$('back').hidden=!i;
 Array.from(nav.children).forEach((b,j)=>b.setAttribute('aria-current',String(i===j)));
 try{nav.children[i].scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})}catch(e){}
 setPal(p.pal||PAL[THEMES[themeI][0]]);morphTo(p.shape);
 $('gl').setAttribute('aria-label','粒子插画：'+p.name+'。拖动旋转，点按震荡，长按超载');
 renderChart(p);
 const pn=$('panel');pn.classList.remove('change');void pn.offsetWidth;pn.classList.add('change');pn.scrollTop=0;
 if(!S.seen[p.name]){S.seen[p.name]=1;save();if(started)addXP(12)}
 if(pages.every(q=>S.seen[q.name]))award('pages');
 if(agentPages.every(q=>S.seen[q.name]))award('agents');
 pageChanged();setTimeout(layout,0)}

/* ---------- 玩法：震荡、超载、星光球、连击 ---------- */
function pop(x,y,t){const d=document.createElement('div');d.className='pop';d.textContent=t;d.style.left=x+'px';d.style.top=y+'px';$('book').append(d);setTimeout(()=>d.remove(),950)}
function shock(x,y){
 wpX=x/W*2-1;wpY=1-y/H*2;waveR=0;waveOn=true;
 combo++;comboT=2.4;S.pokes=(S.pokes||0)+1;
 const g=Math.min(combo,12);addXP(2+g);pop(x,y,'+'+(2+g));blip(180+g*40,.1,'square',.04);
 if(combo>=5)award('combo');if(S.pokes>=30)award('poke');hud()}
function overload(){
 expOn=true;expT=0;award('boom');blip(70,.5,'sawtooth',.07);setTimeout(()=>blip(140,.35,'sawtooth',.05),80);
 try{if(navigator.vibrate)navigator.vibrate(60)}catch(e){}}
function spawnOrb(){
 const box=$('orbs');if(!bookOn()||intro||document.hidden||$('lightbox').open||box.children.length>=2)return;
 const a=Math.random()*tau,r=lay.R*(.5+Math.random()*.75);
 const x=clamp(lay.cx+Math.cos(a)*r*1.25,40,W-40),y=clamp(lay.cy+Math.sin(a)*r*.9,80,H-110);
 const o=document.createElement('button');o.className='orb';o.setAttribute('aria-label','收集星光');o.style.left=x+'px';o.style.top=y+'px';
 let gone=false;const kill=()=>{if(gone)return;gone=true;o.classList.add('out');setTimeout(()=>o.remove(),320)};
 o.onclick=()=>{if(gone)return;kill();combo++;comboT=2.4;const g=Math.min(combo,12),v=15+g*2;addXP(v);pop(x,y,'+'+v);blip(660+g*30,.14,'triangle',.06);award('orb');if(combo>=5)award('combo');hud();wpX=x/W*2-1;wpY=1-y/H*2;waveR=0;waveOn=true};
 box.append(o);setTimeout(kill,6500)}

/* ---------- 手势：拖动旋转、点按震荡、长按超载、双指缩放、滚轮缩放 ---------- */
const ptrs=new Map();
let pinch0=0,downX=0,downY=0,moved=false,lp=false,lpT=0,lastX=0,lastY=0,dragYaw=0,dragPitch=0,spin=0,sw=0,hover=false,spawnT=4;
function setPtr(e){ptrX=e.clientX/W*2-1;ptrY=1-e.clientY/H*2}
function bump(){if(touring&&!finished&&!intro){clearCountdown();remaining=dwellTime();updateTour()}}
cv.addEventListener('pointerdown',e=>{
 if(intro)return;
 try{cv.setPointerCapture(e.pointerId)}catch(_){}
 ptrs.set(e.pointerId,[e.clientX,e.clientY]);setPtr(e);bump();
 if(ptrs.size===1){drag=true;moved=false;lp=false;downX=lastX=e.clientX;downY=lastY=e.clientY;vel=0;
  clearTimeout(lpT);lpT=setTimeout(()=>{if(drag&&!moved){lp=true;overload()}},600)}
 else if(ptrs.size===2){const v=[...ptrs.values()];pinch0=Math.hypot(v[0][0]-v[1][0],v[0][1]-v[1][1]);moved=true;clearTimeout(lpT)}
});
cv.addEventListener('pointermove',e=>{
 if(intro)return;if(e.pointerType==='mouse'||ptrs.has(e.pointerId))setPtr(e);
 if(!ptrs.has(e.pointerId))return;
 ptrs.set(e.pointerId,[e.clientX,e.clientY]);
 if(ptrs.size===2){const v=[...ptrs.values()],d=Math.hypot(v[0][0]-v[1][0],v[0][1]-v[1][1]);if(pinch0>0)userZoom=clamp(userZoom*d/pinch0,.6,1.7);pinch0=d;return}
 if(!drag)return;
 const dx=e.clientX-lastX,dy=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;
 if(Math.hypot(e.clientX-downX,e.clientY-downY)>7){moved=true;clearTimeout(lpT)}
 if(moved){dragYaw+=dx*.009;vel=dx*.009;dragPitch=clamp(dragPitch+dy*.004,-.45,.45)}
});
function up(e){
 clearTimeout(lpT);if(!ptrs.delete(e.pointerId))return;pinch0=0;
 if(ptrs.size===0){if(drag&&!moved&&!lp&&e.type==='pointerup'&&!intro)shock(e.clientX,e.clientY);drag=false;lp=false;if(e.pointerType!=='mouse'){ptrX=ptrY=2}}}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true});
cv.addEventListener('pointerleave',e=>{hover=false;if(!drag)ptrX=ptrY=2});
cv.addEventListener('wheel',e=>{if(intro||!bookOn())return;e.preventDefault();userZoom=clamp(userZoom*(e.deltaY<0?1.08:.93),.6,1.7)},{passive:false});
cv.addEventListener('contextmenu',e=>e.preventDefault());

/* ---------- 主循环 ---------- */
let rafOn=false;
function wake(){if(rafOn||!bookOn())return;rafOn=true;requestAnimationFrame(frame)}
function frame(now){
 if(!bookOn()){rafOn=false;return}
 rafOn=true;requestAnimationFrame(frame);
 const dt=Math.min(.05,(now-last)/1000||0);last=now;
 if(document.hidden)return;
 clock+=dt;const k=f=>Math.min(1,dt*f);
 if(intro)stepIntro(dt);
 else{
  const tree=pages[page].shape==='tree';
  if(tree&&!reduce)spin+=dt*.28;else spin+=(Math.round(spin/tau)*tau-spin)*k(2.5);
  sw+=((tree||reduce?0:1)-sw)*k(2.5);
  if(!drag){dragYaw+=vel*dt*60;vel*=Math.pow(.04,dt);dragYaw+=(Math.round(dragYaw/tau)*tau-dragYaw)*k(.5);dragPitch*=Math.pow(.2,dt)}
  yaw=dragYaw+spin+sw*Math.sin(clock*.6)*.45;pitch=.08+dragPitch;
  if(mixing){st.mix=Math.min(1,st.mix+dt*1.1);if(st.mix>=1)mixing=false}
  zCur+=(lay.zoom*userZoom-zCur)*k(6);offX+=(lay.offX-offX)*k(6);offY+=(lay.offY-offY)*k(6);
  st.floor+=(.55-st.floor)*k(3);st.travel+=dt*80;
 }
 for(let a=0;a<3;a++)for(let b=0;b<3;b++)cur[a][b]+=(tgt[a][b]-cur[a][b])*k(3);
 forceV+=(((hover||drag)?(drag?.5:1):0)-forceV)*k(8);
 if(waveOn){waveR+=dt*1.7;if(waveR>1.9)waveOn=false}
 if(expOn){expT+=dt*.85;if(expT>=1){expOn=false;expT=0}}
 if(comboT>0){comboT-=dt;if(comboT<=0){combo=0;hud()}}
 spawnT-=dt;if(spawnT<=0){spawnT=7+Math.random()*6;spawnOrb()}
 if(gl)draw();
}

/* ---------- 按钮、键盘、自动翻页、音乐 ---------- */
const music=$('score');music.volume=.46;
let wantsMusic=false,touring=!reduce,finished=false,timer=null,deadline=0,remaining=0,introSeen=false;
function dwellTime(){if(page===0)return 5000;return Math.max(12000,3100+Array.from(pages[page].body).length*185)}
function clearCountdown(){if(timer===null)return;remaining=Math.max(0,deadline-performance.now());clearTimeout(timer);timer=null}
function updateTour(){
 clearCountdown();$('tour').textContent=finished?'从头播放':touring?'暂停翻页':'自动播放';$('tour').setAttribute('aria-pressed',String(touring));
 if(intro||!touring||document.hidden||$('lightbox').open||!bookOn())return;
 deadline=performance.now()+remaining;
 timer=setTimeout(()=>{timer=null;if(page+1<pages.length)go(page+1);else{finished=true;touring=false;music.pause();updateTour()}},remaining)}
function pageChanged(){clearCountdown();remaining=dwellTime();finished=false;updateTour()}
function musicLabel(){$('sound').textContent=music.paused?'开启音乐':'关闭音乐';$('sound').setAttribute('aria-pressed',String(!music.paused));$('entrySound').textContent=$('sound').textContent}
function playScore(){
 if(!wantsMusic||!music.paused||document.hidden||!bookOn())return;
 if(!music.getAttribute('src')){music.preload='auto';music.src='/xmas/score.m4a'}
 music.play().catch(musicLabel)}
function toggleMusic(){wantsMusic=music.paused;if(wantsMusic)playScore();else{music.pause();musicLabel()}}
music.addEventListener('playing',musicLabel);music.addEventListener('pause',musicLabel);
$('sound').onclick=toggleMusic;
$('entrySound').onclick=toggleMusic;
$('tour').onclick=()=>{
 if(finished){finished=false;touring=true;if(music.getAttribute('src'))music.currentTime=0;startIntro();if(!intro)go(0);playScore();return}
 touring=!touring;updateTour();if(touring)playScore()};
$('forward').onclick=()=>go((page+1)%pages.length);$('back').onclick=()=>go(page-1);
$('closeBox').onclick=()=>$('lightbox').close();
$('theme').onclick=()=>{themeI=(themeI+1)%THEMES.length;$('theme').textContent=THEMES[themeI][1];setPal(pages[page].pal||PAL[THEMES[themeI][0]]);blip(520,.1,'square',.04)};
addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return;
 if(!bookOn())return;
 if(intro){if(['Escape','ArrowLeft','ArrowRight','Enter',' '].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();endIntro()}return}
 if($('lightbox').open)return;
 if(e.key==='ArrowRight'){e.preventDefault();go((page+1)%pages.length)}
 else if(e.key==='ArrowLeft'){e.preventDefault();go(Math.max(0,page-1))}
 else if(e.key===' '&&e.target===document.body){e.preventDefault();shock(lay.cx,lay.cy)}
 else if(e.key==='b'||e.key==='B')overload();
},true);
document.addEventListener('visibilitychange',()=>{updateTour();if(document.hidden||!bookOn())music.pause();else if(!finished)playScore();if(!document.hidden)wake()});
new MutationObserver(updateTour).observe($('lightbox'),{attributes:true,attributeFilter:['open']});

/* ---------- 站点正文 / 开场 ---------- */
const SITE=new Set(['site','top','notes','channels','projects','archive','friends','about']);
function syncChrome(){
 const book=$('book'),site=$('site'),skip=document.getElementById('skip-link');
 const on=bookOn();
 if(book){book.inert=!on;book.setAttribute('aria-hidden',on?'false':'true')}
 if(site)site.setAttribute('aria-hidden',on?'true':'false');
 if(skip){
  skip.href=on?'#panel':'#main';
  skip.textContent=on?'跳到书页':'跳到主要内容';
  if(!skip.dataset.bound){
   skip.dataset.bound='1';
   skip.addEventListener('click',function(e){if(bookOn()&&intro){e.preventDefault();endIntro()}});
  }
 }
 document.querySelectorAll('#site .nav a').forEach(function(a){
  const home=a.getAttribute('href')==='#book';
  if(on&&home)a.setAttribute('aria-current','location');
  else if(on||home)a.removeAttribute('aria-current');
 });
}
function showBook(){
 document.documentElement.dataset.view='book';
 syncChrome();
 size();
 if(!introSeen){introSeen=true;startIntro()}
 else updateTour();
 if(wantsMusic)playScore();
 wake();
}
function showSite(id,moveFocus){
 document.documentElement.dataset.view='site';
 if($('lightbox').open)$('lightbox').close();
 if(intro)endIntro();
 syncChrome();
 if(music.getAttribute('src'))music.pause();
 clearCountdown();
 const target=document.getElementById(id)||document.getElementById('site');
 const go=function(){
  if(target)target.scrollIntoView();
  if(moveFocus){const main=document.getElementById('main');if(main)main.focus({preventScroll:true})}
 };
 requestAnimationFrame(function(){requestAnimationFrame(go)});
}
function applyLocation(){
 const id=(location.hash||'').replace(/^#/,'');
 if(SITE.has(id))showSite(id,true);
 else showBook();
}
addEventListener('hashchange',applyLocation);

/* ---------- 启动 ---------- */
renderBadges();hud();go(0);size();
started=true;
musicLabel();
syncChrome();
if(document.documentElement.dataset.view==='site'){
 const id=(location.hash||'#site').replace(/^#/,'');
 const el=document.getElementById(id)||document.getElementById('site');
 if(el)el.scrollIntoView();
 updateTour();
}else{
 introSeen=true;
 startIntro();
}
if(!intro){remaining=dwellTime();updateTour()}
wake();
}catch(err){
 console.warn('圣诞书未能启动',err);
 document.documentElement.dataset.view='site';
 const book=document.getElementById('book');
 if(book){book.inert=true;book.setAttribute('aria-hidden','true')}
 const site=document.getElementById('site');
 if(site)site.removeAttribute('aria-hidden');
}
