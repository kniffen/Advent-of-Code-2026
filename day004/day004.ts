import { readFile } from "../utils/readFile.ts";
import process from "node:process";

const part1 = function(barcodes: string[]) {
  let count = 0;
  for (const barcode of barcodes) {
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
        count += i;
        break
      }
    }
  }

  return count
}

const part1Test = 
`rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`;

const input = readFile(process.cwd() + "/day004/input.txt");

console.log('Day 004, Test 1', part1(part1Test.split('\n')));
console.log('Day 004, Part 1', part1(input));