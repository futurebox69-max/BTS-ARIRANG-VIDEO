import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { SubtitleDisplay } from '../components/SubtitleDisplay';
import { subtitles } from '../data/subtitles';

const START_FRAME = 5884;
const section2Subtitles = subtitles.filter((s) => s.id.startsWith('s2-'));

interface IcebergLayer {
  label: string;
  desc: string;
  color: string;
  widthPct: number;
  heightPx: number;
  appearFrame: number;
  isAboveWater: boolean;
}

const LAYERS: IcebergLayer[] = [
  {
    label: 'Layer 1: 음악 & 퍼포먼스',
    desc: '눈에 보이는 것 — 공연, 음원, 뮤직비디오',
    color: '#00cfff',
    widthPct: 38,
    heightPx: 80,
    appearFrame: 60,
    isAboveWater: true,
  },
  {
    label: 'Layer 2: 내러티브 & 세계관',
    desc: '스토리텔링, BU(BTS Universe), 가사 메시지',
    color: '#4ecdc4',
    widthPct: 54,
    heightPx: 100,
    appearFrame: 360,
    isAboveWater: false,
  },
  {
    label: 'Layer 3: 커뮤니티 & 플랫폼',
    desc: 'ARMY 자체 생태계, 위버스, 팬 창작물',
    color: '#FFD700',
    widthPct: 72,
    heightPx: 120,
    appearFrame: 720,
    isAboveWater: false,
  },
  {
    label: 'Layer 4: 문화 & 사회적 의미',
    desc: 'K-팝의 글로벌화, 언어 장벽 해체, 문화 외교',
    color: '#FF6B6B',
    widthPct: 90,
    heightPx: 140,
    appearFrame: 1080,
    isAboveWater: false,
  },
];

export const Section2Structure: React.FC = () => {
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

  // 수면선 (Layer 1 아래)
  const waterLineOpacity = interpolate(localFrame, [20, 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 요약 텍스트 — 모든 레이어 등장 후
  const summaryOpacity = interpolate(localFrame, [1500, 1620], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(180deg, #060a14 0%, #0d1a2e 40%, #051020 100%)',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'Malgun Gothic, Noto Sans KR, Arial, sans-serif',
      }}
    >
      {/* 배경 물결 효과 */}
      <div
        style={{
          position: 'absolute',
          bottom: '0%',
          left: 0,
          right: 0,
          height: '55%',
          background:
            'linear-gradient(180deg, rgba(0,30,60,0.0) 0%, rgba(0,20,50,0.5) 30%, rgba(0,10,30,0.8) 100%)',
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
            background: '#4ecdc4',
            color: '#0a0e27',
            fontSize: 14,
            fontWeight: 900,
            padding: '6px 14px',
            borderRadius: 4,
            letterSpacing: 2,
          }}
        >
          02
        </div>
        <div style={{ fontSize: 14, color: 'rgba(78,205,196,0.7)', letterSpacing: 4 }}>
          4-LAYER STRUCTURE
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
          빙산 구조
        </div>
        <div style={{ fontSize: 28, color: '#b0b8cc', marginTop: 12 }}>
          보이는 것과 보이지 않는 것
        </div>
        <div
          style={{
            width: interpolate(localFrame, [30, 120], [0, 320], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            height: 3,
            background: 'linear-gradient(90deg, #4ecdc4, transparent)',
            marginTop: 20,
            borderRadius: 2,
          }}
        />
      </div>

      {/* 빙산 다이어그램 — 화면 중앙 */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -44%)',
          width: 860,
        }}
      >
        {/* 수면선 */}
        <div
          style={{
            opacity: waterLineOpacity,
            position: 'relative',
            marginBottom: 0,
          }}
        >
          <div
            style={{
              textAlign: 'center',
              fontSize: 13,
              color: 'rgba(0,207,255,0.5)',
              letterSpacing: 6,
              marginBottom: 6,
            }}
          >
            — — — 수 면 — — —
          </div>
          <div
            style={{
              height: 2,
              background: 'linear-gradient(90deg, transparent, rgba(0,207,255,0.4), transparent)',
              marginBottom: 0,
            }}
          />
        </div>

        {/* 레이어들 */}
        {LAYERS.map((layer, i) => {
          const layerOpacity = interpolate(
            localFrame,
            [layer.appearFrame, layer.appearFrame + 40],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );
          const layerScale = spring({
            frame: localFrame - layer.appearFrame,
            fps,
            config: { damping: 18, stiffness: 100, mass: 0.7 },
            from: 0.7,
            to: 1,
          });
          const textOpacity = interpolate(
            localFrame,
            [layer.appearFrame + 30, layer.appearFrame + 80],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );

          return (
            <div
              key={i}
              style={{
                opacity: layerOpacity,
                transform: `scaleY(${layerScale})`,
                transformOrigin: 'top center',
                display: 'flex',
                alignItems: 'stretch',
                marginBottom: 3,
              }}
            >
              {/* 레이어 블록 */}
              <div
                style={{
                  width: `${layer.widthPct}%`,
                  height: layer.heightPx,
                  marginLeft: `${(100 - layer.widthPct) / 2}%`,
                  background: layer.isAboveWater
                    ? `linear-gradient(135deg, ${layer.color}dd, ${layer.color}88)`
                    : `linear-gradient(135deg, ${layer.color}55, ${layer.color}33)`,
                  border: `1px solid ${layer.color}60`,
                  borderRadius: i === 0 ? '8px 8px 0 0' : i === LAYERS.length - 1 ? '0 0 8px 8px' : 0,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* 레이어 내부 글로우 */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: `radial-gradient(ellipse at center, ${layer.color}20 0%, transparent 70%)`,
                    pointerEvents: 'none',
                  }}
                />
                <div
                  style={{
                    opacity: textOpacity,
                    textAlign: 'center',
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  <div
                    style={{
                      fontSize: 18,
                      fontWeight: 700,
                      color: layer.isAboveWater ? '#0a0e27' : '#ffffff',
                    }}
                  >
                    {layer.label}
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: layer.isAboveWater ? 'rgba(10,14,39,0.75)' : '#b0b8cc',
                      marginTop: 4,
                    }}
                  >
                    {layer.desc}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 요약 텍스트 — 모든 레이어 등장 후 */}
      <div
        style={{
          position: 'absolute',
          bottom: '15%',
          left: '50%',
          transform: 'translateX(-50%)',
          opacity: summaryOpacity,
          textAlign: 'center',
          width: 700,
        }}
      >
        <div
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: 12,
            padding: '20px 32px',
          }}
        >
          <div style={{ fontSize: 18, color: '#FFD700', fontWeight: 700, marginBottom: 8 }}>
            핵심 인사이트
          </div>
          <div style={{ fontSize: 16, color: '#b0b8cc', lineHeight: 1.6 }}>
            BTS의 성공은 표면적인 음악 퍼포먼스 이면에
            <br />
            3개의 보이지 않는 레이어가 뒷받침하고 있다
          </div>
        </div>
      </div>

      <SubtitleDisplay subtitles={section2Subtitles} startFrame={START_FRAME} />
    </div>
  );
};
