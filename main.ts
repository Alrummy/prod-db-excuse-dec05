// The joke: the "extremely well-optimized" database has zero rows — so it loads instantly because nothing is left to load.
const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

// Angle: "well-optimized" is trivially true when the table is empty — nothing to scan, nothing to wait for.
const punchline = [
  'Good news: the database is now extremely well-optimized',
  '\u2014 it contains zero rows and loads instantly!',
].join(' ');

const targetDir = (process.env.MAKEFUN_OUTPUT_DIR || '').trim() || '/output';
const targetFile = join(targetDir, 'entry.txt');

mkdirSync(targetDir, { recursive: true });
writeFileSync(targetFile, `${punchline}\n`, 'utf8');
