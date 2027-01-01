import {R,P,rand,Q} from '../core/random.js';
export function calc(l){
 let a=R(2,[20,12,25,30,99][l]),b=R(2,[20,12,15,19,60][l]),c=R(2,12),d=R(2,12);
 if(l==4&&rand()<.5){const e=R(20,99),m=P([7,11,13]),base=R(2,9);let r=1;for(let i=0;i<e;i++)r=r*base%m;return Q(`Remainder when ${base}^${e} is divided by ${m}?`,r,'The remainders of successive powers repeat.')}
 if(l==0)return P([Q(`${a} + ${b}`,a+b,'Add the tens first.'),Q(`${a+b} − ${b}`,a,'Count back.')]);
 if(l==1)return P([Q(`${a} × ${b}`,a*b,'Split one factor into parts.'),Q(`${a*b} ÷ ${b}`,a,'What times the divisor gives this?')]);
 if(l==2)return Q(`${a} × ${b} − ${c} × ${d}`,a*b-c*d,'Multiply before subtracting.');
 if(l==3)return Q(`(${a} + ${c*d}) × ${c} − ${b*d} ÷ ${d}`,(a+c*d)*c-b,'Brackets, then × and ÷, then subtract.');
 return P([Q(`${a+b}² − ${a}²`,(a+b)**2-a*a,'Difference of two squares.',`(x−y)(x+y) = ${b} × ${2*a+b} = ${b*(2*a+b)}`),
  Q(`${a} + ${a+1} + … + ${a+b}`,(b+1)*(2*a+b)/2,'Pair the first and last terms.',`${b+1} terms × average ${(2*a+b)/2} = ${(b+1)*(2*a+b)/2}`)]);
}
