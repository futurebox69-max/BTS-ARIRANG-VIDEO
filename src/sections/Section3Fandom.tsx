import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { SubtitleDisplay } from '../components/SubtitleDisplay';
import { subtitles } from '../data/subtitles';

const START_FRAME = 10596;
const section3Subtitles = subtitles.filter((s) => s.id.startsWith('s3-'));

interface RoleCard {
  icon: string;
  title: string;
  desc: string;
  color: string;
  appearFrame: number;
}

const ROLE_CARDS: RoleCard[] = [
  {
    icon: '🎵',
    title: '콘텐츠 소비자',
    desc: '음원·영상 스트리밍, 앨범 구매',
    color: '#00cfff',
    appearFrame: 480,
  },
  {
    icon: '✍️',
    title: '공동 창작자',
    desc: '팬픽, 커버, 번역, 아트워크 제작',
    color: '#FFD700',
    appearFrame: 720,
  },
  {
    icon: '📢',
    title: '홍보 대사',
    desc: '107개 언어로 자발적 바이럴 확산',
    color: '#FF6B6B',
    appearFrame: 960,
  },
];

const ORBIT_ITEMS = [
  { label: 'Twitter', angle: 0, color: '#00cfff' },
  { label: 'TikTok', angle: 72, color: '#FF6B6B' },
  { label: 'Weverse', angle: 144, color: '#FFD700' },
  { label: 'YouTube', angle: 216, color: '#4ecdc4' },
  { label: 'Bubble', angle: 288, color: '#c084fc' },
];

