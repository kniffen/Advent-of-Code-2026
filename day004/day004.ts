import { readFile } from "../utils/readFile.ts";
import process from "node:process";

const getMinSequenceLength = function(barcode: string): number {
  for (let i = 1; i <= barcode.length; i++) {
    const sequence: string[] = [];
    let isValid = true

    for (let j = 0; j < barcode.length; j++) {
      const c = barcode[j];
      if (c === '?') continue;

      const p = j % i;
      if (!sequence[p]) {
        sequence[p] = c;
        continue;
      }

      if (sequence[p] !== c) {
        isValid = false;
        break
      }
    }

    if (isValid) {
      return i;
    }
  }

  return 0;
}

const part1 = function(barcodes: string[]) {
  return barcodes.reduce((count, barcode) => count + getMinSequenceLength(barcode), 0)
}

const part2 = function(barcodes: string[]) {
  return getMinSequenceLength(barcodes.join(''));
}

const part1Test = 
`rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`;

const part2Test = 
`rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r`;

const input = readFile(process.cwd() + "/day004/input.txt");

console.log('Day 004, Test 1', part1(part1Test.split('\n')));
console.log('Day 004, Part 1', part1(input));

console.log('Day 004, Test 2', part2(part2Test.split('\n')));
console.log('Day 004, Part 2', part2(input));