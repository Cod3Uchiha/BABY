# BABY v0.2 — Discovery

**Creator:** Cod3uchiha  
**Runtime:** Node.js 18+ (Termux, Linux, Windows)  
**Dependencies:** none

BABY is a small developmental-learning experiment. It starts with an empty vocabulary and builds simple word statistics and relationship hypotheses from experiences. It is not a pretrained language model or general intelligence.

## Termux installation

```sh
pkg update && pkg upgrade
pkg install nodejs
git clone https://github.com/Cod3Uchiha/BABY.git
cd BABY
npm start -- birth
npm start -- status
```

## Commands

```sh
npm start -- birth
npm start -- teach "an apple is a fruit"
npm start -- observe "an apple is red"
npm start -- status
npm start -- concepts
npm start -- run 20
npm test
```

Repeat observations with varied wording to help BABY detect recurring words and co-occurrence patterns. Relationship candidates are hypotheses, not verified facts.

## Storage and resources

- Persistent JSON memory: `data/memory.json`
- No GPU, API key, Python, or npm dependency required
- Small, bounded memory store; old experiences are capped by configuration
- Internet research is not enabled in this initial GitHub build. A safe public-web reader will be added only after redirect/IP protections and source controls are tested.

## Learning model and limitations

BABY tokenizes text, counts word frequency, records word co-occurrence, and proposes candidate relationships when words repeatedly appear together across separate experiences. This is statistical pattern discovery, not human-like comprehension. Human-provided text is stored as an observation with provenance. BABY does not autonomously execute downloaded code or perform external actions.

## License

MIT