export const Section3Fandom: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - START_FRAME;

  const titleOpacity = interpolate(localFrame, [0, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const titleX = interpolate(localFrame, [0, 40], [-60, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ARMY 숫자 큰 등장
  const armyNumOpacity = interpolate(localFrame, [60, 120], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const armyNumScale = spring({
    frame: localFrame - 60,
    fps,
    config: { damping: 12, stiffness: 80, mass: 1.2 },
    from: 0.4,
    to: 1,
  });

  // 107개 언어 배지
  const langBadgeOpacity = interpolate(localFrame, [240, 330], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 궤도 애니메이션 (큰 원)
  const orbitAngle = (localFrame / 360) * Math.PI * 2;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #0f0a20 0%, #1a0e35 50%, #0a0f1f 100%)',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'Malgun Gothic, Noto Sans KR, Arial, sans-serif',
      }}
    >
      {/* 배경 글로우 */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 800,
          height: 800,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,215,0,0.06) 0%, transparent 60%)',
          pointerEvents: 'none',
        }}
      />

      {/* 섹션 번호 배지 */}
      <div
        style={{
          position: 'absolute',
          top: 48,
          left: 80,
          opacity: titleOpacity,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <div
          style={{
            background: '#FFD700',
            color: '#0a0e27',
            fontSize: 14,
            fontWeight: 900,
            padding: '6px 14px',
            borderRadius: 4,
            letterSpacing: 2,
          }}
        >
          03
        </div>
        <div style={{ fontSize: 14, color: 'rgba(255,215,0,0.7)', letterSpacing: 4 }}>
          ARMY FANDOM STRUCTURE
        </div>
      </div>

      {/* 섹션 타이틀 */}
      <div
        style={{
          position: 'absolute',
          top: 120,
          left: 80,
          opacity: titleOpacity,
          transform: `translateX(${titleX}px)`,
        }}
      >
        <div style={{ fontSize: 76, fontWeight: 900, color: '#ffffff', lineHeight: 1.1 }}>
          ARMY의 힘
        </div>
        <div style={{ fontSize: 28, color: '#b0b8cc', marginTop: 12 }}>
          팬덤을 넘어선 글로벌 공동체
        </div>
        <div
          style={{
            width: interpolate(localFrame, [30, 120], [0, 300], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            height: 3,
            background: 'linear-gradient(90deg, #FFD700, transparent)',
            marginTop: 20,
            borderRadius: 2,
          }}
        />
      </div>

      {/* 중앙 ARMY 핵심 숫자 */}
      <div
        style={{
          position: 'absolute',
          top: '34%',
          left: '50%',
          transform: `translateX(-50%) scale(${armyNumScale})`,
          opacity: armyNumOpacity,
          textAlign: 'center',
        }}
      >
        {/* 궤도 SVG — 중앙에 크게 */}
        <svg
          style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', pointerEvents: 'none' }}
          width={320}
          height={320}
          viewBox="0 0 320 320"
        >
          {/* 궤도 링 */}
          <circle cx="160" cy="160" r="140" fill="none" stroke="rgba(255,215,0,0.12)" strokeWidth="1.5" strokeDasharray="6 6" />
          <circle cx="160" cy="160" r="100" fill="none" stroke="rgba(0,207,255,0.1)" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="160" cy="160" r="60" fill="none" stroke="rgba(255,107,107,0.08)" strokeWidth="1" />

          {/* 궤도 도는 점 */}
          {ORBIT_ITEMS.map((item, i) => {
            const angle = orbitAngle + (item.angle * Math.PI) / 180;
            const cx = 160 + Math.cos(angle) * 140;
            const cy = 160 + Math.sin(angle) * 140;
            return (
              <g key={i}>
                <circle cx={cx} cy={cy} r="7" fill={item.color} opacity={0.85} />
                <circle cx={cx} cy={cy} r="14" fill={item.color} opacity={0.15} />
              </g>
            );
          })}

          {/* 중앙 코어 */}
          <circle cx="160" cy="160" r="30" fill="rgba(255,215,0,0.15)" />
          <circle cx="160" cy="160" r="20" fill="#FFD700" opacity={0.9} />
        </svg>

        {/* 숫자 텍스트 */}
        <div style={{ position: 'relative', zIndex: 2 }}>
          <div
            style={{
              fontSize: 120,
              fontWeight: 900,
              color: '#FFD700',
              lineHeight: 1,
              textShadow: '0 0 60px rgba(255,215,0,0.7), 0 0 120px rgba(255,215,0,0.3)',
            }}
          >
            1억
            <span style={{ fontSize: 60, verticalAlign: 'super' }}>+</span>
          </div>
          <div style={{ fontSize: 26, color: '#b0b8cc', marginTop: 8 }}>전 세계 ARMY</div>
        </div>
      </div>

      {/* 107개 언어 배지 */}
      <div
        style={{
          position: 'absolute',
          top: '57%',
          left: '50%',
          transform: 'translateX(-50%)',
          opacity: langBadgeOpacity,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: 50,
          padding: '12px 28px',
        }}
      >
        <div
          style={{
            fontSize: 36,
            fontWeight: 900,
            color: '#00cfff',
            textShadow: '0 0 20px rgba(0,207,255,0.5)',
          }}
        >
          107
        </div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#ffffff' }}>개 언어</div>
          <div style={{ fontSize: 13, color: '#b0b8cc' }}>자발적 번역 & 자막 제작</div>
        </div>
      </div>

      {/* 역할 카드 3개 — 하단 */}
      <div
        style={{
          position: 'absolute',
          bottom: '12%',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: 20,
          width: 860,
        }}
      >
        {ROLE_CARDS.map((card, i) => {
          const cardOpacity = interpolate(
            localFrame,
            [card.appearFrame, card.appearFrame + 40],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );
          const cardY = interpolate(
            localFrame,
            [card.appearFrame, card.appearFrame + 40],
            [30, 0],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );

          return (
            <div
              key={i}
              style={{
                flex: 1,
                opacity: cardOpacity,
                transform: `translateY(${cardY}px)`,
                background: 'rgba(255,255,255,0.06)',
                border: `1px solid ${card.color}30`,
                borderTop: `3px solid ${card.color}`,
                borderRadius: 12,
                padding: '20px 24px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 32, marginBottom: 10 }}>{card.icon}</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: card.color, marginBottom: 8 }}>
                {card.title}
              </div>
              <div style={{ fontSize: 14, color: '#b0b8cc', lineHeight: 1.5 }}>{card.desc}</div>
            </div>
          );
        })}
      </div>

      <SubtitleDisplay subtitles={section3Subtitles} startFrame={START_FRAME} />
    </div>
  );
};
