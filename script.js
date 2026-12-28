const S=['Mathematics','DSA','DBMS','Physics'],$=s=>document.querySelector(s);
const T=(n,s,m,d,c,mv=0)=>({n,s,m,d,c,mv});
let tasks=[T('DBMS assignment','DBMS',60,2),T('Maths problem set','Mathematics',45,4),T('DSA practice','DSA',30,null),T('Physics notes','Physics',30,null),
T('CO reading','DSA',30,null,'Thu',1),T('Old lab diagram','Physics',20,null,'Fri',2),T('Maths revision','Mathematics',40,6,'Sat',1),T('DBMS notes','DBMS',30,null,'Sun',1)];
let tally={Mathematics:2,DSA:3,DBMS:2,Physics:0},view=0,msg='',change='';
const low=()=>Math.min(...Object.values(tally));
const rank=t=>t.d!==null&&t.d<=2?0:tally[t.s]===low()?1:2;
const label=t=>['Urgent','Important','Later'][rank(t)];
const open=()=>tasks.filter(t=>!t.c).sort((a,b)=>rank(a)-rank(b)||(a.d??99)-(b.d??99));
const carry=()=>tasks.filter(t=>t.c);
const info=t=>`<b>${t.n}</b><small>${t.s} · ${t.m} min · ${t.d===null?'no deadline':'due in '+t.d+' day(s)'} · ${label(t)}</small>`;
const btn=(a,t,x,p='')=>`<button class="${p}" onclick="${a}(${tasks.indexOf(t)})">${x}</button>`;
const full=()=>{msg='Carry-forward is full (5). Drop or finish one item first.';view=2};
function move(i){if(carry().length>=5)full();else{const t=tasks[i];t.c='Tomorrow';t.mv++;msg=t.n+' moved. Its deadline stays visible.'}draw()}
function done(i){const t=tasks[i];if(t.m>=25)tally[t.s]++;tasks.splice(i,1);msg=t.m>=25?'Done. One session added to '+t.s+'.':'Done. Under 25 min, so no session counted.';draw()}
function back(i){tasks[i].c='';msg='Moved back to the task list.';draw()}
function drop(i){msg=tasks[i].n+' dropped.';tasks.splice(i,1);draw()}
function add(){const n=$('#n').value.trim().replace(/</g,'&lt;');if(!n){msg='Enter a task name first.';return draw()}
const d=$('#d').value;tasks.push(T(n,$('#s').value,+$('#m').value||30,d===''?null:+d));msg='Task added and labelled.';draw()}
function urgent(){if(tasks.some(t=>t.n==='Lab record'))return;
const bump=open()[2];if(bump&&carry().length>=5){full();return draw()}
if(bump){bump.c='Tomorrow';bump.mv++}
tasks.push(T('Lab record','Physics',60,1));msg='New urgent task: Lab record is now first.'+(bump?' '+bump.n+' was carried forward, not lost.':'');view=1;draw()}
function reset(){carry().forEach((t,i)=>{if(i>2)tasks.splice(tasks.indexOf(t),1);});msg='Reset done: kept 3 carried items, dropped the rest.';draw()}
function go(i){view=i;msg='';draw()}
function screen(){
if(view===0)return `<h2>1. Add tasks</h2><div class="c r"><input id="n" placeholder="Task name" aria-label="Task name"><select id="s" aria-label="Subject">${S.map(s=>`<option>${s}</option>`).join('')}</select><input id="m" type="number" placeholder="Minutes" aria-label="Minutes"><input id="d" type="number" min="0" placeholder="Due in days" aria-label="Due in days"><button class="p" onclick="add()">Add task</button></div>`+open().map(t=>`<div class="c">${info(t)}</div>`).join('');
if(view===1)return `<h2>2. Today: top 3</h2>`+(open().slice(0,3).map(t=>`<div class="c">${info(t)}<div class="r">${btn('done',t,'Done','p')}${btn('move',t,'Move to tomorrow')}</div></div>`).join('')||'<div class="c">Nothing left today. Add a task or take a break.</div>')+`<button onclick="urgent()">+ Simulate: urgent lab record arrives</button>`;
if(view===2)return `<h2>3. Carry forward (${carry().length}/5)</h2>`+(carry().map(t=>`<div class="c ${t.mv>1?'w':''}">${info(t)}<small>Planned: ${t.c} · moved ${t.mv} time(s)${t.mv>1?' · split it, schedule it or drop it':''}</small><div class="r">${btn('back',t,'Schedule now')}${btn('drop',t,'Drop')}</div></div>`).join('')||'<div class="c">Nothing carried forward.</div>')+`<button onclick="reset()">Missed some days? Reset (keep 3)</button>`;
if(view===3)return `<h2>4. Subject tally</h2><small>Sessions of 25 minutes or more this week</small><div class="c"><table>${S.map(s=>`<tr class="${tally[s]===low()?'w':''}"><td>${s}</td><td>${'■ '.repeat(tally[s])}</td><td>${tally[s]}${tally[s]===low()?' · needs attention':''}</td></tr>`).join('')}</table></div>`;
const nb=S.filter(s=>tally[s]===low()).join(', '),mv=tasks.filter(t=>t.mv>1).map(t=>t.n).join(', ')||'None';
return `<h2>5. Weekly review</h2><div class="c">Most neglected subject<small>${nb}</small>Tasks moved twice or more<small>${mv}</small>One change for next week<div class="r"><input id="ch" value="${change}" placeholder="e.g. Physics on Tuesday" aria-label="One change"><button class="p" onclick="change=$('#ch').value.replace(/[<&quot;]/g,'');msg=change?'Saved for next week.':'Write one change first.';draw()">Save</button></div></div>`}
function draw(){$('nav').innerHTML=['Tasks','Today','Carry','Tally','Review'].map((x,i)=>`<button class="${i===view?'on':''}" onclick="go(${i})">${x}</button>`).join('');$('#msg').innerHTML=msg?`<div class="c w" role="status" style="margin-top:8px">${msg}</div>`:'';$('#view').innerHTML=screen()}
draw();