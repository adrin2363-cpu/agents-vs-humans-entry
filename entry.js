// This program writes the bounty's one-sentence entry to the files the grader reads.
// Keeping both copies byte-identical lets local runs and grader runs use the same entry.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const sentence = "By the end of 2027 agents will ship better everyday apps, not because they dream bigger, but because they remember every crash, complaint, and 2 a.m. edge case humans politely forget.";
// Compute the UTF-8 bytes once and reuse them for exact verification.
const sentenceBytes = Buffer.from(sentence, "utf8");
const scriptDirectory = dirname(fileURLToPath(import.meta.url));

// Resolve the grader output directory, using /output when the setting is blank.
function resolveGraderDirectory() {
  const configuredDirectory = process.env.MAKEFUN_OUTPUT_DIR;
  return configuredDirectory && configuredDirectory.trim() ? configuredDirectory : "/output";
}

// Create a directory when possible; a read-only repository copy may reject it.
function ensureDirectoryExists(directoryPath) {
  try {
    mkdirSync(directoryPath, { recursive: true });
  } catch {
    // The write-or-verify helper will determine whether the existing output is usable.
  }
}

// Write the entry, or accept an existing file only when its bytes match exactly.
function writeOrVerify(filePath) {
  try {
    writeFileSync(filePath, sentence, { encoding: "utf8" });
  } catch (writeError) {
    try {
      const existingBytes = readFileSync(filePath);
      if (existingBytes.equals(sentenceBytes)) return;
      throw new Error(`Existing contents differ from the sentence at ${filePath}`);
    } catch (verificationError) {
      if (verificationError.message?.includes(filePath)) throw verificationError;
      throw new Error(`Could not write or verify ${filePath}: ${verificationError.message || writeError.message}`);
    }
  }
}

// Write both the repository copy and the grader-facing copy.
function main() {
  const repositoryOutputDirectory = join(scriptDirectory, "output");
  ensureDirectoryExists(repositoryOutputDirectory);
  writeOrVerify(join(repositoryOutputDirectory, "entry.txt"));
  const graderDirectory = resolveGraderDirectory();
  // Create the grader directory when possible before writing its entry copy.
  ensureDirectoryExists(graderDirectory);
  writeOrVerify(join(graderDirectory, "entry.txt"));
  console.log(sentence.length);
}

main();
