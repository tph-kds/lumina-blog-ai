# lumina-blog-ai/others/generator.py

import os
from .base import ProjectGenerator

class LuminaBlogAIScaffolder(ProjectGenerator):
    def generate_project(self, current_path, structure):
        if not isinstance(structure, dict):
            return

        for key, value in structure.items():
            path = os.path.join(current_path, key)

            # Case 1: Directory
            if isinstance(value, dict):
                os.makedirs(path, exist_ok=True)
                print(f"📁 Directory ensured: {path}")
                self.generate_project(path, value)

            # Case 2: File with content
            elif isinstance(value, str):
                self._safe_write_file(path, value)

            # Case 3: Empty file
            elif value is None:
                self._safe_write_file(path, "")

    def _safe_write_file(self, file_path, content):
        os.makedirs(os.path.dirname(file_path), exist_ok=True)

        # File does not exist → create
        if not os.path.exists(file_path):
            with open(file_path, "w", encoding="utf-8") as f:
                f.write(content)
            print(f"📄 Created file: {file_path}")
            return

        # File exists but is empty or only (whitespace or \n\n)  → write
        if os.path.exists(file_path) and (os.path.getsize(file_path) == 0 or open(file_path, "r", encoding="utf-8").read().strip() == ""):
            with open(file_path, "w", encoding="utf-8") as f:
                f.write(content)
            print(f"✏️  Filled empty file: {file_path}")
            return

        # File exists and has content → skip
        print(f"⏭️  Skipped existing file (has content): {file_path}")
