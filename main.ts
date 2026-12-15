import{readdirSync as R,readFileSync as F,writeFileSync as W}from'fs'
let e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output'
for(let n of R(I))if(n.endsWith('.in')){let l=F(I+'/'+n,'utf8').trim().split('\n');W(O+'/'+n.slice(0,-3)+'.out',l.slice(1,+l[0]+1).map(s=>s.replace(/(.)\1*/g,(m,c)=>m.length+c)).join('\n')+'\n')}
