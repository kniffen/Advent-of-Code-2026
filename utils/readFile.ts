import fs from 'node:fs';

export const readFile = function(path: string) {
  return fs.readFileSync(path, 'utf8').split('\n');
}