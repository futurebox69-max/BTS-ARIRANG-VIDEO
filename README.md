# 🎬 BTS ARIRANG 월드투어 분석 영상
## Remotion + Claude Code 자동 생성 프로젝트

---

## 📋 프로젝트 개요

**분량**: 19분 30초 (1170초)
**해상도**: 1920x1080
**FPS**: 30
**프레임**: 35,100개
**플랫폼**: Remotion (React 기반 비디오 생성)
**자막**: 142개 (나레이션, 제목, 통계)
**음성**: ElevenLabs 손준희 클론음성

---

## 🚀 빠른 시작 (3단계)

### 1️⃣ 프로젝트 초기화
```bash
cd /home/claude/BTS-ARIRANG-VIDEO
npm install
```
**예상 시간**: 5-10분

### 2️⃣ 음성 파일 배치
```bash
# ElevenLabs 손준희 클론음성 (1170초) 준비
mkdir -p src/assets/audio
cp /path/to/narration.mp3 src/assets/audio/narration.mp3
```
⚠️ **필수**: 음성 파일이 정확히 1170초여야 함

### 3️⃣ Claude Code 자동 실행
```bash
# 나머지 섹션 컴포넌트 자동 생성
npx claude-code --task "Generate all section components and start rendering"
```

---

## 📂 프로젝트 구조

```
BTS-ARIRANG-VIDEO/
├── CLAUDE.md                 # Claude Code 작업 지시
├── settings.json             # Claude Code 권한 설정
├── PROGRESS.md               # 진행 상황 추적
├── package.json              # NPM 설정
├── tsconfig.json             # TypeScript 설정
│
├── src/
│   ├── index.tsx            # Remotion 진입점 ✅
│   ├── Composition.tsx       # 메인 영상 컨트롤러 ✅
│   │
│   ├── sections/
│   │   ├── SECTION_TEMPLATE.tsx    # 템플릿 (참조용)
│   │   ├── Opening.tsx             # 오프닝 (0:00~1:30) ✅
│   │   ├── Closing.tsx             # 클로징 (18:00~19:30) ❌ 생성 필요
│   │   ├── Section1-Facts.tsx      # 팩트 (1:30~5:00) ❌ 생성 필요
│   │   ├── Section2-Structure.tsx  # 구조 (5:00~9:00) ❌ 생성 필요
│   │   ├── Section3-Fandom.tsx     # 팬덤 (9:00~13:00) ❌ 생성 필요
│   │   ├── Section4-Changes.tsx    # 변화 (13:00~16:00) ❌ 생성 필요
│   │   └── Section5-Center.tsx     # 중심 (16:00~18:00) ❌ 생성 필요
│   │
│   ├── components/
│   │   └── SubtitleDisplay.tsx     # 자막 렌더링 ✅
│   │
│   ├── data/
│   │   └── subtitles.ts            # 모든 자막 + 타이밍 ✅
│   │
│   └── assets/
│       ├── audio/
│       │   └── narration.mp3        # ElevenLabs 음성 (필수)
│       └── images/
│           ├── reuters-logo.png     # (선택)
│           ├── arirang-album.jpg    # (선택)
│           └── ...
│
├── output/                   # 렌더링 결과물
│   ├── BTS-ARIRANG-final.mp4  # 최종 영상
│   └── preview.mp4            # 테스트 렌더링
│
└── node_modules/             # 의존성 (npm install 후)
```

---

## 🎯 각 단계 상세 가이드

### Phase 1: 프로젝트 초기화

```bash
# 1. 디렉토리 이동
cd /home/claude/BTS-ARIRANG-VIDEO

# 2. 의존성 설치
npm install

# 3. 설치 확인
npm --version
node --version  # 18.0 이상 필요
```

**Remotion CLI 설치 확인**:
```bash
npx remotion --version
# 4.0.65 이상 표시되면 성공
```

---

### Phase 2: 섹션 컴포넌트 자동 생성

Claude Code가 자동으로:
- ✅ Closing.tsx (가장 짧은 섹션부터)
- ✅ Section1~5.tsx (병렬 생성)
- ✅ 각 섹션의 자막 타이밍 검증

**생성 프롬프트**:
```
"Remotion을 사용해 BTS ARIRANG 영상의 나머지 섹션들을 생성하세요:
- Closing.tsx (18:00~19:30, 90초)
- Section1-Facts.tsx (1:30~5:00, 210초)
- Section2-Structure.tsx (5:00~9:00, 240초)
- Section3-Fandom.tsx (9:00~13:00, 240초)
- Section4-Changes.tsx (13:00~16:00, 180초)
- Section5-Center.tsx (16:00~18:00, 120초)

각 섹션은 src/data/subtitles.ts의 자막을 사용합니다.
SECTION_TEMPLATE.tsx를 참조하세요."
```

