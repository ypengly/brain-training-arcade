import {R,P,rand,Q} from '../core/random.js';
export function sequence(l){
 let a=R(2,9),d=R(2,[9,4,7,5,6][l]),s,why;
 const make=(f,n=6)=>{const t=[a];for(let i=1;i<n;i++)t.push(f(t,i));return t};
 if(l==4&&rand()<.34){const k=R(2,3),t=[0,1,2,3,4].flatMap(i=>[a*k**i,(d+i)**2]);const x=t.pop();return Q(t.join(', ')+', ?',x,'There may be two sequences.',`Odd places multiply by ${k}; even places are consecutive squares.`)}
 if(l==0){s=make((t,i)=>t[i-1]+d);why=`Add ${d} each time.`}
 else if(l==1){const k=R(2,3);if(rand()<.5){s=make((t,i)=>t[i-1]*k);why=`Multiply by ${k}.`}else{s=[0,1,2,3,4,5].map(i=>(a+i)**2);why='Consecutive square numbers.'}}
 else if(l==2){if(rand()<.5){s=make((t,i)=>t[i-1]+d*i);why=`The gaps are multiples of ${d}: they grow by ${d}.`}else{s=make((t,i)=>i<2?a+d:t[i-1]+t[i-2]);why='Each term is the sum of the previous two.'}}
 else if(l==3){const k=R(2,3),c=R(-1,4)||5;s=make((t,i)=>t[i-1]*k+c);why=`Multiply by ${k}, then add ${c}.`}
 else if(rand()<.5){s=make((t,i)=>t[i-1]*(i+1)+(i%2?d:-d),6);why=`Multiply by 2, 3, 4… while alternately adding and subtracting ${d}.`}
 else{const p=[2,3,5,7,11,13,17,19,23,29,31,37],o=R(0,5);s=[0,1,2,3,4,5].map(i=>p[o+i]**2-d);why=`Squares of consecutive primes, minus ${d}.`}
 const ans=s.pop();return Q(s.join(', ')+', ?',ans,l<4?'Compare neighbouring terms.':'Think about position, or special kinds of numbers.',why);
}
