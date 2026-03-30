import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { SubtitleDisplay } from '../components/SubtitleDisplay';
import { subtitles } from '../data/subtitles';

const START_FRAME = 18847;
const section5Subtitles = subtitles.filter((s) => s.id.startsWith('s5-'));

// 위도·경도 → 화면 비율 (단순화된 메르카토르)
function latLngToXY(lat: number, lng: number): { x: number; y: number } {
  const x = ((lng + 180) / 360) * 100;
  const y = ((90 - lat) / 180) * 100;
  return { x, y };
}

const CITIES = [
  { name: 'New York', lat: 40.7, lng: -74.0, color: '#00cfff', size: 6 },
  { name: 'London', lat: 51.5, lng: -0.1, color: '#00cfff', size: 6 },
  { name: 'Paris', lat: 48.9, lng: 2.4, color: '#00cfff', size: 5 },
  { name: 'Tokyo', lat: 35.7, lng: 139.7, color: '#00cfff', size: 7 },
  { name: 'Sydney', lat: -33.9, lng: 151.2, color: '#00cfff', size: 5 },
  { name: 'São Paulo', lat: -23.5, lng: -46.6, color: '#00cfff', size: 5 },
  { name: 'Seoul', lat: 37.6, lng: 126.9, color: '#FFD700', size: 14 },
];

