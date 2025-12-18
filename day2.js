import { read } from "./readInput.js";

const inp = read(',');
// const inp = '11-22,95-115,998-1012,1188511880-1188511890,222220-222224,1698522-1698528,446443-446449,38593856-38593862,565653-565659,824824821-824824827,2121212118-2121212124'.split(',');

let sum = 0;

for (const range of inp) {
  const [start, end] = range.split('-').map(Number);
  for (let i = start; i<= end; i++) {
    const str = i.toString();
    if (/^(.+)\1+$/.test(str)) sum += i
  }
}

console.log(sum);