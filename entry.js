import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const sentence = "By the end of 2027 agents will ship better everyday apps, not because they dream bigger, but because they remember every crash, complaint, and 2 a.m. edge case humans politely forget.";
const root = dirname(fileURLToPath(import.meta.url));
const repositoryOutput = join(root, "output");
try { mkdirSync(repositoryOutput, { recursive: true }); } catch {}

function writeOrAccept(filePath) {
  try {
    writeFileSync(filePath, sentence, { encoding: "utf8" });
  } catch (writeError) {
    try {
      if (readFileSync(filePath).equals(Buffer.from(sentence, "utf8"))) return;
      throw new Error(`Failed to write or verify ${filePath}: existing contents differ from the sentence`);
    } catch (verificationError) {
      if (verificationError.message?.startsWith(`Failed to write or verify ${filePath}:`)) throw verificationError;
      throw new Error(`Failed to write or verify ${filePath}: ${writeError.message}; verification read failed: ${verificationError.message}`);
    }
  }
}

const graderValue = process.env.MAKEFUN_OUTPUT_DIR;
const graderDir = graderValue && graderValue.trim() ? graderValue : "/output";
writeOrAccept(join(repositoryOutput, "entry.txt"));
writeOrAccept(join(graderDir, "entry.txt"));
console.log(sentence.length);
