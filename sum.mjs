function sum(args) {
  if (args.length === 0) return 'Invalid input'
  let total = 0
  for (const arg of args) {
    const n = Number(arg)
    if (!arg.trim() || !Number.isFinite(n)) return 'Invalid input'
    total += n
  }
  return total
}

console.log(sum(process.argv.slice(2)))
