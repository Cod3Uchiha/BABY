import { tokenize } from "./tokenizer.js";

export class Learner {
  constructor(state = {}, config = {}) {
    this.config = config;
    this.vocabulary = state.vocabulary ?? {};
    this.pairs = state.pairs ?? {};
    this.experiences = state.experiences ?? 0;
  }

  learn(text, source = "human") {
    const words = [...new Set(tokenize(text, this.config.minWordLength ?? 2))];
    this.experiences += 1;

    for (const word of words) {
      this.vocabulary[word] = (this.vocabulary[word] ?? 0) + 1;
    }

    for (let i = 0; i < words.length; i++) {
      for (let j = i + 1; j < words.length; j++) {
        const key = [words[i], words[j]].sort().join("|");
        const pair = this.pairs[key] ?? { count: 0, sources: {} };
        pair.count += 1;
        pair.sources[source] = (pair.sources[source] ?? 0) + 1;
        this.pairs[key] = pair;
      }
    }

    this.trim();
    return { words: words.length, experience: this.experiences };
  }

  trim() {
    const maxVocab = this.config.maxVocabulary ?? 5000;
    const entries = Object.entries(this.vocabulary);
    if (entries.length > maxVocab) {
      entries.sort((a, b) => b[1] - a[1]);
      this.vocabulary = Object.fromEntries(entries.slice(0, maxVocab));
    }
  }

  concepts() {
    const threshold = this.config.relationshipThreshold ?? 3;
    return Object.entries(this.pairs)
      .filter(([, pair]) => pair.count >= threshold)
      .sort((a, b) => b[1].count - a[1].count)
      .slice(0, 30)
      .map(([key, pair]) => ({
        words: key.split("|"),
        evidenceCount: pair.count,
        status: "hypothesis",
        sources: pair.sources
      }));
  }

  topWords(limit = 20) {
    return Object.entries(this.vocabulary)
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([word, count]) => ({ word, count }));
  }

  export() {
    return {
      vocabulary: this.vocabulary,
      pairs: this.pairs,
      experiences: this.experiences
    };
  }
}
