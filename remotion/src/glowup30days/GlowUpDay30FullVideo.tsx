import React from 'react';
import { Audio, Easing, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { BedroomScene } from './BedroomScene';
import { BathroomScene } from './BathroomScene';
import { KitchenScene } from './KitchenScene';
import { StreetScene } from './StreetScene';
import { TuxScene } from './TuxScene';
import { BusScene } from './BusScene';
import { PhoneChatScene } from './PhoneChatScene';
import { HighSchoolScene } from './HighSchoolScene';
import { SplitVotingScene } from './SplitVotingScene';
import { CharacterDale } from './CharacterDale';
import { GlowUpHUD } from './GlowUpHUD';
import { KineticCaptions } from './KineticCaptions';

export const GlowUpDay30FullVideo: React.FC = () => {
  const frame = useCurrentFrame();

  // -------------------------------------------------------------
  // CAMERA CONTROLLER: Millisecond-precise, continuous and smooth
  // -------------------------------------------------------------
  let cameraScale = 1;
  let cameraTranslateX = 0;
  let cameraTranslateY = 0;

  if (frame < 395) {
    // SCENE 1: BEDROOM ROAST (Frames 0 - 395)
    // Dialogue sync:
    // f0-145: "30 days. That's all Dale has until his cousin's wedding. He's the best man." -> Full wide shot of bedroom, Dale waves.
    // f145-205: "Look at him, the acne..." -> Smooth gentle zoom into upper body/face.
    // f205-280: "...the ear wax. You could light it. The Unibrow has a lease." -> Hold on upper body.
    // f280-335: "His crocs have been to six festivals, none of them invited..." -> Smoothly zooms BACK OUT to full-body wide shot, showing Dale fully grounded with his whole outfit (crocs, socks, shorts, belly) in room context!
    // f335-395: Hold on full wide shot until Maya's text.
    if (frame < 145) {
      cameraScale = 1.0;
      cameraTranslateX = 0;
      cameraTranslateY = 0;
    } else if (frame < 205) {
      // Smooth cubic zoom into face & acne
      cameraScale = interpolate(frame, [145, 205], [1.0, 1.18], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [145, 205], [0, -45], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    } else if (frame < 280) {
      cameraScale = 1.18;
      cameraTranslateY = -45;
    } else if (frame < 335) {
      // Smoothly zoom BACK OUT to full body wide shot (NO violent plunge to shoes!)
      cameraScale = interpolate(frame, [280, 335], [1.18, 1.0], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
      cameraTranslateY = interpolate(frame, [280, 335], [-45, 0], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });
    } else {
      cameraScale = 1.0;
      cameraTranslateX = 0;
      cameraTranslateY = 0;
    }
  } else if (frame >= 395 && frame < 530) {
    // SCENE 2: THEN MAYA TEXTS (Phone screen, insp_006.png)
    cameraScale = 1.0;
    cameraTranslateX = 0;
    cameraTranslateY = 0;
  } else if (frame >= 530 && frame < 640) {
    // SCENE 3: HIGH SCHOOL FLASHBACK (Class of 2014, insp_007.png)
    cameraScale = interpolate(frame, [530, 640], [1.0, 1.04], { extrapolateRight: 'clamp' });
    cameraTranslateX = 0;
    cameraTranslateY = 0;
  } else if (frame >= 640 && frame < 720) {
    // SCENE 4: DELUSION & DAYDREAM (Dale blushing holding phone, insp_008.png)
    cameraScale = 1.15;
    cameraTranslateX = 0;
    cameraTranslateY = -40;
  } else if (frame >= 720 && frame < 770) {
    // SCENE 5: 40% FOREHEAD (Phone screen zoomed in, insp_009.png)
    cameraScale = 1.25;
    cameraTranslateX = 0;
    cameraTranslateY = -90;
  } else if (frame >= 770 && frame < 1170) {
    // SCENE 6: BATHROOM MIRROR & CRACK
    if (frame < 930) {
      // Medium shot of mirror
      cameraScale = 1.0;
      cameraTranslateY = 0;
    } else if (frame < 965) {
      // "The teeth" - punch in to mouth
      cameraScale = interpolate(frame, [930, 965], [1.0, 1.45], { extrapolateRight: 'clamp' });
      cameraTranslateY = interpolate(frame, [930, 965], [0, -140], { extrapolateRight: 'clamp' });
    } else if (frame < 1010) {
      // Hold on teeth
      cameraScale = 1.45;
      cameraTranslateY = -140;
    } else if (frame < 1045) {
      // "The hairline" - tilt up to hairline
      cameraScale = 1.45;
      cameraTranslateY = interpolate(frame, [1010, 1045], [-140, -220], { extrapolateRight: 'clamp' });
    } else if (frame < 1075) {
      // Hold on hairline
      cameraScale = 1.45;
      cameraTranslateY = -220;
    } else if (frame < 1095) {
      // Re-center on face before smile
      cameraScale = interpolate(frame, [1075, 1095], [1.45, 1.25], { extrapolateRight: 'clamp' });
      cameraTranslateY = interpolate(frame, [1075, 1095], [-220, -80], { extrapolateRight: 'clamp' });
    } else {
      cameraScale = 1.25;
      cameraTranslateY = -80;
    }

    // Mirror crack impact shake (frames 1120 to 1135)
    if (frame >= 1120 && frame <= 1135) {
      const decay = 1 - (frame - 1120) / 15;
      cameraTranslateX += Math.sin((frame - 1120) * 1.6) * 10 * decay;
      cameraTranslateY += Math.cos((frame - 1120) * 1.8) * 8 * decay;
    }
  } else if (frame >= 1170 && frame < 1380) {
    // SCENE 7: KITCHEN BREAKFAST
    if (frame < 1215) {
      cameraScale = 1.0;
      cameraTranslateY = 0;
    } else if (frame < 1260) {
      // Punch in on drinking expired yogurt
      cameraScale = interpolate(frame, [1215, 1260], [1.0, 1.15], { extrapolateRight: 'clamp' });
      cameraTranslateY = interpolate(frame, [1215, 1260], [0, -35], { extrapolateRight: 'clamp' });
    } else {
      cameraScale = 1.15;
      cameraTranslateY = -35;
    }
  } else if (frame >= 1380 && frame < 1580) {
    // SCENE 8: CITY STREET & PIGEON
    cameraScale = 1.0;
    cameraTranslateX = 0;
    cameraTranslateY = 0;
  } else if (frame >= 1580 && frame < 1760) {
    // SCENE 9: TUX SHOP & TAILOR
    if (frame < 1673) {
      // Wide shot: Dale on left, Tailor on right, measuring belly
      cameraScale = 1.0;
      cameraTranslateX = 0;
      cameraTranslateY = 0;
    } else {
      // Close-up punch-in on giant suit & tailor (insp_020.png)
      cameraScale = 1.35;
      cameraTranslateX = -40;
      cameraTranslateY = -40;
    }
  } else if (frame >= 1760 && frame < 1860) {
    // SCENE 10: BUS RIDE & ROLLER SHADE (insp_021.png)
    cameraScale = 1.0;
    cameraTranslateX = 0;
    cameraTranslateY = 0;
  } else if (frame >= 1860 && frame < 1930) {
    // SCENE 11A: BACK HOME AT DESK
    cameraScale = 1.15;
    cameraTranslateX = 0;
    cameraTranslateY = -40;
  } else if (frame >= 1930 && frame < 2125) {
    // SCENE 11B: PHONE PANIC CHAT
    cameraScale = 1.0;
    cameraTranslateX = 0;
    cameraTranslateY = 0;
  } else if (frame >= 2125 && frame < 2175) {
    // SCENE 11C: POTENTIAL AI SCAN
    cameraScale = 1.0;
    cameraTranslateX = 0;
    cameraTranslateY = 0;
  } else {
    // SCENE 12: SPLIT-SCREEN CLIFFHANGER
    cameraScale = 1.0;
    cameraTranslateX = 0;
    cameraTranslateY = 0;
  }

  // -------------------------------------------------------------
  // ANIMATION TIMINGS & SYNC TRIGGERS
  // -------------------------------------------------------------

  // Mirror crack progress (narrator: "The mirror cracks" at frame 1120)
  const crackProgress =
    frame >= 1120
      ? interpolate(frame, [1120, 1135], [0, 1], { extrapolateRight: 'clamp' })
      : 0;

  // Pigeon flight progress (narrator: "A pigeon lands on his head" [1386-1419], "Sniffs and leaves" [1436-1466])
  let pigeonProgress = 0;
  if (frame >= 1384 && frame < 1408) {
    pigeonProgress = interpolate(frame, [1384, 1408], [0.01, 0.35]);
  } else if (frame >= 1408 && frame <= 1442) {
    pigeonProgress = 0.50; // perched on head
  } else if (frame > 1442 && frame <= 1475) {
    pigeonProgress = interpolate(frame, [1442, 1475], [0.70, 0.99]);
  } else if (frame > 1475 && frame < 1580) {
    pigeonProgress = 1.0; // left
  }

  // Phone typing panic progression (frames 1930 to 2125)
  const typingProgress =
    frame >= 1930 && frame < 2125
      ? interpolate(frame, [1930, 2110], [0, 1], { extrapolateRight: 'clamp' })
      : 0;

  // Whether to hide the event banner pill in HUD (matches insp_006, insp_007, insp_025)
  const hideEventBanner =
    (frame >= 395 && frame < 640) || // Phone & High school flashback
    (frame >= 720 && frame < 770) || // 40% forehead
    (frame >= 1930 && frame < 2125) || // Phone typing panic
    frame >= 2175; // Split voting scene

  return (
    <div
      style={{
        position: 'relative',
        width: 1080,
        height: 1920,
        backgroundColor: '#0B1120',
        overflow: 'hidden',
      }}
    >
      {/* 1. Synchronized Voiceover & Sound Design Audio */}
      <Audio src={staticFile('glowup30days/audio.wav')} />

      {/* 2. Top HUD (Aligned to top-left matching original reference) */}
      <GlowUpHUD
        daysLeft={30}
        glowUpPercent={0}
        align="left"
        hideBanner={hideEventBanner}
        eventBannerText={
          frame >= 1580 && frame < 1760
            ? 'FORMAL WEAR'
            : '30 DAYS TO THE WEDDING'
        }
      />

      {/* 3. SCENE RENDERING PIPELINE WITH CAMERA CONTROLLER */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${cameraScale}) translate(${cameraTranslateX}px, ${cameraTranslateY}px)`,
          transformOrigin: '50% 40%',
        }}
      >
        {/* SCENE 1: BEDROOM & THE ROAST (Frames 0 - 395) */}
        {frame >= 0 && frame < 395 && (
          <>
            <BedroomScene />
            <div
              style={{
                position: 'absolute',
                top: 380,
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 20,
              }}
            >
              <CharacterDale
                glowUpPercent={0}
                expression={frame >= 145 ? 'awkward' : 'smile'}
                isTalking={false}
                showStink={true}
                showFlies={true}
                isWaving={frame >= 110 && frame < 150} // "He's the best man."
                width={860}
                height={1260}
              />
            </div>
          </>
        )}

        {/* SCENE 2: THEN MAYA TEXTS (Frames 395 - 530) */}
        {frame >= 395 && frame < 530 && (
          <PhoneChatScene
            mode="incoming_maya"
            relativeFrame={frame - 395}
          />
        )}

        {/* SCENE 3: HIGH SCHOOL FLASHBACK (Frames 530 - 640) */}
        {frame >= 530 && frame < 640 && (
          <HighSchoolScene />
        )}

        {/* SCENE 4: DELUSION & DAYDREAM (Frames 640 - 720) */}
        {frame >= 640 && frame < 720 && (
          <>
            <BedroomScene />
            <div
              style={{
                position: 'absolute',
                top: 380,
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 20,
              }}
            >
              <CharacterDale
                glowUpPercent={0}
                expression="blush"
                showPhone={true}
                showStink={true}
                showFlies={true}
                isWaving={false}
                width={860}
                height={1260}
              />
            </div>
          </>
        )}

        {/* SCENE 5: HER TEXT IS NOW 40% FOREHEAD (Frames 720 - 770) */}
        {frame >= 720 && frame < 770 && (
          <PhoneChatScene
            mode="incoming_maya"
            relativeFrame={frame - 720}
          />
        )}

        {/* SCENE 6: BATHROOM & MIRROR CRACKS (Frames 770 - 1170) */}
        {frame >= 770 && frame < 1170 && (
          <BathroomScene crackProgress={crackProgress}>
            {/* Dale's reflection cleanly clipped inside mirror glass */}
            <div
              style={{
                position: 'absolute',
                top: 190,
                left: '50%',
                transform: 'translateX(-50%) scale(1.15)',
              }}
            >
              <CharacterDale
                glowUpPercent={0}
                expression={frame >= 1089 ? 'smile' : 'neutral'}
                showStink={false}
                showFlies={false}
                isWaving={false}
                width={860}
                height={1260}
              />
            </div>
          </BathroomScene>
        )}

        {/* SCENE 7: KITCHEN & EXPIRED MILK/YOGURT (Frames 1170 - 1380) */}
        {frame >= 1170 && frame < 1380 && (
          <>
            <KitchenScene />
            <div
              style={{
                position: 'absolute',
                top: 390,
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 20,
              }}
            >
              <CharacterDale
                glowUpPercent={0}
                expression="drinking"
                showStink={true}
                showFlies={true}
                isWaving={false}
                width={860}
                height={1260}
              />
            </div>
          </>
        )}

        {/* SCENE 8: CITY STREET & PIGEON ON HEAD (Frames 1380 - 1580) */}
        {frame >= 1380 && frame < 1580 && (
          <>
            <StreetScene pigeonProgress={pigeonProgress} />
            <div
              style={{
                position: 'absolute',
                top: 480,
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 20,
              }}
            >
              <CharacterDale
                glowUpPercent={0}
                expression={frame >= 1410 ? 'shocked' : 'neutral'}
                showStink={true}
                showFlies={true}
                isWaving={false}
                width={860}
                height={1260}
              />
            </div>
          </>
        )}

        {/* SCENE 9: TUX SHOP & TAILOR (Frames 1580 - 1760) */}
        {frame >= 1580 && frame < 1760 && (
          <>
            <TuxScene showGiantSuit={frame >= 1673} />
            {/* Dale stands steady on left (left: 30%) with ZERO teleportation */}
            <div
              style={{
                position: 'absolute',
                top: 485,
                left: '30%',
                transform: 'translateX(-50%)',
                zIndex: 20,
              }}
            >
              <CharacterDale
                glowUpPercent={0}
                expression="awkward"
                showStink={true}
                showFlies={true}
                isWaving={false}
                width={720}
                height={1080}
              />
            </div>
            {/* Measuring Tape wrapped around Dale's belly before giant suit */}
            {frame < 1673 && (
              <div
                style={{
                  position: 'absolute',
                  top: 1115,
                  left: 90,
                  width: 520,
                  height: 42,
                  backgroundColor: '#FACC15',
                  border: '3.5px solid #000',
                  borderRadius: 10,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-around',
                  fontWeight: 900,
                  fontSize: 20,
                  color: '#000',
                  zIndex: 35,
                  boxShadow: '0 8px 20px rgba(0,0,0,0.6)',
                }}
              >
                <span>| 48"</span>
                <span>| 52"</span>
                <span>| 56"</span>
                <span style={{ color: '#DC2626' }}>TAPE OUT!</span>
              </div>
            )}
          </>
        )}

        {/* SCENE 10: BUS RIDE & REFLECTION ROLLER SHADE (Frames 1760 - 1860) */}
        {frame >= 1760 && frame < 1860 && (
          <BusScene />
        )}

        {/* SCENE 11: BACK HOME, PHONE PANIC & POTENTIAL AI SCAN (Frames 1860 - 2175) */}
        {frame >= 1860 && frame < 2175 && (
          <>
            {frame < 1930 ? (
              // 11A: Dale back home at desk looking stressed
              <>
                <BedroomScene />
                <div
                  style={{
                    position: 'absolute',
                    top: 380,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    zIndex: 20,
                  }}
                >
                  <CharacterDale
                    glowUpPercent={0}
                    expression="awkward"
                    showPhone={true}
                    showStink={true}
                    showFlies={true}
                    isWaving={false}
                    width={860}
                    height={1260}
                  />
                </div>
              </>
            ) : frame < 2125 ? (
              // 11B: Phone Panic Chat
              <PhoneChatScene
                mode="typing_panic"
                relativeFrame={frame - 1930}
                typingProgress={typingProgress}
              />
            ) : (
              // 11C: Dale in bedroom preparing for voting dilemma ("So here's where you come in")
              <>
                <BedroomScene />
                <div
                  style={{
                    position: 'absolute',
                    top: 380,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    zIndex: 20,
                  }}
                >
                  <CharacterDale
                    glowUpPercent={0}
                    expression="awkward"
                    showPhone={true}
                    showStink={true}
                    showFlies={true}
                    isWaving={false}
                    width={860}
                    height={1260}
                  />
                </div>
              </>
            )}
          </>
        )}

        {/* SCENE 12: THE SPLIT-SCREEN CLIFFHANGER DILEMMA (Frames 2175 - 2450) */}
        {frame >= 2175 && (
          <SplitVotingScene />
        )}
      </div>

      {/* 4. Word-Level Kinetic Captions (Always synchronized, safe-zone positioning) */}
      <KineticCaptions />
    </div>
  );
};
