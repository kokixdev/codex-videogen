import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface PhoneChatSceneProps {
  mode?: 'incoming_maya' | 'typing_panic' | 'maya_tuxedo';
  relativeFrame?: number;
  typingProgress?: number;
}

export const PhoneChatScene: React.FC<PhoneChatSceneProps> = ({
  mode = 'incoming_maya',
  relativeFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Use provided relativeFrame if available, otherwise fallback to composition frame
  const currentFrame = relativeFrame !== undefined ? relativeFrame : frame;

  // Entrance spring animation for smartphone chassis
  const chassisScale = spring({
    frame: currentFrame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  // Cursor blink cycle (blinks every ~8 frames)
  const cursorBlink = Math.sin(currentFrame * 0.4) > -0.2;

  // Full paragraph that Dale frantically types in panic
  const fullParagraph = "hey maya!! hon I have loved you since 2014 and I'm gonna looksmax for you";

  // Typing, deleting, re-typing & sending timeline (relativeFrame 0 to 195):
  // 1. Frames 0 - 32: Dale rapidly types fullParagraph character-by-character (voiceover: "He types a paragraph...")
  // 2. Frames 33 - 52: Dale frantically backspaces / deletes character-by-character back to empty (voiceover: "...deletes it...")
  // 3. Frames 53 - 86: Dale pauses, then types "k" with blinking cursor (voiceover: "...types again...")
  // 4. Frames 87+: Dale sends "k"! Sent bubble pops into thread on right (voiceover: "...and sends K.")
  // 5. Frames 148+: Maya's reply bubble "lol ok" pops into thread on left (voiceover: "She says, L-O-L-O-K.")

  let inputText = '';
  let showCursor = false;
  let isDelivered = false;
  let isSendingTap = false;

  if (mode === 'typing_panic') {
    if (currentFrame < 33) {
      // Phase 1: Rapid character-by-character typing
      const typingProgress = Math.min(1, Math.max(0, currentFrame / 30));
      const charsToShow = Math.floor(typingProgress * fullParagraph.length);
      inputText = fullParagraph.slice(0, charsToShow);
      showCursor = true;
    } else if (currentFrame >= 33 && currentFrame < 53) {
      // Phase 2: Rapid character-by-character deletion / backspacing
      const deleteProgress = Math.min(1, Math.max(0, (currentFrame - 33) / 19));
      const charsRemaining = Math.max(0, Math.floor((1 - deleteProgress) * fullParagraph.length));
      inputText = fullParagraph.slice(0, charsRemaining);
      showCursor = true;
    } else if (currentFrame >= 53 && currentFrame < 68) {
      // Phase 3A: Brief panic pause with blank input and blinking cursor
      inputText = '';
      showCursor = true;
    } else if (currentFrame >= 68 && currentFrame < 87) {
      // Phase 3B: Types "k" into input box
      inputText = 'k';
      showCursor = true;
    } else {
      // Phase 4: Sent! Input box cleared, message delivered
      inputText = '';
      showCursor = false;
      isDelivered = true;
      if (currentFrame >= 87 && currentFrame <= 92) {
        isSendingTap = true;
      }
    }
  }

  // Springs for popping sent and reply bubbles into the chat thread
  const daleSentSpring = spring({
    frame: Math.max(0, currentFrame - 87),
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  const mayaReplySpring = spring({
    frame: Math.max(0, currentFrame - 148),
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 50,
        background: 'radial-gradient(circle at center, #2D1B36 0%, #140A1A 100%)',
      }}
    >
      {/* Smartphone Chassis matching insp_006.png / insp_022.png / insp_023.png */}
      <div
        style={{
          width: 540,
          height: 980,
          backgroundColor: '#F8FAFC',
          borderRadius: 56,
          padding: '20px 22px 24px 22px',
          boxShadow: '0 30px 90px rgba(0,0,0,0.92), inset 0 0 0 6px #1E1B24',
          border: '12px solid #000000',
          display: 'flex',
          flexDirection: 'column',
          transform: `scale(${chassisScale})`,
          position: 'relative',
          overflow: 'hidden',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        {/* Top Status Bar: Time + Dynamic Island + Signal/Battery */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '4px 14px 10px 14px',
            fontSize: 15,
            fontWeight: 700,
            color: '#0F172A',
            zIndex: 10,
          }}
        >
          {/* Status Bar Clock */}
          <span>11:47</span>

          {/* Dynamic Island Pill */}
          <div
            style={{
              width: 126,
              height: 28,
              backgroundColor: '#000000',
              borderRadius: 20,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              paddingRight: 10,
            }}
          >
            {/* Camera sensor pinhole */}
            <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#1E293B' }} />
          </div>

          {/* Status Bar Icons (Cellular, 5G, Battery) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
            <span>5G</span>
            <div
              style={{
                width: 24,
                height: 12,
                borderRadius: 4,
                border: '1.5px solid #0F172A',
                padding: 1.5,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div style={{ width: '80%', height: '100%', backgroundColor: '#22C55E', borderRadius: 2 }} />
            </div>
          </div>
        </div>

        {/* Chat Contact Header */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            paddingBottom: 14,
            borderBottom: '1px solid #E2E8F0',
            position: 'relative',
          }}
        >
          {/* Back chevron */}
          <div
            style={{
              position: 'absolute',
              left: 6,
              top: 6,
              color: '#3B82F6',
              fontSize: 28,
              fontWeight: 300,
              lineHeight: 1,
            }}
          >
            ‹
          </div>

          {/* Maya Avatar */}
          <div
            style={{
              width: 66,
              height: 66,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #F472B6 0%, #EC4899 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontWeight: 900,
              fontSize: 30,
              boxShadow: '0 4px 16px rgba(244, 114, 182, 0.45)',
              border: '2px solid #FFFFFF',
            }}
          >
            M
          </div>
          <div style={{ color: '#0F172A', fontWeight: 900, fontSize: 23, marginTop: 6 }}>
            Maya
          </div>
          <div style={{ color: '#64748B', fontSize: 13, fontWeight: 600 }}>
            Maid of Honor
          </div>
        </div>

        {/* Message Thread Body */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            paddingTop: 18,
            overflow: 'hidden',
          }}
        >
          {/* Timestamp */}
          <div style={{ textAlign: 'center', color: '#94A3B8', fontSize: 13, fontWeight: 600 }}>
            Today 11:47 PM
          </div>

          {/* Maya Message Bubble */}
          <div
            style={{
              alignSelf: 'flex-start',
              maxWidth: '85%',
              backgroundColor: '#E2E8F0',
              color: '#0F172A',
              padding: '16px 20px',
              borderRadius: '22px 22px 22px 6px',
              fontSize: 22,
              lineHeight: 1.35,
              fontWeight: 600,
              boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
            }}
          >
            {mode === 'maya_tuxedo'
              ? "omg marlon! the tailor called me... he said he has to order industrial ratchet straps for your tux pants lol 💀"
              : "omg marlon!! can't wait to walk down the aisle with you :)"}
          </div>

          {mode === 'typing_panic' && (
            <>
              {/* Dale's sent "k" bubble (appears at frame 87 when narrator says "and sends K.") */}
              {currentFrame >= 87 && (
                <div
                  style={{
                    alignSelf: 'flex-end',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-end',
                    transform: `scale(${daleSentSpring})`,
                    transformOrigin: 'bottom right',
                  }}
                >
                  <div
                    style={{
                      backgroundColor: '#2563EB',
                      color: '#FFFFFF',
                      padding: '12px 28px',
                      borderRadius: '22px 22px 6px 22px',
                      fontSize: 26,
                      fontWeight: 800,
                      boxShadow: '0 4px 14px rgba(37, 99, 235, 0.35)',
                    }}
                  >
                    k
                  </div>
                  <div
                    style={{
                      color: '#94A3B8',
                      fontSize: 12,
                      fontWeight: 600,
                      marginTop: 4,
                      marginRight: 4,
                    }}
                  >
                    {currentFrame >= 120 ? 'Read 11:48 PM' : 'Delivered'}
                  </div>
                </div>
              )}

              {/* Maya's reply "lol ok" (appears at frame 148 when narrator says "She says, L-O-L-O-K.") */}
              {currentFrame >= 148 && (
                <div
                  style={{
                    alignSelf: 'flex-start',
                    maxWidth: '85%',
                    backgroundColor: '#E2E8F0',
                    color: '#0F172A',
                    padding: '14px 22px',
                    borderRadius: '22px 22px 22px 6px',
                    fontSize: 24,
                    fontWeight: 700,
                    marginTop: 4,
                    transform: `scale(${mayaReplySpring})`,
                    transformOrigin: 'bottom left',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
                  }}
                >
                  lol ok
                </div>
              )}
            </>
          )}
        </div>

        {/* Input Bar (insp_022.png, insp_023.png) */}
        <div
          style={{
            height: 56,
            backgroundColor: '#FFFFFF',
            borderRadius: 28,
            border: '2px solid #CBD5E1',
            display: 'flex',
            alignItems: 'center',
            padding: '0 12px 0 16px',
            marginBottom: 8,
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            position: 'relative',
          }}
        >
          {/* Plus / Camera Action Icon */}
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              backgroundColor: '#E2E8F0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#64748B',
              fontSize: 20,
              fontWeight: 800,
              marginRight: 10,
              flexShrink: 0,
            }}
          >
            +
          </div>

          {/* Active Input Content Area */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              overflow: 'hidden',
              whiteSpace: 'nowrap',
              fontSize: 18,
              fontWeight: 600,
              color: '#0F172A',
            }}
          >
            {mode === 'incoming_maya' ? (
              <span style={{ color: '#94A3B8' }}>iMessage</span>
            ) : inputText.length > 0 ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  width: '100%',
                  overflow: 'hidden',
                  direction: inputText.length > 30 ? 'rtl' : 'ltr',
                  textAlign: 'left',
                }}
              >
                <span style={{ unicodeBidi: 'plaintext' }}>{inputText}</span>
                {showCursor && (
                  <span
                    style={{
                      color: '#2563EB',
                      fontWeight: 300,
                      opacity: cursorBlink ? 1 : 0,
                      marginLeft: 2,
                    }}
                  >
                    |
                  </span>
                )}
              </div>
            ) : showCursor ? (
              <span
                style={{
                  color: '#2563EB',
                  fontWeight: 300,
                  opacity: cursorBlink ? 1 : 0,
                }}
              >
                |
              </span>
            ) : (
              <span style={{ color: '#94A3B8' }}>
                {isDelivered ? 'iMessage' : 'Message'}
              </span>
            )}
          </div>

          {/* Send Button / Microphone Icon */}
          {mode === 'typing_panic' && inputText.length > 0 ? (
            /* Active Blue Circular Send Button with Up-Arrow */
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                backgroundColor: '#2563EB',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                fontSize: 18,
                fontWeight: 900,
                marginLeft: 8,
                flexShrink: 0,
                transform: isSendingTap ? 'scale(0.85)' : 'scale(1)',
                transition: 'transform 0.08s ease',
                boxShadow: '0 2px 6px rgba(37,99,235,0.4)',
              }}
            >
              ↑
            </div>
          ) : (
            /* Idle Voice/Audio Icon */
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#94A3B8',
                fontSize: 16,
                marginLeft: 8,
                flexShrink: 0,
              }}
            >
              🎙️
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
