# lumina-blog-ai/others/main.py
import os
import yaml
from .base import ProjectGenerator
from .generator import LuminaBlogAIScaffolder


def run_generator():
    # Load the YAML
    yaml_path = os.path.join(os.path.dirname(__file__), 'structure_project.yaml')
    try:
        with open(yaml_path, 'r', encoding='utf-8') as f:
            config = yaml.safe_load(f)
    except FileNotFoundError:
        print(f"❌ Error: {yaml_path} not found.")
        return

    # Root is one level up from 'others'
    root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
    
    scaffolder = LuminaBlogAIScaffolder()
    print(f"🚀 Building {config.get('project_name', 'LuminaBlog AI')}...")
    scaffolder.generate_project(root_dir, config['root_structure'])
    print("\n✨ Generation Successful! Ready for production engineering.")

if __name__ == "__main__":
    run_generator()