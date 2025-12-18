import { readFileSync } from 'fs';

export function read(sep = '\n', day = process.env.DAY) {
  const file = readFileSync(`input${day}.txt`).toString();
  return file.split(sep).slice(0, -1);
}
