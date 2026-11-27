import React from 'react';

export const KitchenScene: React.FC = () => {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#F5E6CC',
        overflow: 'hidden',
      }}
    >
      {/* 1. Upper Kitchen Wooden Cabinets */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 240,
          backgroundColor: '#DFB083',
          borderBottom: '7px solid #221C16',
          display: 'flex',
          flexDirection: 'row',
        }}
      >
        <div style={{ flex: 1, borderRight: '5px solid #221C16' }} />
        <div style={{ flex: 1, borderRight: '5px solid #221C16' }} />
        <div style={{ flex: 1 }} />
      </div>

      {/* 2. Kitchen Window on Left Wall */}
      <div
        style={{
          position: 'absolute',
          top: 320,
          left: 100,
          width: 220,
          height: 220,
          backgroundColor: '#60A5FA',
          border: '7px solid #221C16',
          boxShadow: 'inset 0 0 0 3px rgba(255,255,255,0.4)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: '50%',
            width: 5,
            backgroundColor: '#221C16',
            transform: 'translateX(-50%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: '50%',
            height: 5,
            backgroundColor: '#221C16',
            transform: 'translateY(-50%)',
          }}
        />
      </div>

      {/* 3. Kitchen Counter on Left */}
      <div
        style={{
          position: 'absolute',
          top: 700,
          left: 0,
          width: 440,
          height: 400,
          backgroundColor: '#8C4827',
          borderTop: '8px solid #221C16',
          borderRight: '8px solid #221C16',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 45,
            backgroundColor: '#B46338',
            borderBottom: '5px solid #221C16',
          }}
        />
      </div>

      {/* 4. Open Refrigerator on Right */}
      <div
        style={{
          position: 'absolute',
          top: 360,
          right: 80,
          width: 280,
          height: 740,
          backgroundColor: '#FFFDF5',
          borderRadius: 28,
          border: '8px solid #221C16',
          boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
          overflow: 'hidden',
        }}
      >
        {/* Door handle on outside edge */}
        <div
          style={{
            position: 'absolute',
            top: 260,
            right: 8,
            width: 14,
            height: 100,
            backgroundColor: '#CBD5E1',
            borderRadius: 7,
            border: '3px solid #221C16',
          }}
        />

        {/* Shelf 1 (Top) */}
        <div
          style={{
            position: 'absolute',
            top: 180,
            left: 15,
            right: 15,
            height: 5,
            backgroundColor: '#CBD5E1',
          }}
        />
        {/* Ketchup bottle */}
        <div
          style={{
            position: 'absolute',
            top: 75,
            left: 35,
            width: 32,
            height: 100,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div style={{ width: 12, height: 20, backgroundColor: '#FFFFFF', border: '3px solid #221C16' }} />
          <div style={{ width: 32, height: 75, backgroundColor: '#DC2626', borderRadius: '8px 8px 4px 4px', border: '3.5px solid #221C16' }} />
        </div>
        {/* Pickle Jar */}
        <div
          style={{
            position: 'absolute',
            top: 95,
            left: 90,
            width: 48,
            height: 80,
            backgroundColor: '#86EFAC',
            borderRadius: 10,
            border: '4px solid #221C16',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ width: 44, height: 16, backgroundColor: '#CA8A04', border: '3px solid #221C16', position: 'absolute', top: -14, borderRadius: 4 }} />
          <div style={{ width: 14, height: 32, backgroundColor: '#15803D', borderRadius: 6 }} />
          <div style={{ width: 14, height: 26, backgroundColor: '#16A34A', borderRadius: 6, marginLeft: 4 }} />
        </div>
        {/* Moldy leftover container */}
        <div
          style={{
            position: 'absolute',
            top: 120,
            left: 160,
            width: 60,
            height: 55,
            backgroundColor: '#F1F5F9',
            borderRadius: 6,
            border: '3.5px solid #221C16',
          }}
        >
          <div style={{ position: 'absolute', top: -10, left: 10, width: 40, height: 15, backgroundColor: '#4ADE80', borderRadius: '50%' }} />
        </div>

        {/* Shelf 2 (Middle) */}
        <div
          style={{
            position: 'absolute',
            top: 360,
            left: 15,
            right: 15,
            height: 5,
            backgroundColor: '#CBD5E1',
          }}
        />
        {/* Lone lemon/lime */}
        <div
          style={{
            position: 'absolute',
            top: 325,
            right: 50,
            width: 32,
            height: 32,
            backgroundColor: '#FACC15',
            borderRadius: '50%',
            border: '3px solid #221C16',
          }}
        />

        {/* Shelf 3 (Bottom) */}
        <div
          style={{
            position: 'absolute',
            top: 540,
            left: 15,
            right: 15,
            height: 5,
            backgroundColor: '#CBD5E1',
          }}
        />
        {/* Paper takeout bag */}
        <div
          style={{
            position: 'absolute',
            top: 580,
            right: 35,
            width: 70,
            height: 90,
            backgroundColor: '#FFFFFF',
            border: '4px solid #221C16',
            borderRadius: 6,
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: -18,
              left: 18,
              width: 30,
              height: 18,
              border: '3px solid #221C16',
              borderBottom: 'none',
              borderRadius: '10px 10px 0 0',
            }}
          />
        </div>
      </div>

      {/* 5. Floor */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 480,
          backgroundColor: '#DFBE9F',
          borderTop: '7px solid #221C16',
          zIndex: 5,
        }}
      />
    </div>
  );
};
