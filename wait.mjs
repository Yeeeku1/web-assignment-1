function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

const raw = process.argv[2]
const ms = Number(raw)
if (!raw?.trim() || !Number.isInteger(ms) || ms < 0 || ms > 5000) {
  console.log('Invalid input')
} else {
  console.log('Start')
  await delay(ms)
  console.log('Done')
}
