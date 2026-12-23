import { readFile, writeFile } from 'node:fs/promises'

function passingNames(rows) {
  if (!Array.isArray(rows)) throw new Error('Expected an array')
  const names = []
  for (const row of rows) {
    if (typeof row?.name !== 'string' || !Number.isFinite(row.score)) {
      throw new Error('Invalid record')
    }
    if (row.score >= 50) names.push(row.name)
  }
  return names
}

try {
  const text = await readFile(process.argv[2] ?? 'scores.json', 'utf8')
  const names = passingNames(JSON.parse(text))
  await writeFile('passed.json', JSON.stringify(names, null, 2))
  console.log(names.length)
} catch (error) {
  console.error('Error:', error.message)
  process.exitCode = 1
}
