# Claude Code: BTS ARIRANG Video Generation

## Mission
Remotion을 사용해 BTS 'ARIRANG' 월드투어 심층분석 19:30 분량 영상 자동 생성.

## 작업 흐름

### Phase 1: 프로젝트 초기화 (자동 실행 가능)
```bash
# Remotion 프로젝트 생성 (대화 없음)
npx create-video@latest . --typescript --no-install
npm install
```
**권한**: write, execute
**판단**: 자동 진행 (오류 시 PROGRESS.md에 기록)

---

## Phase 2: 코드 생성 및 파일 작성

### 2-1. 자막 데이터 생성 (src/data/subtitles.ts)
**내용**: 
- 대본 전체를 타이밍과 함께 구조화
- 각 섹션별 시작시간, 종료시간, 텍스트 포함
- 자막 타입 구분: narration, caption, heading

**예시**:
```typescript
export const subtitles = [
  {
    id: "opening-1",
    type: "narration",
    text: "BTS를 이야기할 때 우리가 가장 먼저 경계해야 할 태도가...",
    start: 0,
    end: 5000,
    style: "large"
  },
  // ... 전체 대본 400+ 줄
]
```
**판단**: 자동 생성, 길이 검증만 필요

### 2-2. Composition.tsx (메인 영상 컨트롤러)
**내용**:
- Remotion Video 시간축 설정 (19:30 = 1170초)
- 각 섹션 컴포넌트 시간 배치
- 음성 오버레이 통합
- 배경 및 텍스트 레이어

**주요 구조**:
```typescript
export const BtsArirangComposition: React.FC = () => {
  return (
    <Composition
      id="BTS-ARIRANG"
      component={MainVideo}
      durationInFrames={29250}  // 19.5초 * 30fps
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
```
**판단**: 자동 생성, fps/width/height 검증

### 2-3. 섹션별 컴포넌트 (5개 파일)
**파일**: 
- Opening.tsx (0:00~1:30)
- Section1Facts.tsx (1:30~5:00)
- Section2Structure.tsx (5:00~9:00)
- Section3Fandom.tsx (9:00~13:00)
- Section4Changes.tsx (13:00~16:00)
- Section5Center.tsx (16:00~18:00)
- Closing.tsx (18:00~19:30)

**각 파일의 구조**:
```typescript
export const [SectionName]: React.FC<{frame: number}> = ({ frame }) => {
  const localFrame = frame - START_FRAME;
  
  return (
    <div style={containerStyle}>
      <SubtitleDisplay 
        subtitles={sectionSubtitles}
        currentFrame={localFrame}
      />
      <BackgroundAnimation frame={localFrame} />
    </div>
  );
};
```

**판단**: 자동 병렬 생성 (7개 파일 동시 작성), 타이밍 검증 필수

---

## Phase 3: 에셋 통합

### 3-1. 음성 오버레이 준비
**입력**: ElevenLabs 손준희 클론음성 (19:30 분량)
**형식**: MP3 또는 WAV
**위치**: `src/assets/audio/narration.mp3`
**작업**: 파일 위치 확인 후 Remotion에 통합
**판단**: 파일 존재 여부 확인, 없으면 PROGRESS.md에 "음성파일 필요" 기록

### 3-2. 자막 이미지/아이콘
**필요한 자막 시각화**:
- Reuters 로고
- IFPI 로고
- Weverse 인터페이스 스크린샷
- 4-layer Iceberg 다이어그램
- 지리적 지도 (서울 → 세계)

**위치**: `src/assets/images/`
**판단**: 자동 생성 불가, PROGRESS.md에 "자산 필요 리스트" 작성

---

## Phase 4: 렌더링 및 검증

### 4-1. 로컬 테스트 렌더링
```bash
npm run start
# Remotion CLI 통해 프리뷰 확인
# → 자막 타이밍 검증
# → 음성 싱크 확인
```
**판단**: 자동 실행, 콘솔 로그 PROGRESS.md에 저장

### 4-2. 전체 렌더링
```bash
npx remotion render src/Composition.tsx BTS-ARIRANG \
  --codec=h264 \
  --audio-codec=aac \
  --output=output/BTS-ARIRANG-final.mp4
```
**판단**: 시간 소요 (30분~1시간), 진행률 추적

---

## 핵심 타이밍 데이터
```
오프닝:    0:00 ~ 1:30  (90초)
섹션1:    1:30 ~ 5:00  (210초)
섹션2:    5:00 ~ 9:00  (240초)
섹션3:    9:00 ~ 13:00 (240초)
섹션4:   13:00 ~ 16:00 (180초)
섹션5:   16:00 ~ 18:00 (120초)
클로징:   18:00 ~ 19:30 (90초)
───────────────────────────
합계:             1170초 (19분 30초)
```

Remotion fps=30 기준:
- 1초 = 30 프레임
- 총 프레임 = 1170 × 30 = **35,100 프레임**

---

## 결정 규칙

### ✅ 자동으로 진행 (판단 없음)
- 파일 생성/수정 (코드, 타이밍 데이터)
- 패키지 설치
- 자동 테스트 렌더링 (짧은 구간, 예: 첫 30초)
- 타이밍 검증 (계산 기반)
- 에러 로그 PROGRESS.md 기록

### ⚠️ PROGRESS.md에 기록하고 판단 대기
- 자산 파일 미존재 (이미지, 음성)
- 렌더링 에러 (콘솔 메시지)
- 전체 렌더링 시작 (시간 소요 확인)
- 외부 API 호출 필요 (ElevenLabs, Replicate 등)

---

## 파일 생성 우선순위

**Phase 2 (병렬 실행 가능)**:
1. subtitles.ts (모든 자막 데이터)
2. Composition.tsx (메인 진입점)
3. Opening.tsx + Closing.tsx (가장 짧은 섹션)
4. Section1~5.tsx (중간 크기 순)
5. utils/timing.ts (헬퍼 함수)

**Phase 3**:
6. 자산 준비 (외부 의존성)

**Phase 4**:
7. 테스트 렌더링 → 전체 렌더링

---

## 성공 기준
✅ 1170초 (19:30) 분량의 영상 생성
✅ 대본과 자막 100% 싱크
✅ 음성 오버레이 통합
✅ 자막 시각화 및 애니메이션
✅ MP4 파일 (H.264 codec) 산출

---

## 블로커 및 의존성
- **음성 파일**: ElevenLabs 손준희 클론음성 (필수)
- **자산 이미지**: Reuters/IFPI 로고, 다이어그램 (권장)
- **Remotion 버전**: ^4.0 이상 필요
- **Node.js**: 18.0 이상 필요

---

## 시작 명령어
```bash
cd /path/to/BTS-ARIRANG-VIDEO
npm install
npx claude-code --task "Phase 1 프로젝트 초기화"
```

---

**Last Updated**: 2026-03-29
**Task Owner**: 손준희 목사님 (LoginFuture Ministry)
