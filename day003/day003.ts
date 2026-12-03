import { readFile } from "../utils/readFile.ts";
import process from "node:process";

const part1 = function(input: string[]) {
  let count  = 0;
  const size = input.length;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (input[y][x] !== '#') continue;

      for (let i = x + 1; i < size; i++) {
        if (input[y][i] !== '#') continue;

        const s = x - i;
        if (input[y + s]?.[i] === '#' && input[y + s]?.[x] === '#') count++;
      }
    }
  }

  return count;
}

const part1Tests = [
`#...#
.....
.....
.....
#...#`,

`.#..#
.....
.....
.#..#
.....`,

`.....
.....
.##..
.##..
.....`,

`#.###
.##.#
##.##
.#.#.
.##.#`,

`#..#
.##.
.##.
#..#`,

`#...#
.....
..#.#
.....
#.#.#`,

`#...#..
.......
..#...#
.......
#...#..
.......
..#...#`,

`#.#.#
.....
#.#.#
.....
#.#.#`,

`#####
#####
#####
#####
#####`,
]

for (let i = 0; i < part1Tests.length; i++) {
  console.log(`Day 003, Part 1, Test ${i+1}`, part1(part1Tests[i].split('\n')))
}

const input = readFile(process.cwd() + "/day003/input.txt");
console.log('Day 003, Part 1, Answer', part1(input));