import { read } from "./readInput.js";

const inp = read();
// const inp = `L68
// L30
// R48
// L5
// R60
// L55
// L1
// L99
// R14
// L82`.split('\n');

let zeroCount = 0;
let currPos = 50;

for (const line of inp) {
  const direction = line.at(0);
  let number = Number(line.slice(1));
  // M2 
  if (currPos === 0 && direction === 'L') zeroCount--;


  // M2
  // Check for 100+ rots
  const suppRots = Math.floor(number / 100);
  number %= 100;
  zeroCount += suppRots;
  
  
  currPos += (direction === 'L' ? -1 : 1) * number;

  // M1
  // currPos %= 100;
  // if (currPos === 0) zeroCount++

  // M2 
  if (currPos >= 100 || currPos <= 0) zeroCount++;
  currPos %= 100;
  if (currPos < 0) currPos += 100;

  console.log(line, currPos, zeroCount)

}

console.log(zeroCount)