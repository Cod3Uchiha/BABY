const STOP_WORDS = new Set([
  "the", "and", "for", "that", "with", "this", "from", "are", "was",
  "were", "you", "your", "have", "has", "had", "but", "not", "what",
  "when", "where", "who", "how", "why", "into", "its", "their"
]);

export function tokenize(input, minLength = 2) {
  return String(input)
    .toLowerCase()
    .normalize("NFKC")
    .match(/[\\p{L}\\p{N}']+/gu) ?? []
    .filter(word => word.length >= minLength && !STOP_WORDS.has(word));
}
