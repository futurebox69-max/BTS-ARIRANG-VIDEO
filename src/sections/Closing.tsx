import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { SubtitleDisplay } from '../components/SubtitleDisplay';
import { subtitles } from '../data/subtitles';

const START_FRAME = 21214;
const END_FRAME = 22983;
const closingSubtitles = subtitles.filter((s) => s.id.startsWith('cl-'));

const SUMMARY_ITEMS = [
  {
    num: '01',
    label: '팩트: 역사적 규모',
    detail: '500만+ 관객, 8억$ 매출, 2300만 동시접속',
    color: '#00cfff',
    appearFrame: 60,
  },
  {
    num: '02',
    label: '구조: 4층 빙산',
    detail: '음악 아래 3개의 보이지 않는 레이어',
    color: '#4ecdc4',
    appearFrame: 180,
  },
  {
    num: '03',
    label: '팬덤: 공동 창작자',
    detail: '1억+ ARMY, 107개 언어 자발적 확산',
    color: '#FFD700',
    appearFrame: 300,
  },
  {
    num: '04',
    label: '변화: 3가지 혁명',
    detail: '언어·플랫폼·정치 참여의 패러다임 전환',
    color: '#FF6B6B',
    appearFrame: 420,
  },
  {
    num: '05',
    label: '중심: 서울의 부상',
    detail: '63% 해외 관람객, 3조원 경제 효과',
    color: '#c084fc',
    appearFrame: 540,
  },
];

export const Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - START_FRAME;
  const totalLocalFrames = END_FRAME - START_FRAME; // 1769 frames

  // 전체 페이드아웃 — 끝 60프레임
  const fadeOut = interpolate(localFrame, [totalLocalFrames - 90, totalLocalFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 배경 글로우 빌드업
  const bgGlow = interpolate(localFrame, [0, 600], [0, 0.1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // BTS 로고 등장
  const logoOpacity = interpolate(localFrame, [0, 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const logoScale = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 80, mass: 1 },
    from: 0.7,
    to: 1,
  });

  // CTA 등장
  const ctaOpacity = interpolate(localFrame, [780, 900], [0, 1], {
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
        opacity: fadeOut,
        fontFamily: 'Malgun Gothic, Noto Sans KR, Arial, sans-serif',
      }}
    >
      {/* 배경 방사형 글로우 */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 1000,
          height: 1000,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(255,215,0,${bgGlow}) 0%, transparent 65%)`,
          pointerEvents: 'none',
        }}
      />

      {/* BTS 로고 — 좌측 상단 */}
      <div
        style={{
          position: 'absolute',
          top: 60,
          left: 80,
          opacity: logoOpacity,
          transform: `scale(${logoScale})`,
          transformOrigin: 'top left',
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: 900,
            color: '#FFD700',
            letterSpacing: 8,
            textShadow: '0 0 30px rgba(255,215,0,0.5)',
            lineHeight: 1,
          }}
        >
          BTS
        </div>
        <div style={{ fontSize: 20, color: '#00cfff', letterSpacing: 8, marginTop: 4 }}>
          ARIRANG
        </div>
      </div>

      {/* 요약 제목 */}
      <div
        style={{
          position: 'absolute',
          top: 200,
          left: 80,
          opacity: interpolate(localFrame, [30, 90], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        <div style={{ fontSize: 44, fontWeight: 700, color: '#ffffff' }}>오늘의 핵심 요약</div>
        <div
          style={{
            width: interpolate(localFrame, [60, 180], [0, 280], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            height: 2,
            background: 'linear-gradient(90deg, #FFD700, transparent)',
            marginTop: 12,
            borderRadius: 2,
          }}
        />
      </div>

      {/* 요약 아이템 리스트 */}
      <div
        style={{
          position: 'absolute',
          top: 300,
          left: 80,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          width: 680,
        }}
      >
        {SUMMARY_ITEMS.map((item, i) => {
          const itemOpacity = interpolate(
            localFrame,
            [item.appearFrame, item.appearFrame + 40],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );
          const itemX = interpolate(
            localFrame,
            [item.appearFrame, item.appearFrame + 40],
            [-40, 0],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );

          return (
            <div
              key={i}
              style={{
                opacity: itemOpacity,
                transform: `translateX(${itemX}px)`,
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                background: 'rgba(255,255,255,0.05)',
                border: `1px solid ${item.color}25`,
                borderLeft: `4px solid ${item.color}`,
                borderRadius: 10,
                padding: '14px 20px',
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 900,
                  color: item.color,
                  minWidth: 28,
                  textAlign: 'center',
                }}
              >
                {item.num}
              </div>
              <div>
                <div style={{ fontSize: 18, fontWeight: 700, color: item.color }}>{item.label}</div>
                <div style={{ fontSize: 13, color: '#b0b8cc', marginTop: 3 }}>{item.detail}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA 영역 — 우측 */}
      <div
        style={{
          position: 'absolute',
          right: 100,
          top: '50%',
          transform: 'translateY(-50%)',
          opacity: ctaOpacity,
          textAlign: 'center',
          width: 360,
        }}
      >
        {/* 구독 버튼 시각화 */}
        <div
          style={{
            background: '#FF0000',
            borderRadius: 12,
            padding: '20px 40px',
            marginBottom: 20,
            boxShadow: '0 0 30px rgba(255,0,0,0.3)',
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 900, color: '#ffffff' }}>🔔 구독</div>
          <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 4 }}>
            새 영상 알림 받기
          </div>
        </div>

        {/* 좋아요 */}
        <div
          style={{
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: 12,
            padding: '16px 32px',
            marginBottom: 20,
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 700, color: '#ffffff' }}>👍 좋아요</div>
          <div style={{ fontSize: 13, color: '#b0b8cc', marginTop: 4 }}>
            영상이 도움이 됐다면
          </div>
        </div>

        {/* 다음 영상 예고 */}
        <div
          style={{
            background: 'rgba(255,215,0,0.08)',
            border: '1px solid rgba(255,215,0,0.2)',
            borderRadius: 12,
            padding: '16px 24px',
          }}
        >
          <div style={{ fontSize: 13, color: '#FFD700', letterSpacing: 2, marginBottom: 6 }}>
            NEXT VIDEO
          </div>
          <div style={{ fontSize: 15, color: '#ffffff', fontWeight: 600 }}>
            K-팝 글로벌화의 다음 챕터
          </div>
        </div>
      </div>

      {/* 하단 워터마크 */}
      <div
        style={{
          position: 'absolute',
          bottom: 36,
          left: '50%',
          transform: 'translateX(-50%)',
          opacity: interpolate(localFrame, [900, 1080], [0, 0.5], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          color: '#b0b8cc',
          fontSize: 13,
          letterSpacing: 3,
          textAlign: 'center',
        }}
      >
        BTS ARIRANG — 분석 영상 시리즈
      </div>

      <SubtitleDisplay subtitles={closingSubtitles} startFrame={START_FRAME} />
    </div>
  );
};
