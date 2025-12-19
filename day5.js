import { read } from "./readInput.js";

const inp = read();
// const inp = `3-5
// 10-14
// 16-20
// 12-18

// 1
// 5
// 8
// 11
// 17
// 32`.split('\n');

// TBD: sort the ranges?
const ranges = [];
let mode = 'RANGE';

// M1
let fresh = 0;

for (const line of inp) {
  if (line === '') mode = 'CHECK';
  else if (mode === 'RANGE') ranges.push(line.split('-').map(Number))
  else {
    const id = Number(line);
    for (const [low, high] of ranges) {
      if (id >= low && id <= high) {
        fresh++
        break
      }
    }
  }
}

// M2

for (const line of inp) {
  if (line === '') break;
  ranges.push(line.split('-').map(Number));
}

const sortedRanges = ranges.sort(([aL, aH], [bL, bH])=> aL - bL);

// Remove overlaps:
let overlaps = 1;
while (overlaps > 0) {
  overlaps = 0;
  for (let i = 1; i < sortedRanges.length; i++) {
    if (sortedRanges[i][0] <= sortedRanges[i-1][1]) {
      const [_, newHigh] = sortedRanges.splice(i, 1)[0];
      sortedRanges[i-1][1] = Math.max(newHigh, sortedRanges[i-1][1]);
      i--
    }
  }
}

let freshCount = 0;
for (const [low, high] of sortedRanges) {
  freshCount += (high - low + 1)
}

console.log(freshCount);
console.log('Max Int check:', freshCount < Number.MAX_SAFE_INTEGER)