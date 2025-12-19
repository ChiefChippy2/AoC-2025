import { read } from "./readInput.js";

const inp = read();
// const inp = `.......S.......
// ...............
// .......^.......
// ...............
// ......^.^......
// ...............
// .....^.^.^.....
// ...............
// ....^.^...^....
// ...............
// ...^.^...^.^...
// ...............
// ..^...^.....^..
// ...............
// .^.^.^.^.^...^.
// ...............`.split('\n');

const rows = [];

for (const line of inp) {
  const chars = line.split('');
  rows.push(chars);
}

// M1

let splitCount = 0;

// M2

for (let i = 1; i < rows.length; i++) {
  for (let j = 0; j < rows[0].length; j++) {
    if (rows[i][j] === '^' && rows[i-1][j] !== '.') {
      const parsed = (rows[i-1][j] === 'S' || rows[i-1][j] === '|' ? 1 : rows[i-1][j]);
      if (typeof rows[i][j-1] === 'number') rows[i][j-1] += parsed;
      else rows[i][j-1] = parsed;
      rows[i][j+1] = parsed;
      // M1
      // rows[i][j-1] = '|';
      // rows[i][j+1] = '|';
      // splitCount++;

      // M2
      // const toBeAdded = [];
      // paths.forEach((route)=>{
      //   const [lastI, lastJ] = route.at(-1);
      //   if (lastI === i-1 && lastJ == j) {
      //     route.push([i,j-1])
      //     toBeAdded.push([[i, j+1]])
      //   }        
      // });
    }
    else if (rows[i-1][j] === 'S' || rows[i-1][j] === '|' || typeof rows[i-1][j] === 'number') {
      const parsed = rows[i-1][j] === 'S' || rows[i-1][j] === '|' ? 1 : rows[i-1][j];
      if (typeof rows[i][j] === 'number') rows[i][j] += parsed;
      else rows[i][j] = parsed
    }
  }
}

// MAP
// console.log(rows.map(x=>x.join('')).join('\n'))

// M1
// console.log(splitCount);

// M2
const sum = rows.at(-1).reduce((prev, curr) => typeof curr === 'number' ? prev + curr : prev,0);
console.log(sum);
console.log('Max int check:', sum < Number.MAX_SAFE_INTEGER)