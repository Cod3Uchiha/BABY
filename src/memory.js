import fs from "node:fs";
import path from "node:path";

const DATA_DIR = path.resolve("data");
const MEMORY_FILE = path.join(DATA_DIR, "memory.json");

export function loadMemory() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(MEMORY_FILE)) {
    return { experiences: [], learner: {} };
  }
  try {
    return JSON.parse(fs.readFileSync(MEMORY_FILE, "utf8"));
  } catch {
    throw new Error("Memory file is invalid. Back it up before replacing it.");
  }
}

export function saveMemory(memory, maxExperiences = 3000) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  memory.experiences = memory.experiences.slice(-maxExperiences);
  const temporary = MEMORY_FILE + ".tmp";
  fs.writeFileSync(temporary, JSON.stringify(memory), "utf8");
  fs.renameSync(temporary, MEMORY_FILE);
}
