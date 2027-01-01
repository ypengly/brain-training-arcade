export const LV=['Easy','Medium','Hard','Expert','Genius'],XP=[10,20,35,50,75];
export let S={xp:0,coins:20,played:0,q:0,ok:0,time:0,streak:0,last:'',best:{},open:{},daily:{}};
try{Object.assign(S,JSON.parse(localStorage.getItem('bta')||'{}'))}catch(e){}
export const save=()=>{try{localStorage.setItem('bta',JSON.stringify(S))}catch(e){}};
export const day=(o=0)=>{const d=new Date(Date.now()-o*864e5);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
export const level=()=>Math.floor(Math.sqrt(S.xp/100))+1;
export const streak=()=>S.last==day()||S.last==day(1)?S.streak:0;
