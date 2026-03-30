import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Subtitle } from '../data/subtitles';

interface SubtitleDisplayProps {
  subtitles: Subtitle[];
  startFrame?: number;
}

// 숫자·핵심어에 골드/시안 하이라이트 적용
function renderHighlightedText(text: string, type: string): React.ReactNode {
  // [자막: ...] 형태는 그대로
  if (text.startsWith('[')) return <span>{text}</span>;

  // 숫자+단위 패턴 (500만, 8억, 47%, 1억+, 2,300만, 107개, 100만, 50억, 3조원, 63%, 45곡 등)
  const numPattern = /(\d[\d,.]*\s*(?:만|억|조|%|\+|개|곡|명|달러|원|개국|회|개 도시|배속)?(?:\s*이상|\s*명|\s*달러|\s*원)?)/g;

  // 강조 키워드
  const keywordPattern = /(BTS|ARMY|K-POP|K-팝|케이팝|Weverse|위버스|아리랑|ARIRANG|서울|유엔|UNICEF)/g;

  const highlightColor = type === 'stat' ? '#00cfff' : '#FFD700';
  const keywordColor = '#00cfff';

  // 패턴 합성
  const combined = new RegExp(`(${numPattern.source}|${keywordPattern.source})`, 'g');

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  combined.lastIndex = 0;
  while ((match = combined.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(<span key={lastIndex}>{text.slice(lastIndex, match.index)}</span>);
    }
    const isKeyword = keywordPattern.test(match[0]);
    keywordPattern.lastIndex = 0;
    const color = isKeyword ? keywordColor : highlightColor;
    parts.push(
      <span key={match.index} style={{ color, fontWeight: 700, textShadow: `0 0 12px ${color}66` }}>
        {match[0]}
      </span>
    );
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    parts.push(<span key={lastIndex}>{text.slice(lastIndex)}</span>);
  }
  return parts.length > 0 ? <>{parts}</> : <span>{text}</span>;
}

export const SubtitleDisplay: React.FC<SubtitleDisplayProps> = ({ subtitles, startFrame = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // useCurrentFrame()은 이미 전역 프레임 번호
  const absoluteFrame = frame;

  const activeSubtitles = subtitles.filter(
    (s) => absoluteFrame >= s.start && absoluteFrame <= s.end
  );

  if (activeSubtitles.length === 0) return null;

  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, top: 0, pointerEvents: 'none' }}>
      {activeSubtitles.map((subtitle) => {
        const localF = absoluteFrame - subtitle.start;
        const duration = subtitle.end - subtitle.start;

        // ── 페이드 (공통) ──────────────────────────────
        const fadeIn = interpolate(localF, [0, 8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const fadeOut = interpolate(localF, [duration - 8, duration], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const opacity = Math.min(fadeIn, fadeOut);

        // ── 슬라이드업 (narration) ──────────────────────
        const slideUp = interpolate(localF, [0, 12], [22, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

        // ── 스프링 스케일 (heading / stat) ─────────────
        const scaleSpring = spring({ frame: localF, fps, config: { damping: 18, stiffness: 200, mass: 0.6 } });
        const scale = interpolate(scaleSpring, [0, 1], [0.82, 1]);

        // ── 타입별 스타일 & 위치 ────────────────────────
        if (subtitle.type === 'caption') {
          return (
            <div
              key={subtitle.id}
              style={{
                position: 'absolute',
                bottom: 28,
                left: 0,
                right: 0,
                textAlign: 'center',
                opacity: opacity * 0.7,
                fontFamily: 'Malgun Gothic, Noto Sans KR, Arial, sans-serif',
                fontSize: 20,
                color: '#8a9ab5',
                letterSpacing: 0.5,
                padding: '0 120px',
              }}
            >
              {subtitle.text}
            </div>
          );
        }

        if (subtitle.type === 'heading') {
          return (
            <div
              key={subtitle.id}
              style={{
                position: 'absolute',
                bottom: 110,
                left: 0,
                right: 0,
                textAlign: 'center',
                opacity,
                transform: `scale(${scale})`,
                fontFamily: 'Malgun Gothic, Noto Sans KR, Arial, sans-serif',
                fontSize: subtitle.style === 'highlight' ? 58 : 46,
                fontWeight: 800,
                color: subtitle.style === 'highlight' ? '#00cfff' : '#FFD700',
                letterSpacing: 1,
                textShadow: subtitle.style === 'highlight'
                  ? '0 0 30px rgba(0,207,255,0.5), 0 2px 8px rgba(0,0,0,0.9)'
                  : '0 0 24px rgba(255,215,0,0.4), 0 2px 8px rgba(0,0,0,0.9)',
                padding: '0 80px',
              }}
            >
              {renderHighlightedText(subtitle.text, subtitle.type)}
            </div>
          );
        }

        if (subtitle.type === 'stat') {
          return (
            <div
              key={subtitle.id}
              style={{
                position: 'absolute',
                bottom: 90,
                left: 0,
                right: 0,
                textAlign: 'center',
                opacity,
                transform: `scale(${scale})`,
                fontFamily: 'Malgun Gothic, Noto Sans KR, Arial, sans-serif',
                padding: '0 80px',
              }}
            >
              {/* stat 배경 필 */}
              <div style={{
                display: 'inline-block',
                background: 'linear-gradient(135deg, rgba(0,207,255,0.12), rgba(255,215,0,0.08))',
                border: '1px solid rgba(0,207,255,0.3)',
                borderRadius: 10,
                padding: '10px 32px',
                backdropFilter: 'blur(4px)',
              }}>
                <span style={{
                  fontSize: 40,
                  fontWeight: 800,
                  color: '#ffffff',
                  textShadow: '0 2px 12px rgba(0,0,0,0.9)',
                  letterSpacing: 0.5,
                }}>
                  {renderHighlightedText(subtitle.text, subtitle.type)}
                </span>
              </div>
            </div>
          );
        }

        // narration (기본)
        return (
          <div
            key={subtitle.id}
            style={{
              position: 'absolute',
              bottom: 72,
              left: 0,
              right: 0,
              textAlign: 'center',
              opacity,
              transform: `translateY(${slideUp}px)`,
              fontFamily: 'Malgun Gothic, Noto Sans KR, Arial, sans-serif',
              fontSize: subtitle.style === 'large' ? 42 : subtitle.style === 'bold' ? 46 : 36,
              fontWeight: subtitle.style === 'bold' ? 700 : 500,
              color: '#f0f2f8',
              lineHeight: 1.5,
              letterSpacing: 0.3,
              padding: '0 120px',
              textShadow: '0 2px 16px rgba(0,0,0,0.95), 0 0 40px rgba(0,0,0,0.6)',
            }}
          >
            {renderHighlightedText(subtitle.text, subtitle.type)}
          </div>
        );
      })}
    </div>
  );
};
