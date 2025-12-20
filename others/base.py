# lumina-blog-ai/others/base.py


import os
from typing import Dict, Any
from abc import ABC, abstractmethod

class ProjectGenerator(ABC):
    def __init__(self):
        pass 

    @abstractmethod
    def generate_project(
        self,
        current_path: str,
        structure: Dict[str, Any]
    ):
        """Recursively generates the directory and file structure."""
        pass