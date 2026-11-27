import os
import sys
import json
import time

def main():
    print("=== Looksmaxxing Scheduled Asset Generator & Renderer ===")
    print(f"Start time: {time.strftime('%Y-%m-%d %H:%M:%S')}")
    
    # Paths
    base_dir = r"C:\Users\myoun\Desktop\codex-videogen"
    leo_dir = os.path.join(base_dir, "remotion", "public", "leonardo-model-ranking")
    marlon_dir = os.path.join(base_dir, "remotion", "public", "marlon-streamer-ranking")
    
    print(f"Target Leonardo directory: {leo_dir}")
    print(f"Target Marlon Streamer directory: {marlon_dir}")
    print("Ready to process generated assets upon quota release.")

if __name__ == "__main__":
    main()
