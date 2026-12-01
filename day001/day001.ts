import { readFile } from "../utils/readFile.ts";
import process from "node:process";

const countInstances = function(input: number[]): [number, number][]{
  return [...input.reduce((m, n) => {
    m.set(n, (m.get(n) ?? 0) + 1);
    return m;
  }, new Map<number, number>)].sort((a, b) => b[1] - a[1])
}

const part1 = function(instances: [number, number][]): number {
  return instances.slice(0, 3).reduce((p, a) => p *  a[0], 1);
}

const part2 = function(instances: [number, number][]): number {
  return instances.reverse().slice(0, 3).reduce((p, a) => p *  a[0], 1);
}

const testInput = readFile(process.cwd() + "/day001/test.txt").map(Number);
const input     = readFile(process.cwd() + "/day001/input.txt").map(Number);

console.log('Day 001, test 1', part1(countInstances(testInput)));
console.log('Day 001, part 1', part1(countInstances(input)));

console.log('Day 001, test 2', part2(countInstances(testInput)));
console.log('Day 001, part 2', part2(countInstances(input)));