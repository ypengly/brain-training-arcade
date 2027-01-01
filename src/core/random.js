export let rand=Math.random;
export const R=(a,b)=>a+Math.floor(rand()*(b-a+1)),P=a=>a[R(0,a.length-1)];
export const Q=(q,a,hint,why)=>({q,a,hint,why:why||`The answer is ${a}.`});
export function seeded(text,fn){
 let h=[...text].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7);
 rand=()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296};
 try{return fn()}finally{rand=Math.random}
}
