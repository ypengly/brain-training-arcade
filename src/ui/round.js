import {S,LV,XP,save,day,streak} from '../core/state.js';
import {seeded} from '../core/random.js';
import {G,TIME} from '../games/index.js';
import {check24} from '../games/make24.js';
import {$} from './dom.js';
import {home,lv} from './home.js';
const app=$('#app');
let g,timer;
export function stop(){clearInterval(timer);g=null}
export function start(k){
 clearInterval(timer);
 g={k,l:k=='daily'?3:lv,lives:3,i:0,ok:0,xp:0,combo:0,score:0,seen:new Set(),t0:Date.now(),list:[]};
 if(k=='daily'){
  g.list=seeded(day(),()=>['master','missing','seq','det','prob'].map(x=>G[x][2](3)));
  S.daily[day()]=0;save();
 }
 if(k=='speed')timer=setInterval(()=>{const left=60-Math.floor((Date.now()-g.t0)/1000);if(left<=0)end();else if($('#clock'))$('#clock').textContent=left+' s left'},250);
 ask();
}
function ask(){
 let q=g.list[g.i];
 if(!q){let t=0;do q=G[g.k][2](g.l);while(g.seen.has(q.q)&&++t<20);g.seen.add(q.q)}
 g.cur=q;g.hinted=false;g.done=false;
 const total=g.k=='daily'?5:12;
 app.innerHTML=`<div class="panel"><div class="mute">${g.k=='daily'?'Daily challenge':G[g.k][0]}, ${LV[g.l]}. Question ${g.i+1}${g.k=='speed'?'':' of '+total}. Score ${g.score}, combo ${g.combo}${g.k=='speed'||g.k=='daily'?'':', lives '+g.lives} <b id="clock"></b></div>
 <div class="q">${q.q}</div>${q.n?'<p class="mute">Type an expression with + − × ÷ and brackets.</p>':''}
 <input id="in" autocomplete="off" aria-label="Your answer" inputmode="text">
 <div class="row"><button class="go" id="ok">Check answer</button><button id="hint" ${g.l==4?'disabled':''}>${g.l==4?'No hints on Genius':'Hint (10 coins)'}</button><button id="skip">Skip</button></div><div id="fb" aria-live="polite"></div></div>`;
 $('#in').focus();
 if(g.k!='speed'){clearInterval(timer);let left=TIME[g.k=='daily'?['master','missing','seq','det','prob'][g.i]:g.k][g.l];$('#clock').textContent=left+' s';timer=setInterval(()=>{$('#clock').textContent=--left+' s';if(left<=0)answer('')},1000)}
 $('#ok').onclick=()=>answer($('#in').value.trim());
 $('#skip').onclick=()=>answer('');
 $('#in').onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();$('#ok').click()}};
 $('#hint').onclick=()=>{if(g.hinted||S.coins<10)return $('#fb').textContent=g.hinted?q.hint:'You need 10 coins for a hint.';S.coins-=10;g.hinted=true;save();$('#fb').textContent=q.hint};
}
function answer(v){
 const q=g.cur,num=s=>/^-?\d+(\.\d+)?(\/\d+)?$/.test(s)?s.split('/').reduce((a,b)=>a/b):NaN;
 const good=q.n?check24(v,q.n):Math.abs(num(v.replace('−','-'))-num(''+q.a))<1e-6;
 if(g.done)return;g.done=true;if(g.k!='speed')clearInterval(timer);g.i++;S.q++;
 if(good){g.ok++;S.ok++;g.combo++;g.score+=(g.l+1)*10*Math.min(g.combo,5);const x=Math.round(XP[g.l]/(g.k=='speed'?4:1)/(g.hinted?2:1));g.xp+=x;S.xp+=x;S.coins+=1}else{g.combo=0;if(g.k=='speed')g.t0-=3000;else if(g.k!='daily')g.lives--}
 save();
 const last=(g.k=='daily'&&g.i==5)||(g.k!='daily'&&g.k!='speed'&&(g.i==12||!g.lives));
 if(g.k=='speed')return ask();
 $('#fb').innerHTML=`<b>${good?'Correct.':'Not quite.'}</b> ${q.why}`;
 $('#in').disabled=true;$('#hint').disabled=true;$('#skip').remove();
 const b=$('#ok');b.textContent=last?'See results':'Next question';b.onclick=last?end:ask;b.focus();
}
function end(){
 clearInterval(timer);
 const n=g.i,acc=n?g.ok/n:0;let extra='';
 S.played++;S.time+=(Date.now()-g.t0)/1000;
 if(g.ok&&S.last!=day()){S.streak=streak()+1;S.last=day()}
 if(n>=5&&acc==1){S.coins+=10;extra+='<p>Perfect round: 10 bonus coins.</p>'}
 if(g.k=='daily'){S.daily[day()]=g.ok;S.coins+=g.ok*5}
 else{S.best[g.k+g.l]=Math.max(g.score,S.best[g.k+g.l]||0);
  if(n>=12&&acc>=.8&&g.l<4&&(S.open[g.k]||0)==g.l){S.open[g.k]=g.l+1;extra+=`<p>${LV[g.l+1]} unlocked.</p>`}}
 save();
 app.innerHTML=`<div class="panel"><h1>Round complete</h1><div class="q">${g.ok} of ${n} correct</div><p>Score ${g.score}, ${g.xp} XP earned</p>${extra}<button class="go" id="back">Back to games</button></div>`;
 $('#back').onclick=home;
}
