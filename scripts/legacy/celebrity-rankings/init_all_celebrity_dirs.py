import os

base_dir = r"C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\glowup-rank"

celebrities = [
    ("video 4 - tom cruise", "tom-cruise", "Tom Cruise"),
    ("video 5 - angelina jolie", "angelina-jolie", "Angelina Jolie"),
    ("video 6 - patrick bateman", "patrick-bateman", "Patrick Bateman"),
    ("video 7 - tony stark", "tony-stark", "Tony Stark"),
    ("video 8 - captain america", "captain-america", "Captain America"),
    ("video 9 - thor", "thor", "Thor"),
    ("video 10 - black widow", "black-widow", "Black Widow"),
    ("video 11 - spider man", "spider-man", "Spider-Man"),
    ("video 12 - thomas shelby", "thomas-shelby", "Thomas Shelby"),
    ("video 13 - superman", "superman", "Superman"),
]

for folder_name, slug, name in celebrities:
    folder_path = os.path.join(base_dir, folder_name)
    assets_path = os.path.join(folder_path, "assets")
    stills_path = os.path.join(assets_path, "stills")
    os.makedirs(stills_path, exist_ok=True)
    print(f"Ensured structure: {folder_path}")

print("All celebrity archive directories initialized!")
