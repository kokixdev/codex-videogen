# Set up the local Motion Kit studio

Use Node.js 24, 22.13+, or 20.19+ as allowed by `studio/package.json`. Use Node already on the computer. If absent, get approval before installing an official release from [Node.js](https://nodejs.org/en/download).

From the Video Studio checkout, set `PROJECT` to a local project directory. Keep the bundled skill unmodified:

```sh
node .agents/skills/motion-kit/scripts/setup.mjs "$PROJECT"
```

By default this only copies the template and prepares `inputs/`, `work/` and `output/`. It preserves existing files. Keep private inputs, dependencies, and display copies out of Git. If dependencies aren't present, the approved first-time project-local bootstrap is:

```sh
node .agents/skills/motion-kit/scripts/setup.mjs "$PROJECT" --install
```

This runs the studio's exact package install, prepares the render browser, and produces `output/setup-check.jpg`. It can take roughly 1 GB including the render browser. Bootstrap may need network access to the official package registry and Remotion's browser download; the default render fonts use local fallbacks. No assistant subscription, connector, API key or extra paid service is needed for the eligible workflow.

Change into the project and run `node studio/tools/doctor.mjs` for a diagnostic after install. It can download Remotion's official render browser if missing. Check that `output/setup-check.jpg` shows the three flat example scenes and one 3D example. If 3D alone fails, see [the 3D guide](3d.md). Use the same `node` commands in Windows PowerShell. For organisations, consult [Remotion's licence](https://www.remotion.dev/docs/license/pricing); no purchase is part of the skill.
