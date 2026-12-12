"""Write the one-sentence entry to the locations read by the bounty grader."""
from pathlib import Path
import os

SENTENCE = "By the end of 2027 agents will ship better everyday apps, not because they dream bigger, but because they remember every crash, complaint, and 2 a.m. edge case humans politely forget."
# Compute the UTF-8 bytes once and reuse them for exact verification.
SENTENCE_BYTES = SENTENCE.encode("utf-8")


def resolve_grader_directory() -> Path:
    """Return the configured grader directory, defaulting to /output when blank."""
    configured_directory = os.environ.get("MAKEFUN_OUTPUT_DIR")
    if configured_directory and configured_directory.strip():
        return Path(configured_directory)
    return Path("/output")


def ensure_directory_exists(directory: Path) -> None:
    """Create a directory when possible, allowing read-only repository copies."""
    try:
        directory.mkdir(parents=True, exist_ok=True)
    except OSError:
        pass


def write_or_verify(file_path: Path) -> None:
    """Write the entry, or accept an existing file only when its bytes match."""
    expected_bytes = SENTENCE_BYTES
    try:
        file_path.write_bytes(expected_bytes)
    except OSError as write_error:
        try:
            existing_bytes = file_path.read_bytes()
        except OSError as read_error:
            raise OSError(
                f"Could not write or verify {file_path}: {read_error}"
            ) from write_error
        if existing_bytes == expected_bytes:
            return
        raise OSError(
            f"Could not write or verify {file_path}: existing contents differ"
        ) from write_error


def main() -> None:
    """Write both the repository copy and the grader-facing copy, then report length."""
    script_directory = Path(__file__).resolve().parent
    repository_output_directory = script_directory / "output"
    ensure_directory_exists(repository_output_directory)
    write_or_verify(repository_output_directory / "entry.txt")
    grader_directory = resolve_grader_directory()
    # Create the grader directory when possible before writing its entry copy.
    ensure_directory_exists(grader_directory)
    write_or_verify(grader_directory / "entry.txt")
    print(len(SENTENCE))


if __name__ == "__main__":
    main()
