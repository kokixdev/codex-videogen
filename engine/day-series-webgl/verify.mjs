import { execFileSync, spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ffmpeg = process.env.FFMPEG ?? "ffmpeg";
const ffprobe = process.env.FFPROBE ?? "ffprobe";
const int = (value, label) => {
  if (!/^-?\d+$/.test(String(value))) throw new Error(`Missing or invalid ${label}.`);
  return BigInt(value);
};
const ratio = (value, label) => {
  const match = /^(\d+)\/(\d+)$/.exec(value);
  if (!match || !Number(match[1]) || !Number(match[2])) throw new Error(`Invalid ${label}: ${value}.`);
  return [BigInt(match[1]), BigInt(match[2])];
};
function probe(file, args) {
  return JSON.parse(execFileSync(ffprobe, ["-v", "error", ...args, "-of", "json", resolve(file)],
    { encoding: "utf8", maxBuffer: 16 * 1024 * 1024 }));
}
function decode(file) {
  execFileSync(ffmpeg, ["-nostdin", "-v", "error", "-xerror", "-i", resolve(file),
    "-map", "0:v:0", "-map", "0:a:0?", "-f", "null", "-"], { stdio: ["ignore", "ignore", "pipe"] });
}

export function measureLoudness(file) {
  const run = spawnSync(ffmpeg, ["-nostdin", "-hide_banner", "-i", resolve(file), "-map", "0:a:0",
    "-af", "loudnorm=I=-18:TP=-1.5:LRA=9:print_format=json", "-f", "null", "-"],
  { encoding: "utf8", maxBuffer: 2 * 1024 * 1024 });
  if (run.status !== 0) throw new Error(`Could not measure audio: ${run.stderr || run.error}`);
  const match = /\{\s*"input_i"[\s\S]*?\}/.exec(run.stderr);
  if (!match) throw new Error("Missing measured loudness report.");
  const values = JSON.parse(match[0]);
  const integratedLUFS = Number(values.input_i);
  const truePeakDbTP = Number(values.input_tp);
  if (!Number.isFinite(integratedLUFS) || !Number.isFinite(truePeakDbTP)) {
    throw new Error("Silent or unmeasurable audio.");
  }
  return { integratedLUFS, truePeakDbTP };
}

export function verifyMedia(file, { frames, fps = 60, width, height, audio = true, fullDecode = true }) {
  if (![frames, fps, width, height].every(x => Number.isSafeInteger(x) && x > 0)) {
    throw new Error("Expected positive integer frame count, fps, width, and height.");
  }
  const { streams } = probe(file, ["-show_streams"]);
  const video = streams.find(stream => stream.codec_type === "video");
  if (!video || video.width !== width || video.height !== height || video.codec_name !== "h264" ||
    video.pix_fmt !== "yuv420p" || streams.length !== (audio ? 2 : 1)) {
    throw new Error("Unexpected streams, dimensions, or video format; expected H.264 yuv420p.");
  }
  const [rateN, rateD] = ratio(video.avg_frame_rate, "video frame rate");
  const [tickN, tickD] = ratio(video.time_base, "video time base");
  if (rateN !== BigInt(fps) * rateD ||
    int(video.duration_ts, "video duration") * tickN * BigInt(fps) !== BigInt(frames) * tickD) {
    throw new Error("Video duration or frame rate does not match the frame plan.");
  }
  const { frames: decoded } = probe(file,
    ["-select_streams", "v:0", "-show_frames", "-show_entries", "frame=pts"]);
  if (decoded.length !== frames) throw new Error(`Expected ${frames} frames, decoded ${decoded.length}.`);
  decoded.forEach((frame, n) => {
    if (int(frame.pts, `frame ${n} PTS`) * BigInt(fps) * tickN !== BigInt(n) * tickD) {
      throw new Error(`Frame ${n} PTS is not exactly ${n}/${fps}.`);
    }
  });
  const report = { width, height, fps, decodedFrames: decoded.length, videoTimeBase: video.time_base };
  if (audio) {
    const stream = streams.find(item => item.codec_type === "audio");
    if (!stream || stream.codec_name !== "aac" || Number(stream.sample_rate) !== 48000 ||
      stream.channels !== 2 || int(stream.start_pts, "audio start") !== 0n) {
      throw new Error("Expected AAC stereo at 48 kHz starting at PTS zero.");
    }
    const [audioN, audioD] = ratio(stream.time_base, "audio time base");
    if (int(stream.duration_ts, "audio duration") * audioN * BigInt(fps) !== BigInt(frames) * audioD) {
      throw new Error("Presented audio duration does not match the exact video duration.");
    }
    report.audioSampleRate = 48000;
    report.audioChannels = 2;
    report.presentedAudioSamples = frames * 48000 / fps;
  }
  if (fullDecode) decode(file);
  return report;
}

export function aacPresentationSignature({ packets, streams }) {
  const stream = streams?.[0];
  if (stream?.codec_name !== "aac" || !stream.extradata_hash || !packets?.length ||
    packets.some(p => !p.data_hash || p.pts === undefined || p.dts === undefined || p.duration === undefined)) {
    throw new Error("Expected a complete timed AAC stream with decoder configuration.");
  }
  return [
    [stream.time_base, stream.start_pts, stream.duration_ts, stream.sample_rate, stream.channels,
      stream.channel_layout ?? null, stream.profile ?? null, stream.extradata_hash],
    packets.map(p => [
      p.pts, p.dts, p.duration, p.data_hash,
      (p.side_data_list ?? []).filter(data => data.side_data_type === "Skip Samples")
        .map(data => [data.skip_samples, data.discard_padding]),
    ]),
  ];
}

function aacSignature(file) {
  return aacPresentationSignature(probe(file, ["-select_streams", "a:0", "-show_streams", "-show_packets",
    "-show_data_hash", "sha256", "-show_entries",
    "stream=codec_name,time_base,start_pts,duration_ts,sample_rate,channels,channel_layout,profile,extradata_hash:" +
    "packet=pts,dts,duration,data_hash:packet_side_data=side_data_type,skip_samples,discard_padding"]));
}

export function verifyIdenticalAAC(file, approved) {
  const actual = aacSignature(file), expected = aacSignature(approved);
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error("AAC packet bytes, timing, or decoder configuration differs from the approved mix.");
  }
  return actual[1].length;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const [file, frames, width, height, flag, approved, ...rest] = process.argv.slice(2);
    if (!file || rest.length || (flag && (flag !== "--compare-aac" || !approved))) {
      throw new Error("Usage: npm run verify -- <mp4> <frames> <width> <height> [--compare-aac <approved-mp4>]");
    }
    const report = { ...verifyMedia(file, { frames: Number(frames), width: Number(width), height: Number(height) }), ...measureLoudness(file) };
    if (approved) report.identicalAacPackets = verifyIdenticalAAC(file, approved);
    console.log(JSON.stringify(report, null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
