import test from 'node:test';
import assert from 'node:assert';
import {G} from '../src/games/index.js';
import {check24} from '../src/games/make24.js';
test('every game gives valid questions at every level',()=>{
 for(const [k,v] of Object.entries(G))for(let l=0;l<5;l++)for(let i=0;i<30;i++){
  const q=v[2](l);
  assert.ok(q.q&&q.hint,k);
  if(q.n)assert.ok(check24(q.a,q.n),q.q);else assert.ok(!/NaN|undefined/.test(q.q+q.a),q.q);
 }
});
