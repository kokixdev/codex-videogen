import timing from './charlie-timing.json';

export const duration = 34.6;
export const fps = 30;
export const W = 540;
export const H = 960;
const clamp = x => Math.min(1, Math.max(0, x));
const mix = (a, b, x) => a + (b - a) * x;
const smooth = x => clamp(x) ** 2 * (3 - 2 * clamp(x));

// Time, angle in degrees, horizontal span, and vertical camera target.
const shots = [
  [0, 53, 3.27, 0.89], [0.61, 36, 3.19, 1.08], [0.99, 9, 4.37, 1.04],
  [1.32, 9, 4.58, 1.04], [2.49, 43, 3.62, 1.02], [3.40, 73, 4.10, 1.28],
  [3.63, 115, 4.42, 1.28], [4.05, 157, 5.13, 1.15], [4.68, 149, 4.34, 1.12],
  [5.70, 154, 4.18, 1.1], [6.06, 174, 3.27, 0.95], [7.92, 188, 4.28, 1.07],
  [8.62, 182, 3.99, 1.13], [10.22, 177, 3.86, 1.16], [11.91, 160, 3.65, 1.13],
  [12.83, 153, 3.99, 1.16], [13.93, 139, 4.0, 1.15], [14.23, 89, 4.10, 1.20],
  [14.55, 30, 4.04, 1.20], [15.9, 26, 3.81, 1.14], [17.36, 49, 3.90, 1.16],
  [17.64, 90, 3.72, 1.13], [19.79, 90, 3.72, 1.13], [20.02, 148, 4.46, 1.10],
  [20.48, 166, 4.10, 1.09], [21.18, 180, 3.86, 1.08], [22.60, 163, 3.92, 1.12],
  [22.90, 115, 4.22, 1.21], [23.56, 100, 4.27, 1.18], [24.61, 82, 3.93, 1.12], [25.20, 78, 3.84, 1.12],
  [25.58, 24, 3.94, 1.10], [26.13, 23, 4.08, 1.11], [26.66, 18, 4.06, 1.12],
  [28.12, 9, 4.02, 1.08], [28.84, 34, 3.94, 1.08], [34.6, 34, 3.94, 1.08],
];

// Motion is keyed separately so caption and camera changes can cut across a rep.
const movement = [
  [0, 0.79], [0.27, 0.08], [0.66, 1], [0.91, 0.82], [1.20, 0.06],
  [2.50, 0.58], [2.69, 1], [2.86, 0.99], [3.15, 0.11], [3.56, 1],
  [3.92, 0.08], [4.10, 0.75], [4.27, 0.02], [4.62, 0.05], [4.89, 1],
  [5.12, 0.91], [5.42, 0.11], [5.66, 0.09], [5.94, 0.5], [6.13, 0.28],
  [6.52, 0.0], [7.18, 0.03], [7.46, 0.15], [7.66, 0.07], [8.17, 0.01],
  [8.51, 1], [8.98, 0.01], [9.37, 1], [9.69, 0.04], [10.0, 0.98],
  [10.41, 0.11], [10.83, 0.70], [11.10, 0.48], [11.44, 0.94], [11.76, 0.08],
  [12.14, 1], [12.61, 0.03], [13.09, 1], [13.61, 0.05], [14.08, 1],
  [14.69, 0.02], [15.09, 1], [15.55, 0.9], [16.28, 0.92], [16.62, 0.92],
  [17.34, 0.8], [17.64, 0.12], [17.91, 0.93], [18.13, 0.79], [18.42, 0.09],
  [18.75, 1], [19.17, 1], [19.73, 0.03], [19.94, 0.4], [20.22, 1],
  [20.74, 0.89], [21.19, 0.83], [21.66, 0.78], [22.36, 0.77], [22.65, 0.89],
  [22.97, 0.04], [23.37, 0.72], [23.76, 0.83], [24.1, 0.17], [24.50, 0.04],
  [24.86, 0.9], [25.25, 0.38], [25.63, 0.09], [25.97, 0.67], [26.23, 0.88],
  [26.61, 0.94], [27.06, 0.42], [27.54, 0.07], [28.01, 0.21],
  [28.43, 0.92], [28.85, 0.89], [34.6, 0.89],
];

function interval(keys, time) {
  const index = keys.findIndex(key => key[0] > time);
  if (index < 0) return [keys.at(-1), keys.at(-1), 0];
  const a = keys[Math.max(0, index - 1)];
  const b = keys[index];
  return [a, b, a === b ? 0 : (time - a[0]) / (b[0] - a[0])];
}
const captionWords = [[0, ''], ...timing.captions, [duration, '']];
const titles = [
  [0, ''], [0.86, '30 DAYS'], [3.5, 'DAY 1'], [6.32, 'DAY 2'],
  [8.24, 'WEEK 1'], [13.85, 'DAY 20'], [17.52, 'DAY 30'], [20.02, 'EASY'], [22.8, 'NEXT'],
];
const reps = [[3.38, 0], [4.13, 6], [4.35, 10], [6.31, 0], [8.96, 8],
  [9.60, 15], [14.51, 24], [17.55, 0], [17.74, 10], [18.25, 29], [18.64, 30],
  [20.60, 53], [21.03, 69], [21.58, 74], [21.94, 75]];

export function at(seconds) {
  const [earlier, later, fraction] = interval(timing.anchors, seconds);
  const time = mix(earlier[1], later[1], clamp(fraction));
  const [a, b, shot] = interval(shots, time);
  const [p, q, phase] = interval(movement, time);
  const [word, nextWord] = interval(captionWords, seconds);
  const [count, nextCount, countPhase] = interval(reps, time);
  const ramp = (time >= 3.97 && time < 4.36) || (time >= 8.60 && time < 9.60)
    || (time >= 17.55 && time < 18.64) || (time >= 20.18 && time < 21.94);
  let counter = count[1];
  if (ramp) counter = Math.round(mix(count[1], nextCount[1], clamp(countPhase)));
  const title = interval(titles, time)[0][1];
  const outro = smooth((time - 30.2) / 0.64);
  const tremor = time > 5.63 && time < 8.24
    ? (Math.sin(time * 66) * 0.016 + Math.sin(time * 31) * 0.009) : 0;
  return {
    time, angle: mix(a[1], b[1], smooth(shot)), width: mix(a[2], b[2], smooth(shot)),
    target: mix(a[3], b[3], smooth(shot)), y: mix(p[1], q[1], smooth(phase)),
    style: time >= 26.38 ? 'one-arm' : time >= 24.52 ? 'archer' : 'standard',
    shift: Math.sin((time - 24.60) * 4.4), tremor,
    counter: time >= 3.35 && time < 25.8 ? counter : null,
    caption: word[1], captionAge: seconds - word[0], captionLeft: nextWord[0] - seconds,
    title, grid: time >= 1.44 && time < 2.49, outro,
    progress: time < 8.24 ? 0 : time < 13.85 ? 0.208 : time < 17.52 ? 0.655 : 1,

  };
}
