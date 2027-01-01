import {R,P,rand,Q} from '../core/random.js';
export function solve(ns,noDiv,intOnly){
 const go=l=>{if(l.length==1)return Math.abs(l[0].v-24)<1e-6?l[0].s:null;
  for(let i=0;i<l.length;i++)for(let j=0;j<l.length;j++){if(i==j)continue;
   const A=l[i],B=l[j],rest=l.filter((_,k)=>k!=i&&k!=j);
   for(const o of '+-*/'){if(o=='/'&&(noDiv||Math.abs(B.v)<1e-9))continue;
    const v=o=='+'?A.v+B.v:o=='-'?A.v-B.v:o=='*'?A.v*B.v:A.v/B.v;
    if(intOnly&&!Number.isInteger(v))continue;
    const r=go([...rest,{v,s:`(${A.s} ${o} ${B.s})`}]);if(r)return r}}
  return null};
 return go(ns.map(v=>({v,s:''+v})));
}
export function make24(l){
 for(let t=0;t<3000;t++){
  const n=[0,0,0,0].map(()=>R(1,l<2?9:13)),any=solve(n);
  if(!any||(l==0&&!solve(n,true))||(l==3&&(solve(n,true)||!solve(n,false,true)))||(l==4&&solve(n,false,true)))continue;
  return mk(n,any);
 }
 return mk([3,3,8,8],'(8 / (3 - (8 / 3)))');
}
const mk=(n,s)=>({q:`Make 24 using ${n.join(', ')}`,a:s,n,hint:`One step is ${s.match(/\([^()]+\)/)[0]}`,why:`One solution: ${s}`});
export function check24(str,n){
 const s=str.replace(/×|x/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/\s/g,'');
 const tk=s.match(/\d+|[-+*\/()]/g)||[];
 if(tk.join('')!==s||tk.filter(t=>/\d/.test(t)).map(Number).sort((a,b)=>a-b)+''!==[...n].sort((a,b)=>a-b)+'')return false;
 let i=0;
 const f=()=>{const t=tk[i++];if(t=='('){const v=e();return tk[i++]==')'?v:NaN}return /\d/.test(t)?+t:NaN};
 const m=()=>{let v=f();while(tk[i]=='*'||tk[i]=='/')v=tk[i++]=='*'?v*f():v/f();return v};
 const e=()=>{let v=m();while(tk[i]=='+'||tk[i]=='-')v=tk[i++]=='+'?v+m():v-m();return v};
 const v=e();return i==tk.length&&Math.abs(v-24)<1e-6;
}
