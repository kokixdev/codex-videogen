import React from 'react';

interface TuxSceneProps {
  showGiantSuit?: boolean;
}

export const TuxScene: React.FC<TuxSceneProps> = ({ showGiantSuit = false }) => {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#27524A',
        overflow: 'hidden',
      }}
    >
      {/* 1. Window on the left */}
      <div
        style={{
          position: 'absolute',
          top: 310,
          left: 30,
          width: 290,
          height: 310,
          backgroundColor: '#99D5E8',
          border: '7px solid #F59E0B',
          borderRadius: 8,
          boxShadow: 'inset 0 0 0 3px rgba(255,255,255,0.4)',
        }}
      />

      {/* 2. Clothes Rail with Hanging Tuxedos */}
      <div
        style={{
          position: 'absolute',
          top: 300,
          left: 440,
          right: 40,
          height: 8,
          backgroundColor: '#94A3B8',
          borderRadius: 4,
          zIndex: 10,
        }}
      />
      {/* 5 Tuxedos on the rack */}
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: 308,
            left: 450 + i * 115,
            width: 88,
            height: 125,
            backgroundColor: '#111827',
            border: '3.5px solid #000',
            borderRadius: '12px 12px 4px 4px',
            zIndex: 11,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* White shirt V-neck & bowtie */}
          <div
            style={{
              width: 22,
              height: 48,
              backgroundColor: '#FFFFFF',
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              marginTop: 4,
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 6,
              width: 14,
              height: 8,
              backgroundColor: '#000',
              borderRadius: 2,
            }}
          />
          {/* Size Tag */}
          <div
            style={{
              position: 'absolute',
              bottom: -10,
              right: 2,
              backgroundColor: '#FFFFFF',
              border: '2px solid #000',
              fontSize: 9,
              fontWeight: 900,
              padding: '1px 3px',
              color: '#000',
            }}
          >
            XXL
          </div>
        </div>
      ))}

      {/* 3. Tailor Character (Standing on Right, grounded on floor) */}
      <div
        style={{
          position: 'absolute',
          top: 610,
          right: 110,
          width: 320,
          height: 600,
          zIndex: 25,
        }}
      >
        <svg viewBox="0 0 320 600" width="320" height="600">
          {/* Shoes */}
          <rect x="90" y="555" width="58" height="28" rx="10" fill="#543824" stroke="#1C130D" strokeWidth="4" />
          <rect x="165" y="555" width="58" height="28" rx="10" fill="#543824" stroke="#1C130D" strokeWidth="4" />

          {/* Dark Charcoal Trousers */}
          <path d="M 95,430 L 85,560 L 145,560 L 155,480 L 165,560 L 225,560 L 215,430 Z" fill="#333845" stroke="#111827" strokeWidth="5" />

          {/* White Dress Shirt Sleeves */}
          <path d="M 70,250 L 50,380 L 95,380 L 95,270 Z" fill="#FFFFFF" stroke="#111827" strokeWidth="5" />
          <path d="M 240,250 L 260,380 L 215,380 L 215,270 Z" fill="#FFFFFF" stroke="#111827" strokeWidth="5" />

          {/* Tailor Hands */}
          <ellipse cx="72" cy="390" rx="15" ry="14" fill="#F5CCA6" stroke="#111827" strokeWidth="4" />
          <ellipse cx="238" cy="390" rx="15" ry="14" fill="#F5CCA6" stroke="#111827" strokeWidth="4" />

          {/* Tomato Pin Cushion on Left Wrist (Screen right) */}
          <circle cx="238" cy="365" r="16" fill="#DC2626" stroke="#111827" strokeWidth="3" />
          <line x1="228" y1="355" x2="238" y2="365" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="248" y1="355" x2="238" y2="365" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="226" cy="353" r="2.5" fill="#FFFFFF" />
          <circle cx="250" cy="353" r="2.5" fill="#FFFFFF" />

          {/* Purple Vest Torso */}
          <path d="M 95,245 L 85,440 L 225,440 L 215,245 Z" fill="#4B3B60" stroke="#111827" strokeWidth="5" />

          {/* Red Necktie */}
          <polygon points="155,245 145,340 155,360 165,340" fill="#DC2626" stroke="#111827" strokeWidth="3.5" />

          {/* 3 Gold Buttons on Vest */}
          <circle cx="155" cy="380" r="5" fill="#FACC15" stroke="#111827" strokeWidth="2" />
          <circle cx="155" cy="405" r="5" fill="#FACC15" stroke="#111827" strokeWidth="2" />
          <circle cx="155" cy="430" r="5" fill="#FACC15" stroke="#111827" strokeWidth="2" />

          {/* Yellow Tape Measure Draped around Neck */}
          <path d="M 115,240 L 115,395" stroke="#FACC15" strokeWidth="14" strokeLinecap="round" />
          <path d="M 195,240 L 195,395" stroke="#FACC15" strokeWidth="14" strokeLinecap="round" />
          {/* Tape measure tick marks */}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <React.Fragment key={i}>
              <line x1="110" y1={255 + i * 20} x2="116" y2={255 + i * 20} stroke="#000" strokeWidth="2" />
              <line x1="190" y1={255 + i * 20} x2="196" y2={255 + i * 20} stroke="#000" strokeWidth="2" />
            </React.Fragment>
          ))}

          {/* Neck & Head */}
          <path d="M 135,230 L 135,250 L 175,250 L 175,230 Z" fill="#DEAA7E" stroke="#111827" strokeWidth="4" />
          <ellipse cx="155" cy="180" rx="55" ry="60" fill="#F5CCA6" stroke="#111827" strokeWidth="5" />

          {/* Gray Side Hair Tufts */}
          <ellipse cx="102" cy="175" rx="14" ry="26" fill="#D1D5DB" stroke="#111827" strokeWidth="4" />
          <ellipse cx="208" cy="175" rx="14" ry="26" fill="#D1D5DB" stroke="#111827" strokeWidth="4" />

          {/* Round Glasses */}
          <circle cx="132" cy="172" r="18" fill="rgba(255,255,255,0.25)" stroke="#6B4F35" strokeWidth="4.5" />
          <circle cx="178" cy="172" r="18" fill="rgba(255,255,255,0.25)" stroke="#6B4F35" strokeWidth="4.5" />
          <line x1="150" y1="172" x2="160" y2="172" stroke="#6B4F35" strokeWidth="4" />

          {/* Eyes behind glasses */}
          <circle cx="132" cy="172" r="5" fill="#332211" />
          <circle cx="178" cy="172" r="5" fill="#332211" />

          {/* Bulbous nose */}
          <ellipse cx="155" cy="182" rx="10" ry="12" fill="#DEAA7E" stroke="#111827" strokeWidth="3.5" />

          {/* Gray Mustache */}
          <path d="M 135,200 Q 155,192 175,200 Q 165,212 155,205 Q 145,212 135,200 Z" fill="#9CA3AF" stroke="#111827" strokeWidth="3" />

          {/* Skeptical wavy mouth */}
          <path d="M 142,216 Q 155,212 168,220" stroke="#111827" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </svg>
      </div>

      {/* 4. Giant XXXL Suit (insp_020.png) */}
      {showGiantSuit && (
        <div
          style={{
            position: 'absolute',
            top: 250,
            left: 450,
            width: 480,
            height: 720,
            zIndex: 40,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.7))',
          }}
        >
          {/* Triangular Wire Hanger */}
          <svg viewBox="0 0 480 80" width="480" height="80">
            <path d="M 240,15 C 240,0 260,0 260,15 C 260,25 240,25 240,35" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" fill="none" />
            <polygon points="240,35 40,75 440,75" fill="none" stroke="#94A3B8" strokeWidth="6" strokeLinejoin="round" />
          </svg>

          {/* Huge Black Tuxedo Body */}
          <div
            style={{
              position: 'relative',
              width: 460,
              height: 600,
              backgroundColor: '#111827',
              border: '6px solid #000',
              borderRadius: '24px 24px 10px 10px',
              overflow: 'hidden',
            }}
          >
            {/* White Dress Shirt V */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 140,
                height: 320,
                backgroundColor: '#FFFFFF',
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                borderBottom: '4px solid #000',
              }}
            />
            {/* Black Bowtie */}
            <div
              style={{
                position: 'absolute',
                top: 25,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 70,
                height: 30,
                backgroundColor: '#000',
                borderRadius: 4,
              }}
            />
            {/* Buttons */}
            <circle cx="230" cy="180" r="5" fill="#000" />
            <circle cx="230" cy="230" r="5" fill="#000" />

            {/* Lapels */}
            <path d="M 80,0 L 160,260 L 160,0 Z" fill="#1F2937" />
            <path d="M 380,0 L 300,260 L 300,0 Z" fill="#1F2937" />

            {/* Breast Pocket Square */}
            <div
              style={{
                position: 'absolute',
                top: 210,
                right: 55,
                width: 60,
                height: 18,
                backgroundColor: '#FFFFFF',
                border: '2.5px solid #000',
              }}
            />

            {/* XXXL GOOD LUCK TAG (insp_020.png) */}
            <div
              style={{
                position: 'absolute',
                bottom: 45,
                right: 40,
                width: 140,
                height: 90,
                backgroundColor: '#FFFFFF',
                border: '4px solid #000',
                borderRadius: 8,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                transform: 'rotate(-4deg)',
                boxShadow: '0 8px 16px rgba(0,0,0,0.5)',
              }}
            >
              <div
                style={{
                  fontFamily: "'Montserrat', Impact, sans-serif",
                  fontSize: 34,
                  fontWeight: 900,
                  color: '#000000',
                  letterSpacing: '1px',
                }}
              >
                XXXL
              </div>
              <div
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: 16,
                  fontWeight: 900,
                  color: '#DC2626',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  marginTop: -2,
                }}
              >
                GOOD LUCK
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. Wooden Plank Floor */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 480,
          backgroundColor: '#784A28',
          borderTop: '7px solid #221C16',
          zIndex: 5,
        }}
      >
        <div style={{ position: 'absolute', top: 120, left: 0, right: 0, height: 3, backgroundColor: '#5B371D' }} />
        <div style={{ position: 'absolute', top: 240, left: 0, right: 0, height: 3, backgroundColor: '#5B371D' }} />
        <div style={{ position: 'absolute', top: 360, left: 0, right: 0, height: 3, backgroundColor: '#5B371D' }} />
      </div>
    </div>
  );
};
