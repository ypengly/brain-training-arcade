import {calc} from './calc.js';
import {missing} from './missing.js';
import {sequence} from './sequence.js';
import {make24} from './make24.js';
import {detective} from './detective.js';
import {probability} from './probability.js';
export const G={master:['Number Master','Mixed calculations',calc,'#22d3ee'],speed:['Speed Calculation','60 seconds, as many as you can',calc,'#f472b6'],missing:['Missing Number','Complete the equation',missing,'#a78bfa'],seq:['Number Sequence','Find the next term',sequence,'#34d399'],m24:['Make 24','Use all four numbers once',l=>make24(Math.min(4,l+1)),'#fbbf24'],det:['Number Detective','Follow the clues',detective,'#fb923c'],prob:['Probability Master','Dice, coins and draws',probability,'#60a5fa']};

// Seconds per question, by level (Easy to Genius)
export const TIME={master:[20,18,20,25,35],missing:[25,20,20,30,45],seq:[45,40,40,45,60],m24:[90,75,90,120,150],det:[90,90,100,120,150],prob:[60,50,50,60,90]};
