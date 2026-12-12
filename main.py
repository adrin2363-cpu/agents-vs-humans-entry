from pathlib import Path
import os

sentence = "By the end of 2027 agents will ship better everyday apps, not because they dream bigger, but because they remember every crash, complaint, and 2 a.m. edge case humans politely forget."
root = Path(__file__).resolve().parent
repository_output = root / "output"
try:
    repository_output.mkdir(parents=True, exist_ok=True)
except OSError:
    pass

def write_or_accept(path: Path) -> None:
    try:
        path.write_bytes(sentence.encode("utf-8"))
    except OSError as write_error:
        try:
            existing = path.read_bytes()
        except OSError as verification_error:
            raise OSError(f"Failed to write or verify {path}: {write_error}; verification read failed: {verification_error}") from write_error
        if existing == sentence.encode("utf-8"):
            return
        raise OSError(f"Failed to write or verify {path}: existing contents differ from the sentence") from write_error

grader_value = os.environ.get("MAKEFUN_OUTPUT_DIR")
grader_dir = Path(grader_value if grader_value and grader_value.strip() else "/output")
write_or_accept(repository_output / "entry.txt")
write_or_accept(grader_dir / "entry.txt")
print(len(sentence))
