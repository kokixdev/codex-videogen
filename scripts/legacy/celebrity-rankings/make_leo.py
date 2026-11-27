with open(r'C:\Users\myoun\Desktop\codex-videogen\remotion\src\JohnModelRankingVideo.tsx', 'r', encoding='utf-8') as f:
    code = f.read()

code = code.replace("import timingData from './johnRankingTiming.json';", "import timingData from './leonardoRankingTiming.json';")
code = code.replace("import captionsData from './johnRankingCaptions.json';", "import captionsData from './leonardoRankingCaptions.json';")
code = code.replace("export const JohnModelRankingVideo: React.FC = () => {", "export const LeonardoModelRankingVideo: React.FC = () => {")
code = code.replace("john-model-ranking/", "leonardo-model-ranking/")

out_file = r'C:\Users\myoun\Desktop\codex-videogen\remotion\src\LeonardoModelRankingVideo.tsx'
with open(out_file, 'w', encoding='utf-8') as f:
    f.write(code)

print('Created LeonardoModelRankingVideo.tsx successfully!')
