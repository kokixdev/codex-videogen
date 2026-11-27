const fs = require('fs');
const filePath = 'C:/Users/myoun/Desktop/codex-videogen/remotion/src/glowup30days/DeodorantScene.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// Find the start and end of sink_excavation mode in DeodorantScene.tsx
const startMarker = "{/* 6. MODE: 'sink_excavation' (Scene 3A Under-Sink Close-Up)  */}";
const endMarker = "{/* 7. MODE: 'old_spice_closeup' (Scene 3B Macro Relic Shot)   */}";

const startIndex = content.indexOf(startMarker);
const endIndex = content.indexOf(endMarker);

if (startIndex === -1 || endIndex === -1) {
  console.error('Could not find sink_excavation section in DeodorantScene.tsx');
  process.exit(1);
}

const newSinkExcavation = `{/* 6. MODE: 'sink_excavation' (Scene 3A Authentic Bathroom Vanity Sink & Open Under-Sink Plumbing)  */}
        {mode === 'sink_excavation' && (
          <g id="full-vanity-sink-excavation" transform="translate(140, 500)">
            {/* ------------------------------------------------------------- */}
            {/* A. FLOOR CONTACT SHADOW UNDER VANITY BASE                    */}
            {/* ------------------------------------------------------------- */}
            <ellipse cx="400" cy="935" rx="430" ry="32" fill="#000000" opacity="0.65" />

            {/* ------------------------------------------------------------- */}
            {/* B. UNDER-SINK CABINET FRAME (Rich Dark Mahogany)             */}
            {/* ------------------------------------------------------------- */}
            <rect x="0" y="0" width="800" height="920" rx="16" fill="url(#mahoganyGrad)" stroke="#170F0A" strokeWidth="8" />
            {/* Dark Mahogany Cabinet Interior Cavity */}
            <rect x="22" y="18" width="756" height="884" rx="10" fill="#120A05" />

            {/* Rear Cabinet Wall Shading */}
            <rect x="26" y="22" width="748" height="876" fill="#1A0D06" opacity="0.9" />

            {/* ------------------------------------------------------------- */}
            {/* C. SWUNG-OPEN DOUBLE CABINET DOORS (Wide Open Perspectives)   */}
            {/* ------------------------------------------------------------- */}
            {/* LEFT CABINET DOOR (Swung wide open to the left on brass hinges) */}
            <g id="left-open-cabinet-door">
              {/* Outer door slab angled in perspective */}
              <path d="M 0,0 L -140,-50 L -140,940 L 0,890 Z" fill="#2E170A" stroke="#170F0A" strokeWidth="6" />
              {/* Inner recessed shaker panel */}
              <path d="M -18,45 L -122,8 L -122,885 L -18,845 Z" fill="#1E0E06" stroke="#170F0A" strokeWidth="3" />
              {/* Polished Brass Pull Handle */}
              <rect x="-116" y="420" width="12" height="60" rx="4" fill="#FACC15" stroke="#78350F" strokeWidth="2" />
              <rect x="-114" y="426" width="8" height="20" rx="2" fill="#FEF08A" />
              {/* Heavy Duty Brass Door Hinges */}
              <rect x="-6" y="60" width="10" height="28" rx="2" fill="#EAB308" stroke="#78350F" strokeWidth="1.8" />
              <rect x="-6" y="790" width="10" height="28" rx="2" fill="#EAB308" stroke="#78350F" strokeWidth="1.8" />
            </g>

            {/* RIGHT CABINET DOOR (Swung wide open to the right on brass hinges) */}
            <g id="right-open-cabinet-door">
              {/* Outer door slab angled in perspective */}
              <path d="M 800,0 L 940,-50 L 940,940 L 800,890 Z" fill="#2E170A" stroke="#170F0A" strokeWidth="6" />
              {/* Inner recessed shaker panel */}
              <path d="M 818,45 L 922,8 L 922,885 L 818,845 Z" fill="#1E0E06" stroke="#170F0A" strokeWidth="3" />
              {/* Polished Brass Pull Handle */}
              <rect x="904" y="420" width="12" height="60" rx="4" fill="#FACC15" stroke="#78350F" strokeWidth="2" />
              <rect x="906" y="426" width="8" height="20" rx="2" fill="#FEF08A" />
              {/* Heavy Duty Brass Door Hinges */}
              <rect x="796" y="60" width="10" height="28" rx="2" fill="#EAB308" stroke="#78350F" strokeWidth="1.8" />
              <rect x="796" y="790" width="10" height="28" rx="2" fill="#EAB308" stroke="#78350F" strokeWidth="1.8" />
            </g>

            {/* ------------------------------------------------------------- */}
            {/* D. UNDER-SINK PLUMBING (Drain, P-Trap & Dual Supply Lines)    */}
            {/* ------------------------------------------------------------- */}
            {/* Hot & Cold Shutoff Angle Valves on Rear Wall */}
            {/* Hot Water Valve (Left) */}
            <g transform="translate(260, 360)">
              <circle cx="0" cy="0" r="16" fill="#64748B" stroke="#1E293B" strokeWidth="2.5" />
              <ellipse cx="0" cy="0" rx="14" ry="7" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2" />
              <text x="0" y="3" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold">H</text>
              {/* Braided flexible hose going up to faucet */}
              <path d="M 0,-16 C -10,-80 80,-140 100,-220" stroke="#94A3B8" strokeWidth="8" fill="none" strokeDasharray="4 2" />
            </g>
            {/* Cold Water Valve (Right) */}
            <g transform="translate(540, 360)">
              <circle cx="0" cy="0" r="16" fill="#64748B" stroke="#1E293B" strokeWidth="2.5" />
              <ellipse cx="0" cy="0" rx="14" ry="7" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2" />
              <text x="0" y="3" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold">C</text>
              {/* Braided flexible hose going up to faucet */}
              <path d="M 0,-16 C 10,-80 -80,-140 -100,-220" stroke="#94A3B8" strokeWidth="8" fill="none" strokeDasharray="4 2" />
            </g>

            {/* Chrome Drain Tailpiece Descending from Sink Basin Above */}
            <rect x="382" y="-40" width="36" height="210" fill="url(#chromeFixture)" stroke="#1E293B" strokeWidth="3" />
            {/* Upper slip nut ring */}
            <rect x="372" y="30" width="56" height="18" rx="4" fill="#64748B" stroke="#1E293B" strokeWidth="2.5" />
            {/* Lower compression nut */}
            <rect x="370" y="160" width="60" height="22" rx="4" fill="#64748B" stroke="#1E293B" strokeWidth="2.8" />

            {/* Chrome Curved P-Trap Pipe (U-bend and wall discharge pipe) */}
            <path
              d="M 400,180
                 L 400,290
                 C 400,380 290,380 290,290
                 C 290,220 200,220 160,220
                 L 26,220"
              stroke="url(#chromeFixture)"
              strokeWidth="38"
              fill="none"
              strokeLinecap="round"
            />
            {/* Chrome P-Trap Specular Reflection Line */}
            <path
              d="M 394,185
                 L 394,290
                 C 394,360 300,360 300,290
                 C 300,226 210,226 160,226
                 L 26,226"
              stroke="#FFFFFF"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
              opacity="0.8"
            />
            {/* Hex Cleanout Plug at bottom of U-bend */}
            <rect x="335" y="372" width="20" height="15" rx="3" fill="#475569" stroke="#1E293B" strokeWidth="2" />

            {/* ------------------------------------------------------------- */}
            {/* E. UNDER-SINK RELIC SHELF & DUSTY ACCUMULATION                */}
            {/* ------------------------------------------------------------- */}
            {/* Interior Wooden Shelf Slab */}
            <rect x="28" y="680" width="744" height="26" fill="#3B1E0D" stroke="#170F0A" strokeWidth="4" />
            <rect x="28" y="706" width="744" height="190" fill="#140A05" />

            {/* Cobwebs in Upper Corners and around pipe */}
            <path d="M 26,22 Q 95,45 130,150 M 26,75 Q 85,95 105,150" stroke="#94A3B8" strokeWidth="2.2" fill="none" opacity="0.4" />
            <path d="M 774,22 Q 705,45 670,150 M 774,75 Q 715,95 695,150" stroke="#94A3B8" strokeWidth="2.2" fill="none" opacity="0.4" />
            <path d="M 285,340 Q 240,360 220,400" stroke="#94A3B8" strokeWidth="1.8" fill="none" opacity="0.35" />

            {/* Relic 1: Moldy Yellow Cleaning Sponge from 2018 */}
            <g id="sponge-relic" transform="translate(140, 645)">
              <ellipse cx="0" cy="0" rx="55" ry="26" fill="#CA8A04" stroke="#713F12" strokeWidth="4" />
              <circle cx="-25" cy="-7" r="8" fill="#166534" />
              <circle cx="15" cy="5" r="9" fill="#166534" />
              <circle cx="-4" cy="9" r="6" fill="#166534" />
              <circle cx="30" cy="-4" r="5" fill="#166534" />
              <circle cx="5" cy="-22" r="2.5" fill="#1F2937" />
            </g>

            {/* Relic 2: Dusty Old Cleaner Spray Bottle (Yellowed Plastic) */}
            <g id="cleaner-bottle-relic" transform="translate(230, 580)">
              <rect x="-18" y="0" width="36" height="85" rx="8" fill="#FACC15" stroke="#713F12" strokeWidth="3" opacity="0.75" />
              <rect x="-10" y="-18" width="20" height="20" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
              <polygon points="0,-18 -26,-28 -22,-36 12,-32" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
              <rect x="-14" y="24" width="28" height="35" fill="#E2E8F0" opacity="0.8" />
              <line x1="-10" y1="36" x2="10" y2="36" stroke="#475569" strokeWidth="2" />
              <line x1="-10" y1="46" x2="6" y2="46" stroke="#475569" strokeWidth="2" />
            </g>

            {/* Relic 3: Rusty Heavy Pipe Wrench */}
            <g id="wrench-relic" transform="translate(660, 625) rotate(-35)">
              <rect x="-14" y="-70" width="28" height="140" rx="6" fill="#78350F" stroke="#451A03" strokeWidth="4" />
              <rect x="-24" y="-105" width="48" height="38" rx="6" fill="#92400E" stroke="#451A03" strokeWidth="3" />
              <rect x="-18" y="-95" width="16" height="20" fill="#1C1917" />
            </g>

            {/* ------------------------------------------------------------- */}
            {/* F. THE HERO RELIC: Ancient Obama-Era Old Spice Deodorant Stick */}
            {/* ------------------------------------------------------------- */}
            <g id="hero-old-spice-cabinet" transform="translate(420, 600)">
              {/* Radiating Celestial Relic Glow Halo */}
              <circle cx="0" cy="0" r="125" fill="url(#relicGlow)" />

              {/* Pulsing Aura Rings */}
              <circle
                cx="0"
                cy="0"
                r={95 + Math.sin(curFrame * 0.2) * 10}
                fill="none"
                stroke="#FDE047"
                strokeWidth="3"
                opacity={0.7 + Math.sin(curFrame * 0.2) * 0.3}
              />
              <circle
                cx="0"
                cy="0"
                r={120 + Math.sin(curFrame * 0.25 + 1) * 12}
                fill="none"
                stroke="#F59E0B"
                strokeWidth="2"
                opacity={0.5 + Math.sin(curFrame * 0.25) * 0.3}
              />

              {/* Blue Old Spice Deodorant Stick Body */}
              <rect x="-28" y="-30" width="56" height="92" rx="10" fill="url(#oldSpiceBody)" stroke="#0F172A" strokeWidth="4" />
              {/* Red Old Spice Center Band */}
              <rect x="-24" y="-12" width="48" height="28" rx="4" fill="#DC2626" />
              {/* White Old Spice Yacht Sail Logo */}
              <polygon points="-8,-4 4,-12 4,6" fill="#FFFFFF" opacity="0.95" />
              <rect x="-9,-12" width="18" height="3" fill="#FFFFFF" opacity="0.95" />

              {/* White Petrified Chalk Tip Protruding (Rock-Hard Petrified Drywall) */}
              <path d="M-22,-30 C-22,-52 22,-52 22,-30 Z" fill="url(#chalkStick)" stroke="#475569" strokeWidth="3.5" />
              {/* Petrified Surface Cracks */}
              <line x1="-10" y1="-42" x2="-3" y2="-36" stroke="#94A3B8" strokeWidth="2.5" />
              <line x1="6" y1="-45" x2="12" y2="-38" stroke="#94A3B8" strokeWidth="2.5" />

              {/* Bottom Turn Wheel Dial */}
              <rect x="-20" y="62" width="40" height="14" rx="3" fill="#0F172A" stroke="#1E293B" strokeWidth="2" />

              {/* Comic Golden Relic Light Beams */}
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((ang, aidx) => (
                <line
                  key={\`ray-\${aidx}\`}
                  x1={Math.cos((ang * Math.PI) / 180) * 60}
                  y1={Math.sin((ang * Math.PI) / 180) * 60}
                  x2={Math.cos((ang * Math.PI) / 180) * (95 + (aidx % 2 === 0 ? 25 : 10))}
                  y2={Math.sin((ang * Math.PI) / 180) * (95 + (aidx % 2 === 0 ? 25 : 10))}
                  stroke="#FDE047"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  opacity={0.85}
                />
              ))}

              {/* Floating Golden Dust Motes */}
              <circle cx="-50" cy="-65" r="4" fill="#FEF08A" opacity="0.9" />
              <circle cx="55" cy="-45" r="3" fill="#FEF08A" opacity="0.9" />
              <circle cx="-40" cy="50" r="3.5" fill="#FEF08A" opacity="0.9" />
              <circle cx="45" cy="40" r="2.5" fill="#FEF08A" opacity="0.9" />
            </g>

            {/* ------------------------------------------------------------- */}
            {/* G. LUXURY WHITE CARRARA MARBLE COUNTERTOP & SINK FIXTURES     */}
            {/* (Placed firmly ON TOP of the cabinet so it's unmistakably a sink) */}
            {/* ------------------------------------------------------------- */}
            {/* Marble Countertop Slab (Spans across cabinet top, y = -70 to 0) */}
            <rect x="-40" y="-75" width="880" height="80" rx="10" fill="url(#marbleCounter)" stroke="#475569" strokeWidth="5" />
            {/* High-Gloss Beveled Edge Specular Shine Line */}
            <line x1="-34" y1="-68" x2="834" y2="-68" stroke="#FFFFFF" strokeWidth="4" />
            <line x1="-34" y1="-3" x2="834" y2="-3" stroke="#CBD5E1" strokeWidth="2.5" />

            {/* Marble Mineral Veins */}
            <path d="M 40,-65 Q 120,-45 220,-60 Q 280,-70 340,-50" stroke="#94A3B8" strokeWidth="2" fill="none" opacity="0.6" />
            <path d="M 480,-55 Q 560,-70 660,-50 Q 740,-40 820,-60" stroke="#94A3B8" strokeWidth="2" fill="none" opacity="0.6" />

            {/* Porcelain Undermount Sink Basin (Visible on Top of Counter) */}
            <ellipse cx="400" cy="-40" rx="180" ry="32" fill="#F8FAFC" stroke="#64748B" strokeWidth="4" />
            <ellipse cx="400" cy="-35" rx="155" ry="24" fill="#E2E8F0" />
            {/* Chrome Pop-Up Drain Stopper */}
            <circle cx="400" cy="-30" r="14" fill="#94A3B8" stroke="#334155" strokeWidth="2.5" />
            <circle cx="400" cy="-30" r="8" fill="#F1F5F9" />

            {/* Chrome Gooseneck Swan Faucet */}
            <g id="chrome-faucet-assembly">
              {/* Faucet Base Flange */}
              <rect x="382" y="-95" width="36" height="20" rx="4" fill="#64748B" stroke="#1E293B" strokeWidth="3" />
              {/* Gooseneck Pipe curving up and forward over basin */}
              <path
                d="M 400,-95 L 400,-185 C 400,-235 465,-235 465,-180 L 465,-155"
                stroke="url(#chromeFixture)"
                strokeWidth="18"
                fill="none"
                strokeLinecap="round"
              />
              {/* Faucet Highlight */}
              <path
                d="M 397,-95 L 397,-185 C 397,-230 460,-230 460,-180 L 460,-155"
                stroke="#FFFFFF"
                strokeWidth="3.5"
                fill="none"
                strokeLinecap="round"
                opacity="0.85"
              />
              {/* Aerator Spout Tip */}
              <rect x="453" y="-155" width="24" height="12" rx="3" fill="#CBD5E1" stroke="#334155" strokeWidth="2" />

              {/* Dual Cross Handles */}
              {/* Hot Water Handle (Left) */}
              <g transform="translate(325, -88)">
                <rect x="-6" y="-6" width="12" height="12" rx="2" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
                <rect x="-14" y="-3" width="28" height="6" rx="2" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.5" />
                <rect x="-3" y="-14" width="6" height="28" rx="2" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.5" />
                <circle cx="0" cy="0" r="4" fill="#FFFFFF" />
              </g>
              {/* Cold Water Handle (Right) */}
              <g transform="translate(475, -88)">
                <rect x="-6" y="-6" width="12" height="12" rx="2" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
                <rect x="-14" y="-3" width="28" height="6" rx="2" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="1.5" />
                <rect x="-3" y="-14" width="6" height="28" rx="2" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="1.5" />
                <circle cx="0" cy="0" r="4" fill="#FFFFFF" />
              </g>
            </g>

            {/* Countertop Accoutrements */}
            {/* Left: Foaming Liquid Soap Dispenser */}
            <g id="soap-dispenser-counter" transform="translate(85, -75)">
              <rect x="-16" y="-48" width="32" height="48" rx="8" fill="#10B981" stroke="#065F46" strokeWidth="3" />
              <rect x="-12" y="-44" width="24" height="40" rx="6" fill="#34D399" opacity="0.8" />
              {/* Dispenser Pump Head */}
              <rect x="-8" y="-64" width="16" height="16" rx="3" fill="#E2E8F0" stroke="#334155" strokeWidth="2" />
              <path d="M 0,-64 L -18,-64" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
            </g>

            {/* Right: Toothbrush Tumbler Cup */}
            <g id="toothbrush-tumbler" transform="translate(710, -75)">
              <rect x="-18" y="-42" width="36" height="42" rx="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="3" />
              {/* Red Toothbrush */}
              <line x1="-8" y1="-65" x2="-2" y2="0" stroke="#EF4444" strokeWidth="5" strokeLinecap="round" />
              <rect x="-12" y="-72" width="8" height="14" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="1.5" />
              {/* Teal Toothbrush */}
              <line x1="8" y1="-60" x2="2" y2="0" stroke="#06B6D4" strokeWidth="5" strokeLinecap="round" />
              <rect x="4" y="-68" width="8" height="14" rx="2" fill="#FFFFFF" stroke="#06B6D4" strokeWidth="1.5" />
            </g>
          </g>
        )}
\n`;

content = content.substring(0, startIndex) + newSinkExcavation + content.substring(endIndex);

fs.writeFileSync(filePath, content, 'utf8');
console.log('DeodorantScene.tsx updated successfully with authentic vanity sink and open plumbing!');
