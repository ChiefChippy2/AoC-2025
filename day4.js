import { read } from "./readInput.js";

const inp = read();
// const inp = `..@@.@@@@.
// @@@.@.@.@@
// @@@@@.@.@@
// @.@@@@..@.
// @@.@@@@.@@
// .@@@@@@@.@
// .@.@.@.@@@
// @.@@@.@@@@
// .@@@@@@@@.
// @.@.@@@.@.`.split('\n');

const map = [];

for (const line of inp) {
  map.push(line.split('').map(x=>x === '@'));
}




let finalSum = 0;
const maxRuns = 100;
let runs = 0;
let sum = 1;

while (sum !== 0 && runs < maxRuns) {
  
  runs++;
  sum = 0;

  let i = 0;
  const coords = [];
  for (const row of map) {
    let j = 0;
    for (const el of row) {
      if (el) {
        let neighbors = 0;
        // Adjacent positions:
        const pos = [[i-1, j-1], [i-1, j], [i-1, j+1], [i, j-1], [i, j+1], [i+1, j-1], [i+1, j], [i+1, j+1]];
        for (const [y,x] of pos) {
          if (map[y]?.[x]) neighbors += 1 
        }
        if (neighbors < 4) {
          sum += 1;
          coords.push([i, j])
        }
      }
      j += 1
    }
    i += 1
  }
  finalSum += sum;
  for (const [y, x] of coords) {
    // console.log(y, x)
    map[y][x] = false;
  }
  // M2: update map

}

if (runs >= maxRuns) console.error('While loop exceeded limit.')
console.log(finalSum)