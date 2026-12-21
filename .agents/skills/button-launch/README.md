# Button launch

An orange 3D button, rising charts and a moving photo wall in 25.7 seconds. This is unofficial, not affiliated with Content Rewards.

## First run
1. Use Node.js 22 or newer, FFmpeg with libx264 and ffprobe on PATH, and desktop Chrome or Edge. Set CHROME_PATH to the browser executable if needed. Rendering uses a temporary browser profile and a local loopback server. No npm packages required.
2. Extract the folder once into your project under .agents/skills/button-launch for Codex or .claude/skills/button-launch for Claude Code. Check that SKILL.md is directly inside button-launch. Open a new session in that project.
3. Ask "Use the button-launch skill to make the View Mint demo." Allow the local browser and encoder to run. Or run the following directly from the kit folder.

    node render.cjs demo.mp4

## Change the brand name and five captions
Ask "Use button-launch for North Star. Write the captions about tracking team projects. End with Try it today." Or copy demo.json to launch.json, change the text and run

    node render.cjs launch.mp4 launch.json

Use one or two brand words up to 12 characters total. Keep line1 and line2 under 32 characters each (7 and 6 words max). Use up to 9 words for wall, 8 for tagline and 5 for cta, each up to 54 characters. Use short Latin text and check the result. Pick a fresh filename each time.

You can change the brand name, two opening lines, photo wall caption, tagline and closing call to action. The words "is with" appear automatically before the brand name. The logo symbol, orange button, dashboard data, photos, scene order, timing and audio stay fixed. The kit cannot learn a channel style or edit footage from a script or voiceover. All figures are fictional. Do not present them as real results. This kit uses compressed Blender layers and an effects-only mix. The post may have a different soundtrack. See CREDITS.md.
