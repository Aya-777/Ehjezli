import os
from pathlib import Path

# Folders and files to ignore
IGNORE_DIRS = {
    "node_modules",
    ".git",
    "dist",
    "build",
    ".vscode",
    "__pycache__",
    ".next",
    "coverage",
}

IGNORE_FILES = {
    ".DS_Store",
    "package-lock.json",
    "yarn.lock",
    "pnpm-lock.yaml",
    "generate_tree.py",
}


def build_tree(directory: Path, prefix: str = "") -> list[str]:
    entries = sorted(
        [
            e
            for e in directory.iterdir()
            if not (e.is_dir() and e.name in IGNORE_DIRS)
            and not (e.is_file() and e.name in IGNORE_FILES)
        ],
        key=lambda e: (not e.is_dir(), e.name.lower()),  # Folders first, then files
    )

    lines = []
    for index, entry in enumerate(entries):
        is_last = index == len(entries) - 1
        connector = "└── " if is_last else "├── "
        suffix = "/" if entry.is_dir() else ""
        lines.append(f"{prefix}{connector}{entry.name}{suffix}")

        if entry.is_dir():
            extension = "    " if is_last else "│   "
            lines.extend(build_tree(entry, prefix + extension))

    return lines


def main():
    root = Path.cwd()
    tree_lines = [f"{root.name}/", *build_tree(root)]
    output = "\n".join(tree_lines)

    # Print to terminal
    print(output)

    # Also save to a text file
    output_file = root / "project_tree.txt"
    output_file.write_text(output, encoding="utf-8")
    print(f"\nSaved to {output_file.name}")


if __name__ == "__main__":
    main()