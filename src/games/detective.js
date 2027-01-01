import {R,P,rand,Q} from '../core/random.js';
export function detective(l){
 const max=[50,100,200,500,999][l],n=R(10,max),ds=x=>[...''+x].reduce((s,c)=>s+ +c,0);
 let c=[...Array(max-9)].map((_,i)=>i+10),clues=[`It is between 10 and ${max}.`];
 for(let t=0;t<300&&c.length>1;t++){
  const k=R(3,[6,9,11,13,17][l]),m=R(10,max),type=R(0,l==4?1:l>1?2:3);
  const [f,text]=type==0?[x=>x%k==n%k,`Divided by ${k}, it leaves remainder ${n%k}.`]:
   type==1?[x=>ds(x)==ds(n),`Its digits add up to ${ds(n)}.`]:
   type==2?[x=>x%2==n%2,`It is ${n%2?'odd':'even'}.`]:
   [x=>(x>m)==(n>m),n>m?`It is greater than ${m}.`:`It is not greater than ${m}.`];
  const nx=c.filter(f);if(nx.length<c.length){c=nx;clues.push(text)}
 }
 if(c.length>1)return detective(l);
 return Q(clues.join('\n'),n,'Start with the remainder clue and list the candidates.',`${n} is the only number that fits every clue.`);
}
