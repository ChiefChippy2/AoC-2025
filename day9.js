import { read } from "./readInput.js";

const inp = read();
// const inp = `7,1
// 11,1
// 11,7
// 9,7
// 9,5
// 2,5
// 2,3
// 7,3`.split('\n');
const map = [];

for (const line of inp) {
  map.push(line.split(',').map(Number));
}


const [maxX, maxY] = [Math.max(...map.map(x=>x[0])), Math.max(...map.map(x=>x[1]))];

// console.log(maxX, maxY);

// Strategy: find point closest to (0, 0) and (max, max)

const distanceFromMax = ([x, y]) => (maxX - x) ** 2 + (maxY - y) ** 2
const distanceFromZero = ([x, y]) => (x) ** 2 + (y) ** 2

const sortedMax = map.sort((a, b) => distanceFromMax(a) - distanceFromMax(b));
const sortedMin = [...map].sort((a, b) => distanceFromZero(a) - distanceFromZero(b));

// Consider also point closest to (0, max) and (max, 0)

const distanceFromMax0 = ([x, y]) => (maxX - x) ** 2 + (y) ** 2
const distanceFrom0Max = ([x, y]) => (x) ** 2 + (maxY - y) ** 2

const sorted1 = [...map].sort((a, b) => distanceFromMax0(a) - distanceFromMax0(b));
const sorted2 = [...map].sort((a, b) => distanceFrom0Max(a) - distanceFrom0Max(b));

// M1
const rect = ([ax, ay], [bx, by]) => (Math.abs(ax - bx) + 1) * (Math.abs(ay - by) + 1)

console.log(Math.max(rect(sortedMax[0], sortedMin[0]), rect(sorted2[0], sorted1[0])))

// // M2 : see plot...
// // Strategy: check if the 2 resulting corners are "inside" of the shape 


// Direct rect: small small & big big
const isDirectRectInsideMap = ([ax, ay], [bx, by]) => {
  // LOOK AT THE PLOT BRO
  const specialCond = (by >= 48734 && ay >= 50058) || (by <= 48734 && ay <= 50058);
  return specialCond && map.some(([x, y])=> ax >= x && by <= y) && map.some(([x, y])=> bx <= x && ay >= y)
}

// INdirect: small big & big small
const isIndirectRectInsideMap = ([ax, ay], [bx, by]) => {
  const specialCond = (ay >= 48734 && by >= 50058) || (ay <= 48734 && by <= 50058);
  return specialCond && map.some(([x, y])=> ax >= x && by >= y) && map.some(([x, y])=> bx <= x && ay <= y)
}


let potArea = 0;
let maxCoords = [];
// Find fitting solution, if exists.
for (const cand of sortedMin) {
  const paired = sortedMax.find((pair)=> {
    return isDirectRectInsideMap(cand, pair);
  });
  if (paired) {
    // Unsuitable
    if (paired[1] < cand[1] || paired[0] < cand[0]) continue
    const area = rect(paired, cand);
    if (area > potArea) {potArea = area; maxCoords = [cand, paired]}
  }
}

for (const cand of sortedMax) {
  const paired = sortedMin.find((pair)=> {
    return isDirectRectInsideMap(pair, cand);
  });
  if (paired) {
    // Unsuitable
    if (paired[1] > cand[1] || paired[0] > cand[0]) continue
    const area = rect(cand, paired);
    if (area > potArea) {potArea = area; maxCoords = [cand, paired]}
  }
}

// potArea = 0;
// maxCoords = [];

for (const cand of sorted2) {
  const paired = sorted1.find((pair)=> {
    return isIndirectRectInsideMap(cand, pair);
  });
  if (paired) {
    // Unsuitable
    // if (paired[1] < cand[1] || paired[0] > cand[0]) continue
    const area = rect(paired, cand);
    if (area > potArea) {potArea = area; maxCoords = [cand, paired]}
  }
}

for (const cand of sorted1) {
  const paired = sorted2.find((pair)=> {
    return isIndirectRectInsideMap(pair, cand);
  });
  if (paired) {
    // Unsuitable
    if (paired[1] > cand[1] || paired[0] < cand[0]) continue
    const area = rect(cand, paired);
    if (area > potArea) {potArea = area; maxCoords = [cand, paired]}
  }
}

console.log(potArea)