with open(r'C:\Users\myoun\Desktop\codex-videogen\remotion\src\LeonardoModelRankingVideo.tsx', 'r', encoding='utf-8') as f:
    code = f.read()

code = code.replace("import timingData from './leonardoRankingTiming.json';", "import timingData from './marlonStreamerTiming.json';")
code = code.replace("import captionsData from './leonardoRankingCaptions.json';", "import captionsData from './marlonStreamerCaptions.json';")
code = code.replace("export const LeonardoModelRankingVideo: React.FC = () => {", "export const MarlonStreamerRankingVideo: React.FC = () => {")
code = code.replace("leonardo-model-ranking/", "marlon-streamer-ranking/")
code = code.replace("const summaryStart = summaryScene?.startFrame ?? 2533;", "const summaryStart = summaryScene?.startFrame ?? 2587;")
code = code.replace("const ctaStart = ctaScene?.startFrame ?? 2761;", "const ctaStart = ctaScene?.startFrame ?? 2816;")

out_file = r'C:\Users\myoun\Desktop\codex-videogen\remotion\src\MarlonStreamerRankingVideo.tsx'
with open(out_file, 'w', encoding='utf-8') as f:
    f.write(code)

print('Created MarlonStreamerRankingVideo.tsx successfully!')
