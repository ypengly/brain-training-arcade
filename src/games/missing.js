import {R,P,rand,Q} from '../core/random.js';
export function missing(l){
 const a=R(2,[20,12,15,20,30][l]),x=R(2,[20,12,15,20,30][l]),b=R(2,12),c=R(2,9);
 if(l==4&&rand()<.5){const y=R(3,19),z=R(3,19);return Q(`x + y = ${x+y}\ny + z = ${y+z}\nx + z = ${x+z}\nWhat is x × y × z?`,x*y*z,'Add all three equations, then halve.')}
 if(l==0)return Q(`${a} + ? = ${a+x}`,x,'Subtract to undo addition.');
 if(l==1)return P([Q(`${a} × ? = ${a*x}`,x,'Divide to undo it.'),Q(`? ÷ ${a} = ${x}`,a*x,'Multiply to undo it.')]);
 if(l==2)return Q(`${a} × ? + ${b} = ${a*x+b}`,x,'Remove the added number first.');
 if(l==3)return Q(`(? + ${a}) × ${b} − ${c} = ${(x+a)*b-c}`,x,'Work backwards from the result.');
 const y=x+R(1,15);return Q(`x + y = ${x+y}\nx × y = ${x*y}\nWhat is the larger number?`,y,'Look for factor pairs of the product.',`${x} and ${y} fit both equations.`);
}
