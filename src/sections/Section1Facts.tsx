import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { SubtitleDisplay } from '../components/SubtitleDisplay';
import { subtitles } from '../data/subtitles';

const START_FRAME = 1770;
const section1Subtitles = subtitles.filter((s) => s.id.startsWith('s1-'));

interface StatCard {
  number: string;
  unit: string;
  label: string;
  subLabel: string;
  color: string;
  bgColor: string;
  appearFrame: number;
}

const STATS: StatCard[] = [
  {
    number: '500만',
    unit: '+',
    label: '관객 동원',
    subLabel: '아리랑 TV 단독 방송 시청자 수',
    color: '#00cfff',
    bgColor: 'rgba(0,207,255,0.08)',
    appearFrame: 60,
  },
  {
    number: '8억',
    unit: '$',
    label: '경제적 가치',
    subLabel: '공연 및 파생 콘텐츠 총 매출',
    color: '#FFD700',
    bgColor: 'rgba(255,215,0,0.08)',
    appearFrame: 360,
  },
  {
    number: '2,300만',
    unit: '',
    label: '동시 접속자',
    subLabel: '유튜브 라이브 스트리밍 최고 동시 접속',
    color: '#FF6B6B',
    bgColor: 'rgba(255,107,107,0.08)',
    appearFrame: 720,
  },
  {
    number: '47%',
    unit: '',
    label: '비영어권 팬',
    subLabel: '전체 시청자 중 비영어권 국가 비율',
    color: '#c084fc',
    bgColor: 'rgba(192,132,252,0.08)',
    appearFrame: 1080,
  },
];

export const Section1Facts: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - START_FRAME;

  // 섹션 타이틀 애니메이션
  const titleOpacity = interpolate(localFrame, [0, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const titleX = interpolate(localFrame, [0, 40], [-60, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 배경 동적 그래디언트
  const bgShift = interpolate(localFrame, [0, 4114], [0, 30], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: `linear-gradient(${160 + bgShift}deg, #0d1117 0%, #1c2333 50%, #0a0e1a 100%)`,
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
          left: '-10%',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,207,255,0.05) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '-5%',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,215,0,0.04) 0%, transparent 70%)',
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
            background: '#00cfff',
            color: '#0a0e27',
            fontSize: 14,
            fontWeight: 900,
            padding: '6px 14px',
            borderRadius: 4,
            letterSpacing: 2,
          }}
        >
          01
        </div>
        <div style={{ fontSize: 14, color: 'rgba(0,207,255,0.7)', letterSpacing: 4 }}>
          FACTS &amp; NUMBERS
        </div>
      </div>

      {/* 섹션 메인 타이틀 */}
      <div
        style={{
          position: 'absolute',
          top: 120,
          left: 80,
          opacity: titleOpacity,
          transform: `translateX(${titleX}px)`,
        }}
      >
        <div
          style={{
            fontSize: 80,
            fontWeight: 900,
            color: '#ffffff',
            lineHeight: 1.1,
          }}
        >
          역사적 숫자들
        </div>
        <div
          style={{
            fontSize: 28,
            color: '#b0b8cc',
            marginTop: 12,
          }}
        >
          BTS 아리랑 방송이 남긴 기록
        </div>
        {/* 타이틀 하단 구분선 */}
        <div
          style={{
            width: interpolate(localFrame, [30, 120], [0, 340], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            height: 3,
            background: 'linear-gradient(90deg, #00cfff, transparent)',
            marginTop: 20,
            borderRadius: 2,
          }}
        />
      </div>

      {/* 통계 카드 그리드 — 화면 중앙~우측 */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 28,
          width: 860,
        }}
      >
        {STATS.map((stat, i) => {
          const cardOpacity = interpolate(
            localFrame,
            [stat.appearFrame, stat.appearFrame + 40],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );
          const cardY = interpolate(
            localFrame,
            [stat.appearFrame, stat.appearFrame + 40],
            [50, 0],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );
          const cardScale = spring({
            frame: localFrame - stat.appearFrame,
            fps,
            config: { damping: 16, stiffness: 90, mass: 0.8 },
            from: 0.85,
            to: 1,
          });

          return (
            <div
              key={i}
              style={{
                opacity: cardOpacity,
                transform: `translateY(${cardY}px) scale(${cardScale})`,
                background: stat.bgColor,
                border: `1px solid ${stat.color}30`,
                borderTop: `4px solid ${stat.color}`,
                borderRadius: 16,
                padding: '32px 36px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* 카드 배경 글로우 */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: 140,
                  height: 140,
                  borderRadius: '50%',
                  background: `radial-gradient(circle, ${stat.color}12 0%, transparent 70%)`,
                  transform: 'translate(30%, -30%)',
                  pointerEvents: 'none',
                }}
              />

              {/* 큰 숫자 */}
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                <span
                  style={{
                    fontSize: 80,
                    fontWeight: 900,
                    color: stat.color,
                    lineHeight: 1,
                    textShadow: `0 0 30px ${stat.color}50`,
                  }}
                >
                  {stat.number}
                </span>
                {stat.unit && (
                  <span
                    style={{
                      fontSize: 40,
                      fontWeight: 700,
                      color: stat.color,
                      opacity: 0.8,
                    }}
                  >
                    {stat.unit}
                  </span>
                )}
              </div>

              {/* 레이블 */}
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  color: '#ffffff',
                  marginTop: 8,
                }}
              >
                {stat.label}
              </div>

              {/* 서브 레이블 */}
              <div
                style={{
                  fontSize: 14,
                  color: '#b0b8cc',
                  marginTop: 6,
                  lineHeight: 1.5,
                }}
              >
                {stat.subLabel}
              </div>
            </div>
          );
        })}
      </div>

      {/* 자막 — 하단 */}
      <SubtitleDisplay subtitles={section1Subtitles} startFrame={START_FRAME} />
    </div>
  );
};
