// Settings for the Remotion Studio preview (`npm run studio`). The tools in tools/ pass their own options.
import { Config } from "@remotion/cli/config";

Config.setEntryPoint("src/index.js");
Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
