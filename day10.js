import { read } from "./readInput.js";

const inp = read();
// const inp = `[.##.] (3) (1,3) (2) (2,3) (0,2) (0,1) {3,5,4,7}
// [...#.] (0,2,3,4) (2,3) (0,4) (0,1,2) (1,2,3,4) {7,5,12,7,2}
// [.###.#] (0,1,2,3,4) (0,3,4) (0,1,2,4,5) (1,2) {10,11,11,5,10,5}`.split('\n');

const isArrEqual = (arrA, arrB) => arrA.every((x, i)=> x === arrB[i]);
const arrToInt = (arr) => arr.reduce((prev, curr)=> prev * 2 + curr, 0);

let totalRuns = 0;

for (const line of inp) {
  const [objectiveRaw, ...buttonsRaw] = line.split(' ');
  /**
   * @type {number[][]}
   */
  const buttonsAbs = buttonsRaw.slice(0, -1).map(x=> x.slice(1, -1).split(',').map(Number))
  const objective = objectiveRaw.slice(1, -1).split('').map(x=> x === '#' ? 1 : 0);
  const len = objective.length;

  const objectiveInt = arrToInt(objective);

  // Convert the buttons to go from right to left
  const buttons = buttonsAbs.map((button) => button.map((on) => len - 1 - on));

  const possibilities = new Set([arrToInt(Array(len).fill(0))]);

  let runs = 0;

  while (!possibilities.has(objectiveInt)) {
    const toBeAdded = [];
    possibilities.forEach((state)=>{
      buttons.forEach((button)=> {
        let newState = state;
        for (const on of button) newState ^= 2**on;
        toBeAdded.push(newState);
      })
    })
    for(const add of toBeAdded) possibilities.add(add);
    runs++;
  }
  totalRuns += runs;
}

console.log(totalRuns)

// M2 

totalRuns = 0;

const aggregate = [];

for (const line of inp) {
  console.log(line)
  const [_, ...buttonsRaw] = line.split(' ');
  /**
   * @type {number[][]}
   */
  const buttons = buttonsRaw.slice(0, -1).map(x=> x.slice(1, -1).split(',').map(Number))
  const objective = buttonsRaw.at(-1).slice(1, -1).split(',').map(Number);
  const len = objective.length;

  const matrix = [];
  for (let i = 0; i< len; i++) {
    const row = Array(buttons.length + 1).fill(0);
    row[row.length - 1] = objective[i]
    buttons.forEach((button, j) => button.includes(i) ? row[j]++ : 0);
    matrix.push(row)
  }

  const copiedMatrix = [...matrix.map(el => [...el])];
  aggregate.push(copiedMatrix)

  const rrefMatrix = rref(matrix);

  if (!rrefMatrix) console.log(copiedMatrix)
  else {
    console.log(rrefMatrix)
    const runs = rrefMatrix.reduce((prev, curr)=> curr.includes(1) ? curr.at(-1) + prev : prev, 0);
    // console.log(runs)
    totalRuns += runs;
  }
  
}
import {writeFileSync} from 'fs';
writeFileSync('export.json', JSON.stringify(aggregate))
console.log(totalRuns)

// Credits: https://github.com/the-grid/rref/blob/master/index.js - Code adapted
// RREF Calculation function
function round (A) {
    if (!A) { return A; }
    A.forEach(function (row) {
        row.forEach(function (col, i) {
            row[i] = Math.round(col);
        });
    });
    return A;
};
function rref (A) {
    let rows = A.length;
    let columns = A[0].length;
    
    let lead = 0;
    for (let k = 0; k < rows; k++) {
        if (columns <= lead) return;
        
        let i = k;
        while (A[i][lead] === 0) {
            i++;
            if (rows === i) {
                i = k;
                lead++;
                if (columns === lead) return round(A);
            }
        }
        let irow = A[i], krow = A[k];
        A[i] = krow, A[k] = irow;
         
        let val = A[k][lead];
        for (let j = 0; j < columns; j++) {
            A[k][j] /= val;
        }
         
        for (let i = 0; i < rows; i++) {
            if (i === k) continue;
            val = A[i][lead];
            for (let j = 0; j < columns; j++) {
                A[i][j] -= val * A[k][j];
            }
        }
        lead++;
    }
    return round(A);
};
// Test

// console.log(matrixEchReduction([
//   [2, 1, 0, 10],
//   [0, 5, 3, 5],
//   [0, 0, 1, 3]
// ]))

// // Buggy, simplified, recursive, but works for AoC day 10 part 2
// function matrixEchReduction(matrix) {
//   console.log(matrix)
//   const term0 = matrix[0][0];
//   const adjustedRow0 = matrix[0].map((x)=> x / term0);
//   if (matrix.length === 1 || matrix[0].length === 1) return [adjustedRow0, ...matrix.slice(1)];
//   const adjustedSubMatrix = matrix.slice(1).map((row)=> {
//     const factor = -row[0];
//     return row.map((x,i)=> x - factor * adjustedRow0[i])
//   });
//   adjustedSubMatrix.sort((a, b)=> a.findIndex((x)=> x!== 0) - b.findIndex((x)=> x!== 0));
//   const columnsToSkip = adjustedSubMatrix[0].findIndex((x) => x!== 0);
//   const processSubMatrix = matrixEchReduction(adjustedSubMatrix.map((row)=> row.slice(columnsToSkip)));
//   const reconstitutedSubMatrix = processSubMatrix.map(x=> [...Array(columnsToSkip).fill(0), ...x]);
//   // Correct the first row 
//   const nextPivot = reconstitutedSubMatrix[0].indexOf(1);
//   const reducedRow0 = adjustedRow0.map((num, i) => num - reconstitutedSubMatrix[0][i] * (adjustedRow0[nextPivot]))

//   const reconstitutedMatrix = [reducedRow0, ...reconstitutedSubMatrix];

//   return reconstitutedMatrix;
// }