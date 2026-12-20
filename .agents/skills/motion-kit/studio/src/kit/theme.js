// The look of every video in this studio. To match a brand, change the colours (hex codes), the font (fonts.js) and
// BRAND. Keep ONE accent colour: it is what the eye follows (highlights, active states, buttons).
export const THEME = {
  bg: "#F6F5F2", // page background (light scenes)
  surface: "#FFFFFF", // cards and panels
  ink: "#151515", // main text
  muted: "#6F6F6F", // secondary text, labels
  line: "#E3E1DC", // hairlines, empty tracks
  accent: "#FF5B2E", // the one highlight colour
  accentInk: "#FFFFFF", // text on the accent
  dark: "#151515", // dark scenes (end card)
  darkInk: "#F6F5F2", // text on dark scenes
  radius: 28, // card corners at 1080 px (scaled with the frame)
  shadow: "0 18px 50px rgba(0,0,0,0.10), 0 2px 8px rgba(0,0,0,0.06)",
};

// Placeholder brand for the end card. logo: a file in studio/public (e.g. "logo.png"), or null for a drawn mark.
export const BRAND = { name: "Your Brand", url: "yourbrand.com", cta: "Get started", logo: null };
