import { readFile } from 'node:fs/promises'

const examples = [
  ['Sum', 'sum', '2', '-3', '4.5'],
  ['Invalid number', 'sum', '2', 'x'],
  ['Word count', 'main', 'Node   is fun'],
  ['Passing students', 'pass', 'scores.json'],
  ['One-second delay', 'wait', '1000']
]

const original = process.argv
try {
  for (const [title, file, ...args] of examples) {
    console.log('\n' + title)
    console.log('$ node ' + file + '.mjs ' + args.map(a => a.includes(' ') ? '"' + a + '"' : a).join(' '))
    process.argv = [original[0], file + '.mjs', ...args]
    await import('./' + file + '.mjs?demo=' + encodeURIComponent(title))
    if (file === 'pass') console.log(await readFile('passed.json', 'utf8'))
  }
} finally {
  process.argv = original
}
