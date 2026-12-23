export function countWords(text) {
  if (!text?.trim()) return 'Invalid input'
  return text.trim().split(/\s+/).length
}
