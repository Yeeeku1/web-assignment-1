# Assignment 1 · Node.js Fundamentals

Four practice exercises for Web Technologies 2. Run **npm start** in this directory to see all four examples and one invalid input. No dependencies are required. Tested on Node.js 24.

| Topic | Run individually | Expected output |
| --- | --- | --- |
| Command-line arguments | `node sum.mjs 2 -3 4.5` | 3.5 |
| Input validation | `node sum.mjs 2 x` | Invalid input |
| ES modules | `node main.mjs "Node   is fun"` | 3 |
| JSON file I/O | `node pass.mjs` | 2 |
| Promises and timers | `node wait.mjs 1000` | Start, then Done after about one second |

## What to inspect

- [Sum](sum.mjs) rejects blank and non-finite inputs before adding the converted numbers.
- [Main](main.mjs) imports [countWords](words.mjs). Quotes keep the sentence in one argument.
- [Passing students](pass.mjs) reads [scores.json](scores.json) and overwrites **passed.json** with `["Dana", "Max"]`. A score of 50 qualifies. Try `node pass.mjs missing.json` to see the read error.
- [Delay](wait.mjs) accepts whole milliseconds from 0 through 5000. Try `node wait.mjs -1` to see validation.

The [demo runner](demo.mjs) supplies sample arguments to each script in turn. Each exercise also runs independently.
