const fs = require('fs');
const path = require('path');

function loadWordleAnswers() {
  const wordlePath = path.resolve(__dirname, '../node_modules/wordle-words/index.mjs');
  let fileContents;
  try {
    fileContents = fs.readFileSync(wordlePath, 'utf8');
  } catch (error) {
    console.error('Failed to read wordle-words file. Run `npm install wordle-words` in your `server` directory.', error);
    process.exit(1);
  }
  const match = fileContents.match(/export const answers = \[(.*?)\];/s);
  if (!match) {
    console.error('Could not parse the wordle-words package.');
    process.exit(1);
  }
  const arrayBody = match[1].trim().replace(/,\s*$/, '');
  try {
    const parsed = JSON.parse(`[${arrayBody}]`);
    return parsed.filter((word) => word.length === 5);
  } catch (error) {
    console.error('Failed to parse words from the package.', error);
    process.exit(1);
  }
}

const words = loadWordleAnswers().map((w) => w.toUpperCase());
const prefixMap = new Map();

for (const word of words) {
  for (let i = 0; i <= 5; i++) {
    const prefix = word.slice(0, i);
    if (!prefixMap.has(prefix)) {
      prefixMap.set(prefix, []);
    }
    prefixMap.get(prefix).push(word);
  }
}

const squares = [];
const MAX_SQUARES = 200;

function search(square = []) {
  if (squares.length >= MAX_SQUARES) return;

  const depth = square.length;

  if (depth === 5) {
    squares.push([...square]);
    return;
  }

  const prefix = square.map((word) => word[depth]).join('');
  const candidates = prefixMap.get(prefix) || [];

  for (const nextWord of candidates) {
    if (square.includes(nextWord)) continue;
    square.push(nextWord);
    search(square);
    square.pop();
  }
}

for (const word of words) {
  search([word]);
  if (squares.length >= MAX_SQUARES) break;
}

console.log(JSON.stringify(squares, null, 2));