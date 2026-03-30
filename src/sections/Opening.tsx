import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { SubtitleDisplay } from '../components/SubtitleDisplay';
import { subtitles } from '../data/subtitles';

const START_FRAME = 0;
const END_FRAME = 1770;
const openingSubtitles = subtitles.filter((s) => s.id.startsWith('op-'));

const PARTICLES = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  x: (i * 47 + 13) % 100,
  y: (i * 31 + 7) % 100,
  size: 1.5 + (i % 4) * 0.8,
  speed: 0.3 + (i % 5) * 0.15,
  phase: (i * 17) % 100,
}));

const SECTIONS_PREVIEW = [
  { num: '01', title: 'FACTS & NUMBERS', color: '#00cfff' },
  { num: '02', title: '4-LAYER STRUCTURE', color: '#4ecdc4' },
  { num: '03', title: 'ARMY FANDOM', color: '#FFD700' },
  { num: '04', title: 'THREE REVOLUTIONS', color: '#FF6B6B' },
  { num: '05', title: 'CENTER SHIFT', color: '#c084fc' },
];

export const Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // BTS 로고 애니메이션
  const logoScale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 80, mass: 1 },
    from: 0.3,
    to: 1,
  });

  const logoOpacity = interpolate(frame, [0, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const subtitleOpacity = interpolate(frame, [30, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 배경 펄스
  const bgPulse = interpolate(frame, [0, 450, 900, 1350, 1770], [0.6, 1, 0.8, 1, 0.9], {
    extrapolateRight: 'clamp',
  });

  // 섹션 프리뷰 등장 (frame 900 이후)
  const previewContainerOpacity = interpolate(frame, [900, 990], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #0a0e27 0%, #1a1f3a 50%, #0f1419 100%)',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'Malgun Gothic, Noto Sans KR, Arial, sans-serif',
      }}
    >
      {/* 파티클 배경 */}
      {PARTICLES.map((p) => {
        const drift = interpolate(frame, [0, END_FRAME], [0, -p.speed * 120], {
          extrapolateRight: 'clamp',
        });
        const twinkle = Math.sin(((frame + p.phase * 10) / (30 * (1 + p.id % 3))) * Math.PI * 2);
        const particleOpacity = 0.3 + twinkle * 0.25;
        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: `${p.x}%`,
              top: `${p.y + drift}%`,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              background: p.id % 3 === 0 ? '#FFD700' : p.id % 3 === 1 ? '#00cfff' : '#ffffff',
              opacity: particleOpacity,
              pointerEvents: 'none',
            }}
          />
        );
      })}

      {/* 배경 방사형 글로우 */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: `translate(-50%, -50%) scale(${bgPulse})`,
          width: 900,
          height: 900,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(0,207,255,0.06) 0%, rgba(255,215,0,0.04) 40%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* 장식 링 */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: `translate(-50%, -50%) rotate(${frame * 0.1}deg)`,
          width: 700,
          height: 700,
          borderRadius: '50%',
          border: '1px solid rgba(255,215,0,0.08)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: `translate(-50%, -50%) rotate(${-frame * 0.07}deg)`,
          width: 550,
          height: 550,
          borderRadius: '50%',
          border: '1px solid rgba(0,207,255,0.06)',
          pointerEvents: 'none',
        }}
      />

      {/* BTS 메인 로고 블록 — 화면 상단 40% 기준 중앙 */}
      <div
        style={{
          position: 'absolute',
          top: '22%',
          left: '50%',
          transform: `translateX(-50%) scale(${logoScale})`,
          opacity: logoOpacity,
          textAlign: 'center',
        }}
      >
        {/* BTS 텍스트 */}
        <div
          style={{
            fontSize: 160,
            fontWeight: 900,
            color: '#FFD700',
            letterSpacing: 16,
            lineHeight: 1,
            textShadow: '0 0 60px rgba(255,215,0,0.8), 0 0 120px rgba(255,215,0,0.3)',
          }}
        >
          BTS
        </div>

        {/* 구분선 */}
        <div
          style={{
            width: interpolate(frame, [30, 120], [0, 500], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            height: 2,
            background: 'linear-gradient(90deg, transparent, #00cfff, transparent)',
            margin: '12px auto',
          }}
        />

        {/* ARIRANG 서브타이틀 */}
        <div
          style={{
            opacity: subtitleOpacity,
            fontSize: 44,
            color: '#00cfff',
            letterSpacing: 18,
            textShadow: '0 0 20px rgba(0,207,255,0.6)',
          }}
        >
          A R I R A N G
        </div>

        {/* 설명 텍스트 */}
        <div
          style={{
            opacity: interpolate(frame, [90, 180], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            fontSize: 24,
            color: '#b0b8cc',
            marginTop: 20,
            letterSpacing: 3,
          }}
        >
          K-POP의 세계화와 문화 혁명 분석
        </div>
      </div>

      {/* 섹션 프리뷰 목록 */}
      <div
        style={{
          position: 'absolute',
          bottom: '22%',
          left: '50%',
          transform: 'translateX(-50%)',
          opacity: previewContainerOpacity,
          display: 'flex',
          gap: 24,
        }}
      >
        {SECTIONS_PREVIEW.map((sec, i) => {
          const itemOpacity = interpolate(
            frame,
            [900 + i * 60, 960 + i * 60],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );
          const itemY = interpolate(
            frame,
            [900 + i * 60, 960 + i * 60],
            [20, 0],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );
          return (
            <div
              key={i}
              style={{
                opacity: itemOpacity,
                transform: `translateY(${itemY}px)`,
                background: 'rgba(255,255,255,0.06)',
                border: `1px solid ${sec.color}40`,
                borderTop: `3px solid ${sec.color}`,
                borderRadius: 8,
                padding: '14px 20px',
                textAlign: 'center',
                minWidth: 140,
              }}
            >
              <div style={{ fontSize: 13, color: sec.color, letterSpacing: 2, marginBottom: 6 }}>
                {sec.num}
              </div>
              <div style={{ fontSize: 13, color: '#b0b8cc', fontWeight: 600 }}>{sec.title}</div>
            </div>
          );
        })}
      </div>

      {/* 자막 레이어 */}
      <SubtitleDisplay subtitles={openingSubtitles} startFrame={START_FRAME} />
    </div>
  );
};
