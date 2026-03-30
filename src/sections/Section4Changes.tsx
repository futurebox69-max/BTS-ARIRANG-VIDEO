import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { SubtitleDisplay } from '../components/SubtitleDisplay';
import { subtitles } from '../data/subtitles';

const START_FRAME = 15308;
const section4Subtitles = subtitles.filter((s) => s.id.startsWith('s4-'));

interface ChangeItem {
  num: string;
  icon: string;
  title: string;
  before: string;
  after: string;
  color: string;
  appearFrame: number;
}

const CHANGES: ChangeItem[] = [
  {
    num: '01',
    icon: '🌐',
    title: '언어 장벽 붕괴',
    before: '영어 = 글로벌 팝의 전제 조건',
    after: '한국어 가사가 빌보드 1위 달성',
    color: '#00cfff',
    appearFrame: 60,
  },
  {
    num: '02',
    icon: '📱',
    title: '팬 플랫폼 재정의',
    before: '팬은 콘텐츠 소비자',
    after: '팬이 콘텐츠 생산·유통 주체로',
    color: '#FFD700',
    appearFrame: 480,
  },
  {
    num: '03',
    icon: '🏛️',
    title: '아티스트 정치 참여',
    before: '아티스트는 엔터테이너만',
    after: 'UN 연설·사회적 메시지 직접 발신',
    color: '#FF6B6B',
    appearFrame: 960,
  },
];

export const Section4Changes: React.FC = () => {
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

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(160deg, #0a1520 0%, #141e30 60%, #0f0a15 100%)',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'Malgun Gothic, Noto Sans KR, Arial, sans-serif',
      }}
    >
      {/* 배경 데코 */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          right: '-5%',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,207,255,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '5%',
          left: '-5%',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,107,107,0.04) 0%, transparent 70%)',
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
            background: '#FF6B6B',
            color: '#0a0e27',
            fontSize: 14,
            fontWeight: 900,
            padding: '6px 14px',
            borderRadius: 4,
            letterSpacing: 2,
          }}
        >
          04
        </div>
        <div style={{ fontSize: 14, color: 'rgba(255,107,107,0.7)', letterSpacing: 4 }}>
          THREE REVOLUTIONS
        </div>
      </div>

      {/* 메인 타이틀 */}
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
          BTS가 바꾼
          <br />
          3가지
        </div>
        <div style={{ fontSize: 28, color: '#b0b8cc', marginTop: 12 }}>
          K-팝이 세계를 재편한 방식
        </div>
        <div
          style={{
            width: interpolate(localFrame, [30, 120], [0, 280], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            height: 3,
            background: 'linear-gradient(90deg, #FF6B6B, transparent)',
            marginTop: 20,
            borderRadius: 2,
          }}
        />
      </div>

      {/* 변화 카드 3개 — 중앙 세로 배열 */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          width: 880,
        }}
      >
        {CHANGES.map((change, i) => {
          const cardOpacity = interpolate(
            localFrame,
            [change.appearFrame, change.appearFrame + 45],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );
          const cardX = interpolate(
            localFrame,
            [change.appearFrame, change.appearFrame + 45],
            [-80, 0],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );
          const cardScale = spring({
            frame: localFrame - change.appearFrame,
            fps,
            config: { damping: 16, stiffness: 90, mass: 0.8 },
            from: 0.9,
            to: 1,
          });

          const arrowOpacity = interpolate(
            localFrame,
            [change.appearFrame + 30, change.appearFrame + 80],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );

          return (
            <div
              key={i}
              style={{
                opacity: cardOpacity,
                transform: `translateX(${cardX}px) scale(${cardScale})`,
                background: 'rgba(255,255,255,0.06)',
                border: `1px solid ${change.color}30`,
                borderLeft: `6px solid ${change.color}`,
                borderRadius: 16,
                padding: '24px 32px',
                display: 'flex',
                alignItems: 'center',
                gap: 24,
              }}
            >
              {/* 번호 + 아이콘 */}
              <div style={{ textAlign: 'center', minWidth: 70 }}>
                <div
                  style={{
                    fontSize: 11,
                    color: change.color,
                    letterSpacing: 2,
                    marginBottom: 6,
                    opacity: 0.7,
                  }}
                >
                  CHANGE
                </div>
                <div
                  style={{
                    fontSize: 36,
                    fontWeight: 900,
                    color: change.color,
                    lineHeight: 1,
                    textShadow: `0 0 20px ${change.color}50`,
                  }}
                >
                  {change.num}
                </div>
                <div style={{ fontSize: 26, marginTop: 6 }}>{change.icon}</div>
              </div>

              {/* 구분선 */}
              <div
                style={{
                  width: 1,
                  alignSelf: 'stretch',
                  background: `linear-gradient(180deg, transparent, ${change.color}40, transparent)`,
                }}
              />

              {/* 타이틀 */}
              <div style={{ minWidth: 180 }}>
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 700,
                    color: change.color,
                    marginBottom: 4,
                  }}
                >
                  {change.title}
                </div>
              </div>

              {/* BEFORE → AFTER */}
              <div
                style={{
                  flex: 1,
                  opacity: arrowOpacity,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                }}
              >
                <div
                  style={{
                    flex: 1,
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 8,
                    padding: '10px 14px',
                  }}
                >
                  <div style={{ fontSize: 11, color: '#b0b8cc', letterSpacing: 2, marginBottom: 4 }}>
                    BEFORE
                  </div>
                  <div style={{ fontSize: 15, color: '#9ca3af' }}>{change.before}</div>
                </div>

                <div
                  style={{
                    fontSize: 20,
                    color: change.color,
                    fontWeight: 900,
                  }}
                >
                  →
                </div>

                <div
                  style={{
                    flex: 1,
                    background: `${change.color}12`,
                    border: `1px solid ${change.color}30`,
                    borderRadius: 8,
                    padding: '10px 14px',
                  }}
                >
                  <div style={{ fontSize: 11, color: change.color, letterSpacing: 2, marginBottom: 4, opacity: 0.8 }}>
                    AFTER
                  </div>
                  <div style={{ fontSize: 15, color: '#ffffff', fontWeight: 600 }}>{change.after}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <SubtitleDisplay subtitles={section4Subtitles} startFrame={START_FRAME} />
    </div>
  );
};
