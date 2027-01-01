import {R,P,rand,Q} from '../core/random.js';
const gcd=(a,b)=>b?gcd(b,a%b):a,frac=(n,d)=>{const g=gcd(n,d);return n/g+'/'+d/g};
export function probability(l){
 let n,d,q,why;
 if(l==4&&rand()<.5){const k=R(1,6);let s=k+R(1,6);const hit=s==2*k?1:2;return Q(`Two dice are rolled and at least one shows ${k}. What is the chance the total is ${s}?\nAnswer as a fraction.`,frac(hit,11),'Only 11 outcomes contain that number.')}
 if(l==0){const k=R(1,5);n=6-k;d=6;q=`You roll one die. What is the chance of more than ${k}?`;why=`${n} of the 6 faces qualify.`}
 else if(l==1){const k=R(2,4),h=R(0,k);let c=1;for(let i=0;i<h;i++)c=c*(k-i)/(i+1);n=c;d=2**k;q=`You flip ${k} coins. What is the chance of exactly ${h} heads?`;why=`${c} of ${d} equally likely outcomes.`}
 else if(l==2){const s=R(3,11);n=6-Math.abs(s-7);d=36;q=`You roll two dice. What is the chance the total is ${s}?`;why=`${n} of the 36 ordered pairs give ${s}.`}
 else if(l==3){const k=R(2,4);d=6**k;n=d-5**k;q=`You roll a die ${k} times. What is the chance of at least one six?`;why=`1 minus the chance of no six, (5/6)^${k}.`}
 else{const r=R(3,6),b=R(3,7),t=r+b;d=t*(t-1)*(t-2);n=d-b*(b-1)*(b-2);q=`A bag has ${r} red and ${b} blue balls. You draw 3 without putting any back. What is the chance of at least one red?`;why='1 minus the chance that all three are blue.'}
 return Q(q+'\nAnswer as a fraction.',frac(n,d),'Count favourable outcomes over all outcomes, or count the opposite.',why+' Answer: '+frac(n,d));
}
