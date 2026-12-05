const fs = require('fs');
const path = require('path');

// The joke: "optimized" because there is nothing left to optimize — zero rows load instantly.
const text = 'Good news: the database is now extremely well-optimized \u2014 it contains zero rows and loads instantly!\n';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text, 'utf8');
