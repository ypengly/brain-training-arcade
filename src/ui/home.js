import {S,LV,day,level,streak} from '../core/state.js';
import {G} from '../games/index.js';
import {start,stop} from './round.js';
import {$} from './dom.js';
export let lv=0;
const app=$('#app');
export function home(){
 stop();
 const L=level(),base=100*(L-1)**2,next=100*L*L,acc=S.q?Math.round(S.ok/S.q*100):0;
 const ach=[['First steps',S.played>0],['Quick thinker',S.ok>=10],['Puzzle master',S.ok>=50],['Math genius',Object.keys(S.best).some(k=>k.endsWith('4'))],['Daily warrior',S.streak>=7]];
 app.innerHTML=`<h1>Brain Training Arcade</h1><div class="panel">Level ${L}, ${S.xp} XP, ${S.coins} coins, ${streak()}-day streak<div class="bar"><i style="width:${(S.xp-base)/(next-base)*100}%"></i></div>
 <p class="mute">${S.played} rounds, ${S.ok}/${S.q} correct (${acc}%), ${Math.round(S.time/60)} minutes trained</p></div>
 <div class="row"><button class="go" id="daily">${S.daily[day()]!=null?`Daily done: ${S.daily[day()]}/5`:'Play today’s challenge'}</button></div>
 <div class="row">${LV.map((n,i)=>`<button data-l="${i}" class="${i==lv?'on':''}">${n}</button>`).join('')}</div>
 <div class="grid">${Object.entries(G).map(([k,v])=>{const lock=lv>(S.open[k]||0);return`<button class="game" style="--c:${v[3]}" data-g="${k}" ${lock?'disabled':''}><b>${v[0]}</b>${v[1]}<div class="mute">${lock?'Score 10 of 12 on the level below':'Best: '+(S.best[k+lv]||0)}</div></button>`}).join('')}</div>
 <h2>Achievements</h2><div class="row">${ach.map(([n,o])=>`<span class="panel ${o?'':'mute'}">${o?'★':'☆'} ${n}</span>`).join('')}</div>`;
 $('#daily').disabled=S.daily[day()]!=null;
 $('#daily').onclick=()=>start('daily');
 app.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{lv=+b.dataset.l;home()});
 app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>start(b.dataset.g));
}
