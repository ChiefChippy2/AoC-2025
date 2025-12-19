import { read } from "./readInput.js";

const inp = read();
// const inp = `123 328  51 64 
//  45 64  387 23 
//   6 98  215 314
// *   +   *   +  `.split('\n')

/**
 * @type {string[]} M2: string[]; M1: any[][]
 */
const operations = [];

// M1
// for (const line of inp) {
//   const row = line.trim().split(/\s+/);
//   row.forEach((x, i)=> {
//     if (operations[i]) operations[i].push(x);
//     else operations.push([x]);
//   })
// }


// let sum = 0;
// for (const op of operations) {
//   const numbers = op.slice(0, -1).map(Number);
//   const opType = op.at(-1);
//   const calculated = numbers.reduce((prev, curr)=> {
//     return opType === '+' ? prev + curr : prev * curr
//   }, opType === '+' ? 0 : 1);

//   sum += calculated
// }

// M2

for (const line of inp) {
  const chars = line.split('');
  chars.forEach((x, i)=> {
    if (operations[i]) operations[i] += x;
    else operations.push(x);
  })
}

let sum = 0;
const currOp = [];
let currSign = '+';
// Calculate last block
operations.push('   ');

for (const op of operations) {
  if (/^\s+$/.test(op)) {
    const calculated = currOp.reduce((prev, curr)=> {
      return currSign === '+' ? prev + curr : prev * curr
    }, currSign === '+' ? 0 : 1);
    sum += calculated;
    // console.log(calculated, currOp, currSign)
    currOp.splice(0);
    continue
  }
  const sign = op.at(-1);
  if (sign === '+' || sign === '*') currSign = sign;
  currOp.push(Number(op.replace(/[+*]/g, '')))
}

console.log(sum);
console.log('Max int check:', sum < Number.MAX_SAFE_INTEGER)