export const Section5Center: React.FC = () => {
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

  // 서울 글로우 펄스
  const seoulPulse = Math.sin((localFrame / 45) * Math.PI) * 0.4 + 0.6;

  // 63% 카드
  const pctCardOpacity = interpolate(localFrame, [180, 270], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pctCardScale = spring({
    frame: localFrame - 180,
    fps,
    config: { damping: 14, stiffness: 90, mass: 0.9 },
    from: 0.6,
    to: 1,
  });

  // 3조원 카드
  const trillCardOpacity = interpolate(localFrame, [480, 570], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const trillCardScale = spring({
    frame: localFrame - 480,
    fps,
    config: { damping: 14, stiffness: 90, mass: 0.9 },
    from: 0.6,
    to: 1,
  });

  // 서울 강조 라인
  const seoulLineProgress = interpolate(localFrame, [60, 180], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 지도 컨테이너
  const mapWidth = 900;
  const mapHeight = 440;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(180deg, #060d1a 0%, #0c1a2e 50%, #040810 100%)',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'Malgun Gothic, Noto Sans KR, Arial, sans-serif',
      }}
    >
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
            background: '#c084fc',
            color: '#0a0e27',
            fontSize: 14,
            fontWeight: 900,
            padding: '6px 14px',
            borderRadius: 4,
            letterSpacing: 2,
          }}
        >
          05
        </div>
        <div style={{ fontSize: 14, color: 'rgba(192,132,252,0.7)', letterSpacing: 4 }}>
          CENTER SHIFT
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
          중심의
          <br />
          이동
        </div>
        <div style={{ fontSize: 26, color: '#b0b8cc', marginTop: 12 }}>
          서울이 세계 팝 문화의 중심으로
        </div>
        <div
          style={{
            width: interpolate(localFrame, [30, 120], [0, 240], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            height: 3,
            background: 'linear-gradient(90deg, #c084fc, transparent)',
            marginTop: 20,
            borderRadius: 2,
          }}
        />
      </div>

      {/* 세계지도 도트 시각화 */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-10%, -50%)',
          width: mapWidth,
          height: mapHeight,
        }}
      >
        {/* 지도 배경 격자선 */}
        <svg
          style={{ position: 'absolute', inset: 0, opacity: 0.08 }}
          width={mapWidth}
          height={mapHeight}
          viewBox={`0 0 ${mapWidth} ${mapHeight}`}
        >
          {/* 위도선 */}
          {[0, 25, 50, 75, 100].map((pct) => (
            <line
              key={`lat-${pct}`}
              x1={0}
              y1={(pct / 100) * mapHeight}
              x2={mapWidth}
              y2={(pct / 100) * mapHeight}
              stroke="#ffffff"
              strokeWidth="0.5"
            />
          ))}
          {/* 경도선 */}
          {[0, 20, 40, 60, 80, 100].map((pct) => (
            <line
              key={`lng-${pct}`}
              x1={(pct / 100) * mapWidth}
              y1={0}
              x2={(pct / 100) * mapWidth}
              y2={mapHeight}
              stroke="#ffffff"
              strokeWidth="0.5"
            />
          ))}
        </svg>

        {/* 도시 도트들 */}
        {CITIES.map((city, i) => {
          const pos = latLngToXY(city.lat, city.lng);
          const px = (pos.x / 100) * mapWidth;
          const py = (pos.y / 100) * mapHeight;
          const isSeoul = city.name === 'Seoul';
          const dotOpacity = interpolate(localFrame, [20 + i * 10, 60 + i * 10], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          return (
            <div key={city.name}>
              {/* 서울 연결선 */}
              {!isSeoul && (
                <svg
                  style={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' }}
                  width={mapWidth}
                  height={mapHeight}
                >
                  <line
                    x1={px}
                    y1={py}
                    x2={(latLngToXY(37.6, 126.9).x / 100) * mapWidth}
                    y2={(latLngToXY(37.6, 126.9).y / 100) * mapHeight}
                    stroke={`rgba(255,215,0,${seoulLineProgress * 0.15})`}
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                </svg>
              )}

              {/* 도시 점 */}
              <div
                style={{
                  position: 'absolute',
                  left: px,
                  top: py,
                  transform: 'translate(-50%, -50%)',
                  opacity: dotOpacity,
                }}
              >
                {isSeoul && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      transform: `translate(-50%, -50%) scale(${1 + seoulPulse * 1.5})`,
                      width: city.size * 3,
                      height: city.size * 3,
                      borderRadius: '50%',
                      background: 'rgba(255,215,0,0.15)',
                      left: '50%',
                      top: '50%',
                    }}
                  />
                )}
                <div
                  style={{
                    width: city.size,
                    height: city.size,
                    borderRadius: '50%',
                    background: city.color,
                    boxShadow: isSeoul
                      ? `0 0 ${20 * seoulPulse}px ${city.color}, 0 0 ${40 * seoulPulse}px ${city.color}80`
                      : `0 0 6px ${city.color}60`,
                  }}
                />
                {isSeoul && (
                  <div
                    style={{
                      position: 'absolute',
                      top: -28,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      whiteSpace: 'nowrap',
                      fontSize: 14,
                      fontWeight: 900,
                      color: '#FFD700',
                      textShadow: '0 0 10px rgba(255,215,0,0.8)',
                    }}
                  >
                    서울 / SEOUL
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 63% 통계 카드 */}
      <div
        style={{
          position: 'absolute',
          bottom: '30%',
          left: 80,
          opacity: pctCardOpacity,
          transform: `scale(${pctCardScale})`,
          transformOrigin: 'bottom left',
        }}
      >
        <div
          style={{
            background: 'rgba(0,207,255,0.08)',
            border: '1px solid rgba(0,207,255,0.25)',
            borderTop: '4px solid #00cfff',
            borderRadius: 16,
            padding: '24px 32px',
            textAlign: 'center',
            minWidth: 200,
          }}
        >
          <div
            style={{
              fontSize: 90,
              fontWeight: 900,
              color: '#00cfff',
              lineHeight: 1,
              textShadow: '0 0 40px rgba(0,207,255,0.6)',
            }}
          >
            63%
          </div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#ffffff', marginTop: 8 }}>
            해외 관람객 비율
          </div>
          <div style={{ fontSize: 13, color: '#b0b8cc', marginTop: 4 }}>
            아리랑 방송 시청자 기준
          </div>
        </div>
      </div>

      {/* 3조원 통계 카드 */}
      <div
        style={{
          position: 'absolute',
          bottom: '12%',
          left: 80,
          opacity: trillCardOpacity,
          transform: `scale(${trillCardScale})`,
          transformOrigin: 'bottom left',
        }}
      >
        <div
          style={{
            background: 'rgba(255,215,0,0.08)',
            border: '1px solid rgba(255,215,0,0.25)',
            borderTop: '4px solid #FFD700',
            borderRadius: 16,
            padding: '24px 32px',
            textAlign: 'center',
            minWidth: 200,
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 900,
              color: '#FFD700',
              lineHeight: 1,
              textShadow: '0 0 40px rgba(255,215,0,0.6)',
            }}
          >
            3조원
          </div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#ffffff', marginTop: 8 }}>
            K-팝 수출 경제 효과
          </div>
          <div style={{ fontSize: 13, color: '#b0b8cc', marginTop: 4 }}>연간 한국 문화 수출 가치</div>
        </div>
      </div>

      <SubtitleDisplay subtitles={section5Subtitles} startFrame={START_FRAME} />
    </div>
  );
};
