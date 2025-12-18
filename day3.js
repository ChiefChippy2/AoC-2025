import { read } from "./readInput.js";

const inp = read();
// const inp = `987654321111111
// 811111111111119
// 234234234234278
// 818181911112111`.split('\n');
let sum = 0n;

// M1: LMAO look at M2

// for (const line of inp) {
//   const digits = line.split('').map(Number)
//   let maxDigit = Math.max(...digits);
//   if (digits.filter(x=> x === maxDigit).length >= 2) {
//     sum += (maxDigit * 11);
//   }
//   else {
//     let loc = digits.indexOf(maxDigit);
//     if (loc === digits.length - 1) {
//       const newArr = digits.filter(x=> x !== maxDigit);
//       maxDigit = Math.max(...newArr);
//       loc = digits.indexOf(maxDigit);
//     }
//     const subarr = digits.slice(loc+1);
//     const subMax = Math.max(...subarr);
//     if (maxDigit < 0 || subMax < 0) console.log(line)
//     sum += (subMax + maxDigit * 10)
//   }
// }

// M2 
for (const line of inp) {
  let digits = line.split('').map(Number);
  let finalNum = 0n;
  for (let i = 12; i > 0; i--) {
    let maxD = findMax(digits, i);
    digits = digits.slice(digits.indexOf(maxD)+1);
    finalNum = finalNum * 10n + BigInt(maxD);
  }
  // console.log(line, finalNum)
  sum += finalNum
}

console.log(sum);

function findMax(arr, leftSpace = 12) {
  return Math.max(...(leftSpace > 1 ? arr.slice(0, -(leftSpace - 1)) : arr))
}
