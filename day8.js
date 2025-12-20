import { read } from "./readInput.js";

const inp = read();
// const inp = `162,817,812
// 57,618,57
// 906,360,560
// 592,479,940
// 352,342,300
// 466,668,158
// 542,29,236
// 431,825,988
// 739,650,466
// 52,470,668
// 216,146,977
// 819,987,18
// 117,168,530
// 805,96,715
// 346,949,466
// 970,615,88
// 941,993,340
// 862,61,35
// 984,92,344
// 425,690,689`.split('\n')

/**
 * @type {[number, number,number,number][]}
 */
const boxes = [];

let i = 0;
for (const line of inp) {
  const coords = line.split(',').map(Number);
  boxes.push([i++, ...coords]);
}

const distanceList = [];

for (const box of boxes) {
  boxes.forEach((friendBox, id) => {
    if (box[0] <= friendBox[0]) return;
    distanceList.push([box[0], friendBox[0], distance(box, friendBox)])
  })
}


// M1 
const iter = 1000;

const closestList = distanceList.sort((a, b)=>a.at(-1) - b.at(-1)) //.slice(0, iter);
// M2: lastIndex
let lastIndex = 0;
const pools = [];

for (let i = 0; i < closestList.length; i++) {
  // console.log(pools, pools[0]?.length)
  if (pools[0]?.length === boxes.length) {lastIndex = i - 1;break;}
  const [linka, linkb, dist] = closestList[i];
  const [existA, existB] = [pools.findIndex((pool) => pool.includes(linka)), pools.findIndex((pool) => pool.includes(linkb))];
  // Case scenario: nor a nor b present in pool: new pool
  if (existA === -1 && existB === -1) pools.push([linka, linkb]);
  // CS: a AND b present in pool: merge pools
  else if (existA !== -1 && existB !== -1) {
    // check if same pool
    if (existA === existB) continue
    pools[existA].push(...pools[existB]);
    pools.splice(existB, 1);
  }
  // CS: a present, b absent
  else if (existA !== -1) {
    pools[existA].push(linkb);
  }
  else if (existB  !== -1) {
    pools[existB].push(linka);
  }
  else console.error('This is impossible!')
}

const topCircuits = pools.map(x=> x.length).sort((a, b) => b - a).slice(0, 3)

// M1
// console.log(pools)
// console.log(topCircuits[0] * topCircuits[1] * topCircuits[2])

// M2
const ids = [distanceList[lastIndex][0], distanceList[lastIndex][1]]
const xs = ids.map(x=> boxes[x][1]);
console.log(xs[0] * xs[1]) //, i, xs[0], xs[1], pools)

function distance([_, ax, ay, az], [__, bx, by, bz]) {
  return (ax-bx) ** 2 + (ay - by) ** 2 + (az - bz) ** 2
}