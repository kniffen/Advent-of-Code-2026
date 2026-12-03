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

const part2 = function(input: string[]) {
  let count  = 0;
  const size = input.length;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (input[y][x] !== '#') continue;

      for (let y1 = y; y1 < size; y1++) {
        for (let x1 = x + 1; x1 < size; x1++) {
          if (input[y1][x1] !== '#') continue;

          const dY = y1 - y;
          const dX = x1 - x;
          if (
            input[y1 + dX]?.[x1 - dY] === '#' &&
            input[y  + dX]?.[x  - dY] === '#'
          ) {
            count++;
          }
        }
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
];

const part2Tests = [
`#...#
.....
.....
.....
#...#`,

`.#...
....#
.....
#....
...#.`,

`..#..
.....
#...#
.....
..#..`,

`....#..
.......
#......
.......
......#
.......
..#....`,

`#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`,

`..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`,

`#.###
.##.#
##.##
.#.#.
.##.#`,

`#######
#######
#######
#######
#######
#######
#######`,
]

for (let i = 0; i < part1Tests.length; i++) {
  console.log(`Day 003, Part 1, Test ${i+1}`, part1(part1Tests[i].split('\n')))
}

const input = readFile(process.cwd() + "/day003/input.txt");
console.log('Day 003, Part 1, Answer', part1(input));

for (let i = 0; i < part2Tests.length; i++) {
  console.log(`Day 003, Part 2, Test ${i+1}`, part2(part2Tests[i].split('\n')))
}

console.log('Day 003, Part 2, Answer', part2(input));
