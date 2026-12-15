import{readdirSync as R,readFileSync as F,writeFileSync as W}from'fs'
let I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output'
for(let n of R(I))if(n.endsWith('.in')){let l=F(I+'/'+n,'utf8').trim().split('\n'),r=s=>s.replace(/(.)\1*/g,(m,c)=>m.length+c);W(O+'/'+n.slice(0,-3)+'.out',l.slice(1,+l[0]+1).map(r).join('\n')+'\n')}
