import { readFile } from "../utils/readFile.ts";
import process from "node:process";

const PATTERN = "roygbv";

const part1 = function(program: string) {
  let l = 0;
  for (let i = 0;  i< program.length; i++) {
    const currentIndex = PATTERN.indexOf(program[i]);
    const prevIndex    = 0 === i ? 0 : PATTERN.indexOf(program[i-1]);
    l += (currentIndex - prevIndex + PATTERN.length) % PATTERN.length || PATTERN.length;
  }

  return l;
}

const part2 = function(program: string[]) {
  const pattern = PATTERN.split('');
  const c       = pattern.shift();
  program.sort((a) => (a === c ? -1 : 1));

  while (pattern.length > 0) {
    const d = pattern.pop()
    program.sort((a) => (a === d ? -1 : 1));
  }

  return part1(program.reverse().join(''))
}

const input = readFile(process.cwd() + "/day002/input.txt").at(0) || '';

console.log('Day 002, test 1', part1('obbvb'));
console.log('Day 002, test 2', part1('roygbv'));
console.log('Day 002, test 3', part1('vbgyor'));
console.log('Day 002, test 4', part1('vvvvvv'));
console.log('Day 002, part 1', part1(input));

console.log('Day 002, test 5', part2('rybryb'.split('')));
console.log('Day 002, test 6', part2('vrvbvg'.split('')));
console.log('Day 002, test 7', part2('groovyyoyo'.split('')));
console.log('Day 002, test 8', part2('roygbvroygbvroygbv'.split('')));
console.log('Day 002, part 2', part2(input.split('')));