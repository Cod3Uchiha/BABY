import fs from "node:fs";
const config = JSON.parse(fs.readFileSync(new URL("./config.json", import.meta.url), "utf8"));
import { Learner } from "./src/learner.js";
import { loadMemory, saveMemory } from "./src/memory.js";

const memory = loadMemory();
const learner = new Learner(memory.learner, config.memory);
const [command = "status", ...args] = process.argv.slice(2);

function record(text, source = "human") {
  const clean = String(text).trim();
  if (!clean) throw new Error("Provide some text to learn from.");
  const result = learner.learn(clean, source);
  memory.experiences.push({
    text: clean,
    source,
    kind: "observation",
    createdAt: new Date().toISOString()
  });
  memory.learner = learner.export();
  saveMemory(memory, config.memory.maxExperiences);
  console.log("Learned from one observation:", result);
}

switch (command) {
  case "birth":
    console.log("BABY is ready.");
    console.log("Creator:", config.creator);
    console.log("Experiences:", learner.experiences);
    break;
  case "teach":
    record(args.join(" "), "human");
    break;
  case "observe":
    record(args.join(" "), "simulation");
    break;
  case "status":
    console.log(JSON.stringify({
      name: "BABY",
      creator: config.creator,
      experiences: learner.experiences,
      vocabularySize: Object.keys(learner.vocabulary).length,
      storedObservations: memory.experiences.length
    }, null, 2));
    break;
  case "concepts":
    console.log(JSON.stringify(learner.concepts(), null, 2));
    break;
  case "run": {
    const count = Math.max(1, Math.min(1000, Number(args[0]) || 10));
    const colors = ["red", "blue", "green", "yellow"];
    const actions = ["inspect", "touch", "taste", "combine"];
    for (let i = 0; i < count; i++) {
      const index = Math.floor(Math.random() * colors.length);
      record(`${colors[index]} object suggests ${actions[index]} action`, "simulation");
    }
    break;
  }
  default:
    console.log("Commands: birth | teach <text> | observe <text> | status | concepts | run <count>");
}