---

### Phase 3: 프리뷰 및 테스트

#### 웹 인터페이스 프리뷰
```bash
npm start
# http://localhost:3000 접속
# - 자막 타이밍 확인
# - 애니메이션 미리보기
# - 음성 싱크 확인
```

#### 첫 30초 테스트 렌더링
```bash
npm run render:preview
# output/preview.mp4 생성 (약 2-3분)
# 자막, 음성, 해상도 최종 확인
```

---

### Phase 4: 전체 렌더링

```bash
npm run render:full
# output/BTS-ARIRANG-final.mp4 생성
# ⏱️ 예상 시간: 45분~1시간
```

**렌더링 진행 상황 모니터링**:
```bash
# 다른 터미널에서
tail -f PROGRESS.md
# 진행률 업데이트 확인
```

---

## 🎨 커스터마이징 가이드

### 자막 타이밍 조정
```typescript
// src/data/subtitles.ts에서 수정
{
  id: "opening-1",
  text: "텍스트...",
  start: 0,        // 시작 프레임 (30fps)
  end: 900,        // 종료 프레임
  style: "large"   // small, medium, large, bold, highlight
}
```

### 배경색 변경
```typescript
// src/Composition.tsx에서
<div style={{
  background: "linear-gradient(135deg, #0a0e27 0%, #1a1f3a 50%, #0f1419 100%)"
  // 색상 값 변경
}}></div>
```

### 폰트 변경
```typescript
// src/components/SubtitleDisplay.tsx에서
fontFamily: "Malgun Gothic, Arial, sans-serif"
// 다른 폰트로 변경 가능
```

---

## 🔧 문제 해결

### 음성 파일 길이 확인
```bash
# ffprobe 사용 (ffmpeg 설치 필요)
ffprobe -v error -show_entries format=duration \
  -of default=noprint_wrappers=1:nokey=1:novalidate=1 \
  src/assets/audio/narration.mp3

# 결과가 1170에 가까워야 함
```

### 렌더링 실패
```bash
# 1. Node.js 버전 확인 (18.0+)
node --version

# 2. Remotion 재설치
npm install -D remotion

# 3. 캐시 삭제
rm -rf .remotion node_modules/.cache

# 4. 다시 시도
npm run render:full
```

### 자막이 안 보임
```bash
# src/components/SubtitleDisplay.tsx에서 확인:
// 1. opacity가 0이 아닌지 확인
// 2. color와 background color 대비 확인
// 3. z-index가 충분히 높은지 확인
```

---

## 📊 타이밍 레퍼런스

| 섹션 | 시간 | 프레임 | 내용 |
|------|------|--------|------|
| 오프닝 | 0:00~1:30 | 0~2,700 | 주제 제시 |
| 섹션1 | 1:30~5:00 | 2,700~9,000 | 팩트 및 숫자 |
| 섹션2 | 5:00~9:00 | 9,000~16,200 | 4-layer Iceberg |
| 섹션3 | 9:00~13:00 | 16,200~23,400 | 팬덤 구조 |
| 섹션4 | 13:00~16:00 | 23,400~28,800 | 3가지 변화 |
| 섹션5 | 16:00~18:00 | 28,800~32,400 | 중심의 이동 |
| 클로징 | 18:00~19:30 | 32,400~35,100 | 정리 및 마무리 |

---

## 🎯 최종 체크리스트

렌더링 전 확인:
- [ ] npm install 완료
- [ ] 모든 섹션 컴포넌트 생성됨
- [ ] 음성 파일이 정확히 1170초
- [ ] 음성 파일이 src/assets/audio/narration.mp3 위치
- [ ] npm start로 프리뷰 정상 동작
- [ ] 자막이 음성과 일치
- [ ] 첫 30초 테스트 렌더링 성공
- [ ] output/ 폴더 생성됨

---

## 📞 지원 및 문제 해결

**문제가 발생하면**:
1. PROGRESS.md의 "블로커 및 의존성" 섹션 확인
2. 이 README의 "문제 해결" 섹션 참조
3. 음성 파일 길이 재확인
4. npm install 다시 실행
5. CLAUDE.md의 "결정 규칙" 참조

---

## 🚢 최종 출력

✅ **output/BTS-ARIRANG-final.mp4**
- 해상도: 1920x1080
- 분량: 19분 30초
- 음성: ElevenLabs 클론음성 (Korean)
- 자막: 142개 자막 + 애니메이션
- 코덱: H.264 (MP4 컨테이너)

---

**프로젝트 시작 날짜**: 2026-03-29
**예상 완료**: 2026-03-29 (같은 날)
**총 소요 시간**: 약 1시간 (렌더링 포함)

Happy Creating! 🎬✨
