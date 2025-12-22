import { read } from "./readInput.js";

const inp = read();
// const inp = `svr: aaa bbb
// aaa: fft
// fft: ccc
// bbb: tty
// tty: ccc
// ccc: ddd eee
// ddd: hub
// hub: fff
// eee: dac
// dac: fff
// fff: ggg hhh
// ggg: out
// hhh: out`.split('\n');

const nodes = {};

for (const line of inp) {
  const [from, to] = line.split(': ');
  nodes[from] = to.split(' ');
};

// Path finding ...

let paths = [['you']]; // M1 : 'you'
let success = 0;

// M1
let maxRuns = 2000;

// while (paths.length > 0 && --maxRuns > 0) {
//   let newPaths = [];
//   for (const path of paths) {
//     const routes = nodes[path.at(-1)];
//     for(const route of routes) {
//       if (route === 'out') success++
//       else if (!path.includes(route)) newPaths.push([...path, route]);
//     }
//   }
//   paths = newPaths;
// }

// if (maxRuns === 0) console.error(`Exceeded ${maxRuns} runs.`)

// console.log(success);

// M2:
const arraySum = (arr) => arr.reduce((prev, curr)=>prev + curr.count, 0)
let traversedNodes = [];
let nodeEvo = {'svr': [{
  count: 1,
  traversedDac: false,
  traversedFft: false,
}]};
success = 0;
maxRuns = 100;

while (Object.keys(nodeEvo).length > 0 && maxRuns-- > 0) {

  let newNodes = {};
  traversedNodes.push(...Object.keys(nodeEvo));
  for (const path in nodeEvo) {
    if (!Object.hasOwn(nodeEvo, path)) continue
    const cntInfo = nodeEvo[path];
    const routes = nodes[path];
    if (!routes) continue
    for(const route of routes) {
      if (!newNodes[route]) {
        newNodes[route] = [...cntInfo.map(x=> ({...x}))]
      } else {
        newNodes[route].push(...cntInfo.map(x=> ({...x})))
      }
      if (route === 'dac') newNodes[route].forEach(x=> x.traversedDac = true);
      if (route === 'fft') newNodes[route].forEach(x=> x.traversedFft = true);
      // Merge counts
      const totalNone = arraySum(newNodes[route].filter(x=> !x.traversedDac && !x.traversedFft));
      const totalTraversedDac = arraySum(newNodes[route].filter(x=> x.traversedDac && !x.traversedFft));
      const totalTraversedFft = arraySum(newNodes[route].filter(x=> !x.traversedDac && x.traversedFft));
      const totalTraversedBoth = arraySum(newNodes[route].filter(x=> x.traversedDac && x.traversedFft));
      newNodes[route] = [
        {
          count: totalNone,
          traversedDac: false,
          traversedFft: false,
        },
        {
          count: totalTraversedDac,
          traversedDac: true,
          traversedFft: false,
        },
        {
          count: totalTraversedFft,
          traversedDac: false,
          traversedFft: true,
        },
        {
          count: totalTraversedBoth,
          traversedDac: true,
          traversedFft: true,
        }
      ]
      // Im assuming this doesn't happen
      // else if (!traversedNodes.includes(route)) newPaths.push([...path, route]);
      // if (route === 'out') success+= totalTraversedBoth
    }
  }
  if (nodeEvo.out?.[3]?.count) {
    success += nodeEvo.out?.[3]?.count;
  }
  nodeEvo = newNodes;
}

if (maxRuns === 0) console.error(`Exceeded ${maxRuns} runs.`)

console.log(success);