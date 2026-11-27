---
name: glowup-script-generator
description: Generates viral, savage, comedy-driven 30-day glow-up short-form video scripts (Marlon's 30-Day Ascendance) with millisecond kinetic captioning, active physical comedy directives, interactive cliffhanger voting, and Remotion scene structures.
---

# 🚀 30-Day Glow-Up Script Generator Skill

This skill automates and standardizes the creation of viral, retention-engineered scripts for **"30 Days to Ascend"**, starring **Marlon**, as he frantically attempts to transform from a neglected slob into an acceptable human being before his cousin's wedding.

---

## 🎭 The Narrative Bible & Universal Canon

> [!IMPORTANT]
> All video implementations and scene animations derived from these scripts MUST strictly execute the **4-Stage Production Pipeline** codified in [`glowup-animation-engine`](file:///C:/Users/myoun/Desktop/codex-videogen/.agents/skills/glowup-animation-engine/SKILL.md):
> 1. **Stage 1 (Environment):** Perfect the surroundings, 3-tier horizon, marble vanity counter, gooseneck faucet, soap, toothbrush cup, and under-sink plumbing before character action.
> 2. **Stage 2 (Character):** 3-joint FK arms (`ArticulatedArm.tsx`), volumetric cartoon knuckles, cylindrical gold bands (no floating blocks), tube socks stay on.
> 3. **Stage 3 (Kinematics):** Calibrated FK angles, continuous breathing loop, smooth gesture blending (zero snaps), active physical comedy every 3-4s.
> 4. **Stage 4 (Lighting & Cinematography):** 4-point lighting, atmospheric particles (stink clouds, Lissajous flies, celestial aura), continuous camera controller, muted render + FFmpeg audio muxing.

1. **Protagonist: Marlon**
   - **Name Rule:** Strictly **Marlon** (formerly Dale). NEVER use Dale in scripts, narration, TTS, or visual assets.
   - **Starting Point (Day 30):** 0% Glow-Up, chronic mouth-breather, unibrow that bridges continents, stiff crunchy shirts that stand on their own, toxic green stink cloud, 3 loyal pet flies, taped gold glasses bridge, yellow plaque teeth, dirty tube socks with brown patches.
   - **The Non-Negotiable Rule:** Marlon's dirty tube socks **ALWAYS STAY ON** (in the shower, under the towel, in bed). It is his emotional support filth.
   - **Progression:** +2% to +4% per episode. Every gain must feel physically traumatic, hilarious, and visually reflected in the HUD (`GLOW-UP: X%`).

2. **The Stakes: The Cousin's Wedding & Maya**
   - 30-day hard countdown to the wedding where Marlon is Best Man.
   - His lifelong unrequited high school crush, **Maya**, is Maid of Honor.
   - In every episode, Maya sends an innocently brutal, unhinged text message (e.g., *"Hey Marlon! The photographer asked if you could stand behind a bush or wear a paper bag? Super excited to see you though!!"*).

3. **Narrator Persona: The Cynical Deadpan Observer**
   - **Voice:** Fast, sarcastic, sharp British/American deadpan (Kokoro `am_adam` @ 1.14x speed).
   - **Gag Density:** Minimum 1 savage punchline every 3.5 to 4 seconds.
   - **Comedic Formula:**
     - *Visceral tactile imagery:* "Stiff as cardboard", "Squatter's rights in his armpits", "Fossilized Irish Spring".
     - *Absurd comparisons:* "Smelling like a medieval dungeon during a cholera outbreak", "Like holy water on a Victorian goblin".
     - *Backhanded praise:* "He's still a biological hazard, but now he's an aerodynamically scented hazard."

4. **Visual & UI Prohibitions:**
   - **NO Potential AI Scan:** NEVER include futuristic cyan/blue AI scanning lines, laser grids, or sci-fi analysis HUDs. The user strictly dislikes this aesthetic.
   - Keep HUD clean and game-styled:
     - `DAYS LEFT: XX`
     - `GLOW-UP: X%`
     - `XX DAYS TO THE WEDDING` (Top banner)

---

## 🎬 The 7-Beat Episode Structure (90–120 Seconds @ 30 FPS)

Every episode follows this exact pacing architecture:

```
[00:00 - 00:15] Beat 1: Audience Verdict & Opening Pop-in
                - Floating comment sticker pops in with spring bounce: "In Day X, you voted for Marlon to [Action]!"
                - Marlon looks up at the sticker in horror/dread.
                - Immediate opening punchline.

[00:15 - 00:40] Beat 2: Active Physical Comedy & Hesitation (NO STATIC DIALOGUE!)
                - Marlon CANNOT just stand there talking. He must execute rapid physical gags:
                  * Sniffing his own armpit with violent comedy recoil and gagging.
                  * Pinching his nose while his knees tremble.
                  * Swatting at buzzing flies with 2 distinct sweeping swooshes.
                  * Touching a disgusting prop (sticky curtain, crunchy shirt) with fingertip shivers.
                  * Glancing down at his dirty tube socks.

[00:40 - 01:05] Beat 3: The Artifact Roast
                - Inspection of the horrifying tools (e.g. 18-in-1 motor oil body wash, green fossil soap bar).
                - Visceral descriptions of the environment.

[01:05 - 01:30] Beat 4: The Climax / Exorcism
                - The traumatic action takes place (water hitting skin, unibrow plucking, gym disaster).
                - Extreme character reactions: mouth open in silent scream, shock eyes, spring unibrow jump.

[01:30 - 01:45] Beat 5: The Mirror Revelation & HUD Level-Up
                - Steam-wiped circular mirror reflection.
                - Level-up chime + HUD counter ticks up (+X% Glow-Up).
                - Sarcastic narrator compliment.

[01:45 - 01:55] Beat 6: Maya's Brutal Wake-Up Text
                - iOS notification chime.
                - Translucent dark glass text message drops from top with neon blue accents.
                - Marlon's cringe/disbelief reaction.

[01:55 - 02:00] Beat 7: Interactive Split-Screen Vote
                - Vertical split screen (Left Option vs Right Option).
                - Single punchy words (e.g. `PLUCK` vs `SHAVE`, `DEODORANT` vs `COLOGNE`).
                - Clear CTA: "Comment ONE WORD below. Highest voted action decides Day [X-1]."
```

---

## 📋 Kinetic Subtitles & Typography Rules
- Fast-paced 2–4 word subtitle chunks.
- Font: `Impact` or `Arial Black`, all caps, white text with `#000000` thick stroke (`8px`).
- Kinetic pop animation: `scale(spring(frame))` on every new word group.
- Color highlights:
  - **Yellow (`#FACC15`)**: Punchlines and comedy keywords.
  - **Red (`#EF4444`)**: Stink, pain, Maya's brutal roasts.
  - **Green (`#10B981`)**: Glow-up percentage and hygiene wins.

---

## 🔊 Sound Design Triggers
Every script must explicitly declare SFX cue points:
- `[SFX_NOTIF_POP]` - Opening comment sticker pop.
- `[SFX_DISGUST_GAG]` - Armpit sniff or gross realization.
- `[SFX_FLY_SWAT]` - Swoosh of Marlon's arm swatting flies.
- `[SFX_WATER_GUSH]` - Shower or splashing action.
- `[SFX_LEVEL_UP]` - Arcade retro level-up chime on HUD increase.
- `[SFX_TEXT_CHIME]` - Maya's text ping.
- `[SFX_VOTE_SWOOSH]` - End screen split-panel slam.

---

## 💾 Next-Day Continuity File Contract
At the conclusion of every episode script, generate the state JSON format:
```json
{
  "character": "Marlon",
  "episode": 2,
  "storyDay": 29,
  "title": "The Shower",
  "glowUpPercent": 3,
  "visualState": {
    "outfit": "towel",
    "socksOn": true,
    "skinTone": "#F5CCA6",
    "stinkCloudOpacity": 0.35,
    "flies": 1
  },
  "nextEpisodeRecommendations": {
    "day": 3,
    "storyDay": 28,
    "options": ["Option A", "Option B"]
  }
}
```
