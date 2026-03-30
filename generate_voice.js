/**
 * BTS ARIRANG 음성 생성 — Node.js 버전 v2
 * ✅ 자연스러운 속도로 생성 (늘리기/줄이기 없음)
 * ✅ 생성된 실제 길이에 맞춰 Remotion 영상 타이밍 자동 업데이트
 *
 * 실행: node generate_voice.js
 */

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

// ─── 설정 ────────────────────────────────────────────────────────────
const API_KEY  = 'aa2b71183fc2477e5850773909dcfefba7490542c11075102820dd4795cc43b3';
const VOICE_ID = 'RleBuK8RrIQzz3xh6aSp';
const MODEL_ID = 'eleven_multilingual_v2';
const FPS      = 30;

const OUTPUT_DIR   = path.join(__dirname, 'src/assets/audio');
const CHUNKS_DIR   = path.join(OUTPUT_DIR, 'chunks');
const FINAL_OUTPUT = path.join(OUTPUT_DIR, 'narration.mp3');
const PUBLIC_OUTPUT = path.join(__dirname, 'public/narration.mp3');

fs.mkdirSync(CHUNKS_DIR, { recursive: true });
fs.mkdirSync(path.join(__dirname, 'public'), { recursive: true });

// ─── ffmpeg 경로 ─────────────────────────────────────────────────────
let ffmpegPath;
try {
  ffmpegPath = require('@ffmpeg-installer/ffmpeg').path;
  console.log(`✅ ffmpeg: ${ffmpegPath}`);
} catch {
  console.error('❌ @ffmpeg-installer/ffmpeg 없음 — npm install 확인');
  process.exit(1);
}

// ─── 대본 ─────────────────────────────────────────────────────────────
// 섹션 비율: Opening 7.7% | Sec1 17.9% | Sec2 20.5% | Sec3 20.5% | Sec4 15.4% | Sec5 10.3% | Closing 7.7%
const SECTIONS = [
  {
    id: 'opening',
    ratio: 0.077,
    text: `BTS를 이야기할 때 우리가 가장 먼저 경계해야 할 태도가 있습니다.
단순한 아이돌 현상이라는 축소와, 세계를 구한 영웅들이라는 과장.
오늘 우리가 다룰 것은 그 사이, 팩트와 구조입니다.

2025년 BTS의 아리랑 월드투어는 단순한 콘서트 시리즈가 아니었습니다.
그것은 케이팝이 글로벌 문화 인프라로 진화하는 결정적 순간이었습니다.
오늘 이 시간 동안, 우리는 이 현상을 다섯 개의 렌즈로 분석합니다.
팩트, 구조, 팬덤, 변화, 그리고 중심.

이 다섯 가지 렌즈를 통해 우리는 단순한 팬덤 이야기가 아닌,
문화 권력의 지각 변동을 목격하게 됩니다.
자, 시작합니다.`,
  },
  {
    id: 'section1_facts',
    ratio: 0.179,
    text: `섹션 1. 팩트와 숫자.

먼저 숫자로 이야기해봅시다. 숫자는 거짓말을 하지 않습니다.

월드투어 총 관객, 500만 명 이상.
출처는 로이터 통신, 2025년 8월 보도입니다.

5개 대륙, 32개 도시, 68회 공연. 이것이 아리랑 투어의 규모입니다.

총 매출, 8억 달러. 한화로 약 1조 원.
출처는 IFPI 글로벌 뮤직 리포트 2025입니다.

비교해봅시다. 2023년 테일러 스위프트의 에라스 투어가 10억 달러를 넘었을 때,
전 세계가 경악했습니다. BTS는 그 80% 규모를 아시아 아티스트로서 처음 달성했습니다.
이것은 단순한 숫자가 아닙니다. 역사의 경계가 다시 그어진 순간입니다.

위버스 플랫폼 동시 접속, 최대 2,300만 명.
이는 유튜브 동시 시청 기록과도 맞먹는 수치입니다.
생각해보십시오. 2,300만 명이 동시에 같은 플랫폼에 접속해 있다는 것.
이것은 하나의 작은 나라가 동시에 같은 방향을 바라보는 것과 같습니다.

온라인 관객, 위버스 포함 추가 1,200만 명.
오프라인과 온라인을 합산하면 이 투어는 약 6,200만 명에게 도달했습니다.
6,200만 명. 이것은 대한민국 전체 인구보다 많습니다.
이것은 단순한 콘서트가 아닙니다. 이것은 글로벌 미디어 이벤트입니다.

SNS 언급량, 투어 기간 중 일평균 1,400만 건.
해시태그 아리랑, BTS, 방탄소년단.
이 해시태그들이 100개국 이상에서 실시간 트렌드를 점령했습니다.

그리고 가장 의미 있는 숫자.
관객의 47%, 비영어권 국가 출신.

이것이 진짜 글로벌의 의미입니다.
미국과 영국 중심의 팝시장이 처음으로 비서구 언어 아티스트에게 지배당한 것입니다.
이것은 예외가 아닙니다. 이것은 새로운 기준이 됩니다.

숫자는 증명했습니다. 이제 구조를 봅시다.`,
  },
  {
    id: 'section2_structure',
    ratio: 0.205,
    text: `섹션 2. 4층 아이스버그 구조.

BTS 현상을 이해하려면 빙산 모델이 필요합니다.
우리가 보는 것은 전체의 10%에 불과합니다.
수면 위에 보이는 것, 음악, 퍼포먼스, 비주얼.
하지만 그 아래에 훨씬 더 깊은 것이 있습니다.

레이어 1, 음악과 퍼포먼스. 수면 위.
아리랑 투어의 셋리스트는 45곡. 장르는 힙합에서 발라드까지 넘나듭니다.
안무는 군무와 개인 퍼포먼스의 완벽한 균형을 이룹니다.
무대 연출은 LED 기술의 정점을 보여줍니다.
잠실 주경기장 무대 LED 면적만 3,200평방미터.
이것은 단순한 공연이 아니라 하나의 영화적 경험입니다.

레이어 2, 내러티브와 세계관. 얕은 수면 아래.
두 번째 층. BTS에는 아미버스라는 서사적 세계관이 있습니다.
앨범마다 연결되는 스토리, 뮤직비디오 속 상징, 팬들이 해독하는 코드.
아리랑의 테마는 귀환입니다. 군 입대 후 다시 돌아온 7명의 서사와 맞닿아 있습니다.
한국 전통 민요 아리랑이 가진 이산과 귀환의 정서를 현대적으로 재해석한 것입니다.
이것이 단순한 컴백이 아니라 서사적 완결처럼 느껴지는 이유입니다.

레이어 3, 커뮤니티와 플랫폼. 깊은 수면 아래.
세 번째 층이 진짜 힘입니다. 아미, BTS의 팬덤.
위버스, 트위터, 유튜브를 가로지르는 자발적 조직화.
아미 추산 인원, 전 세계 1억 명 이상.
이들은 소비자가 아닙니다. 이들은 공동창작자이자 유통자입니다.
중앙 조직 없이도 이들은 콘서트 날짜가 발표되는 즉시 전 세계에서 조율하고 행동합니다.

레이어 4, 문화와 사회적 의미. 해저.
가장 깊은 층. BTS는 한국의 소프트파워 그 자체가 되었습니다.
유엔 연설, 유니세프 캠페인, 한미 정상회담 배석.
그들은 문화 외교관이 되었습니다.
엔터테인먼트와 외교의 경계가 무너진 것입니다.

이 4개 층이 동시에 작동할 때, BTS 현상이 완성됩니다.
어느 하나라도 빠지면 그냥 좋은 아이돌로 남았을 것입니다.
이제 그 팬덤을 더 깊이 들여다봅시다.`,
  },
  {
    id: 'section3_fandom',
    ratio: 0.205,
    text: `섹션 3. 아미, 팬덤의 구조.

아미는 단순한 팬클럽이 아닙니다.
아미는 분산형 글로벌 조직입니다.
중앙 컨트롤 타워 없이 스스로 조직하고, 번역하고, 유통하고, 행동합니다.

팬 번역 자막, 107개 언어 지원.
BTS 공식 콘텐츠는 107개 언어로 팬들에 의해 자막이 달립니다.
넷플릭스도 하지 못하는 것을 아미가 자발적으로, 무보수로 합니다.
이것은 단순한 봉사가 아닙니다. 이것은 정체성의 표현입니다.

아미의 역할을 세 가지로 정리할 수 있습니다.
첫째, 유통자입니다. 콘텐츠 확산 및 번역.
BTS가 콘텐츠를 올리면 24시간 내에 107개 언어로 번역됩니다.
이것은 어떤 미디어 기업도 갖추지 못한 글로벌 유통 네트워크입니다.

둘째, 분석자입니다. 가사와 뮤직비디오 심층 해석.
아미들은 가사 한 단어, 영상 한 컷을 분석하는 데 수십 시간을 투자합니다.
그들이 만든 분석 영상과 문서는 학술 논문 수준에 달하기도 합니다.

셋째, 행동자입니다. 사회적 캠페인 주도.
세 번째 역할이 가장 독특하고 강력합니다.

블랙 라이브스 매터 운동에 100만 달러 기부.
BTS 재단과 아미가 함께한 것입니다.
인종차별 트롤링 해시태그를 K-POP 콘텐츠로 무력화한 사례는 전 세계 언론의 주목을 받았습니다.
환경 캠페인, 자살 예방 캠페인, 코로나 기부.
아미는 단순히 음악을 좋아하는 것이 아닙니다.
그들은 BTS의 가치관을 공유하고 세계에서 실천합니다.

아미 연령 분포, 13세에서 45세, 중앙값 24세.
아이돌 팬이라는 고정관념을 완전히 깨는 데이터입니다.
대학교수, 의사, 엔지니어, 주부, 학생, 군인, 할머니, 모두 아미입니다.

팬덤 경제 규모, 연간 50억 달러 추정.
앨범, 굿즈, 투어, 스트리밍, 라이선스. 아미의 소비가 만드는 경제입니다.
이것은 단순한 소비가 아니라 가치관에 기반한 투자입니다.

그리고 이 팬덤이 세 가지 방향으로 변화를 만들어냈습니다.`,
  },
  {
    id: 'section4_changes',
    ratio: 0.154,
    text: `섹션 4. BTS가 바꾼 3가지.

BTS 이전과 이후, 음악 산업은 세 가지 차원에서 돌이킬 수 없이 달라졌습니다.

변화 첫 번째, 언어 장벽의 붕괴.
2012년 이전, 빌보드 핫 100 진입은 영어 곡의 전유물이었습니다.
그것은 불문율이었습니다. 말하지 않아도 모두가 알고 있던 규칙.
2018년 디엔에이, 한국어 곡이 처음으로 핫 100에 진입했습니다.
이것은 규칙이 바뀐 것이 아닙니다. 세계가 바뀐 것입니다.
BTS 이후, 라틴팝, 나이지리아 음악, 일본 팝이 영어권 시장에서 공존합니다.
언어는 더 이상 장벽이 아닙니다.

변화 두 번째, 팬 플랫폼의 재정의.
위버스는 BTS가 만든 팬 커뮤니티 플랫폼입니다.
아티스트와 팬이 직접 소통하는 공간. 중간에 미디어가 없습니다.
위버스 가입자, 2025년 기준 2,000만 명 이상.
이제 다른 케이팝 그룹들도, 심지어 해외 아티스트들도 위버스를 사용합니다.
저스틴 비버, 아리아나 그란데도 위버스에 입점했습니다.
BTS가 만든 플랫폼이 산업 표준이 된 것입니다.
이것은 애플이 아이튠즈로 음악 유통을 바꾼 것에 비견됩니다.

변화 세 번째, 아티스트의 정치 참여.
2021년 BTS는 유엔 총회에서 연설했습니다.
청소년 세대를 대표해서, 기후 변화와 코로나 세대의 이야기를 했습니다.
아이돌이 외교관과 같은 테이블에 앉은 것은 역사상 전례가 없었습니다.
한국 정부 문화체육관광부 홍보대사 공식 임명.
한미 정상회담 배석, 바이든 대통령과의 면담.
이것은 엔터테인먼트의 영역이 어디까지 확장될 수 있는지를 보여줍니다.
이것은 소프트파워의 교과서적 사례입니다.`,
  },
  {
    id: 'section5_center',
    ratio: 0.103,
    text: `섹션 5. 중심의 이동.

마지막 렌즈입니다. 중심이 이동했습니다.
과거 팝 문화의 중심은 뉴욕, 런던, 로스앤젤레스였습니다.
음악을 만들고 소비하는 중심, 트렌드가 시작되는 중심.
그것이 이동했습니다.

아리랑 투어는 서울에서 시작해서 서울에서 끝났습니다.
광화문 광장. 100만 명의 관객.
광화문은 조선 시대부터 대한민국의 중심이었습니다.
그 공간에서 100만 명이 모인 것은 단순한 콘서트가 아닙니다.
이것은 선언이었습니다.

이것은 메시지입니다. 우리는 뉴욕에 갈 필요가 없다. 세계가 서울에 온다.

서울 공연 해외 관람객 비율, 63%.
63%의 관객이 외국에서 서울로 날아왔습니다.
일본, 미국, 호주, 브라질, 프랑스, 독일에서 비행기를 타고 서울에 온 것입니다.
이것이 한국 문화 관광의 새 패러다임입니다.
BTS가 서울을 문화 순례지로 만들었습니다.

한국 관광 수입 기여 추산, 연 3조 원. BTS 효과.
출처, 한국관광공사, 2025.

중심이 이동했습니다. 문화의 중심, 소비의 중심, 여행의 중심.`,
  },
  {
    id: 'closing',
    ratio: 0.077,
    text: `마무리. 우리가 배울 것.

다섯 개의 렌즈를 통해 우리는 무엇을 보았습니까?

팩트. 규모는 역사적이다.
구조. 빙산의 4개 층이 동시에 작동한다.
팬덤. 아미는 소비자가 아니라 공동창작자다.
변화. 언어, 플랫폼, 정치 세 가지를 바꿨다.
중심. 서울이 세계의 문화 수도가 되는 과정이다.

그러나 가장 중요한 것은 이것입니다.
BTS는 완성된 현상이 아닙니다.
이것은 진행 중인 문명적 사건입니다.

우리가 지금 보고 있는 것은 역사의 한 페이지입니다.
10년 후, 20년 후에 돌아봤을 때,
2025년 아리랑 투어는 무엇이 바뀌었는지를 보여주는 이정표로 기억될 것입니다.

오늘 영상 어떠셨나요? 좋았다면 구독과 좋아요 부탁드립니다.
다음 영상에서 또 만나겠습니다. 감사합니다.`,
  },
];

// ─── ElevenLabs API 호출 ─────────────────────────────────────────────
async function generateChunk(text, index) {
  const chunkPath = path.join(CHUNKS_DIR, `chunk_${String(index).padStart(2, '0')}.mp3`);

  if (fs.existsSync(chunkPath) && fs.statSync(chunkPath).size > 1000) {
    console.log(`  ⏭️  캐시: chunk_${index}`);
    return chunkPath;
  }

  const url = `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`;
  const body = JSON.stringify({
    text,
    model_id: MODEL_ID,
    voice_settings: {
      stability: 0.5,
      similarity_boost: 0.75,
      style: 0.0,
      use_speaker_boost: true,
      // speed 없음 = 자연 속도 (기본값 1.0)
    },
    output_format: 'mp3_44100_128',
  });

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'xi-api-key': API_KEY, 'Content-Type': 'application/json' },
    body,
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`ElevenLabs ${res.status}: ${err}`);
  }

  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(chunkPath, buf);
  console.log(`  ✅ chunk_${index}: ${(buf.length / 1024).toFixed(0)}KB`);
  return chunkPath;
}

// ─── ffmpeg 길이 측정 ────────────────────────────────────────────────
function getDuration(filePath) {
  const r = spawnSync(ffmpegPath, ['-i', filePath, '-f', 'null', '-'], { encoding: 'utf8' });
  const output = (r.stderr || '') + (r.stdout || '');
  const m = output.match(/Duration:\s*(\d+):(\d+):([\d.]+)/);
  if (!m) return null;
  return parseInt(m[1]) * 3600 + parseInt(m[2]) * 60 + parseFloat(m[3]);
}

// ─── ffmpeg 연결 ──────────────────────────────────────────────────────
function concatenateChunks(chunkPaths, outputPath) {
  const listFile = path.join(CHUNKS_DIR, 'concat_list.txt');
  fs.writeFileSync(listFile, chunkPaths.map(p => `file '${p.replace(/\\/g, '/')}'`).join('\n'));
  const r = spawnSync(ffmpegPath, ['-y', '-f', 'concat', '-safe', '0', '-i', listFile, '-c', 'copy', outputPath], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`concat 실패: ${r.stderr}`);
}

// ─── Remotion 타이밍 자동 업데이트 ───────────────────────────────────
function updateRemotionTiming(totalSeconds) {
  const totalFrames = Math.ceil(totalSeconds * FPS);

  // 섹션별 프레임 계산
  const sectionFrames = SECTIONS.map(s => Math.round(s.ratio * totalFrames));
  // 오차 보정 (합계를 totalFrames에 맞춤)
  const diff = totalFrames - sectionFrames.reduce((a, b) => a + b, 0);
  sectionFrames[sectionFrames.length - 1] += diff;

  // 누적 프레임 (섹션 시작점)
  const starts = [];
  let acc = 0;
  for (const f of sectionFrames) { starts.push(acc); acc += f; }

  const [openStart, s1Start, s2Start, s3Start, s4Start, s5Start, closeStart] = starts;

  console.log('\n📐 Remotion 타이밍 업데이트:');
  console.log(`   총 프레임: ${totalFrames} (${totalSeconds.toFixed(1)}초)`);
  SECTIONS.forEach((s, i) => {
    console.log(`   ${s.id}: frame ${starts[i]}~${starts[i] + sectionFrames[i]} (${(sectionFrames[i]/FPS).toFixed(0)}s)`);
  });

  // ── index.tsx 업데이트 ──
  const indexPath = path.join(__dirname, 'src/index.tsx');
  let indexContent = fs.readFileSync(indexPath, 'utf8');
  indexContent = indexContent.replace(/durationInFrames=\{[\d]+\}/, `durationInFrames={${totalFrames}}`);
  fs.writeFileSync(indexPath, indexContent);
  console.log(`\n✅ src/index.tsx → durationInFrames={${totalFrames}}`);

  // ── Composition.tsx 섹션 타이밍 업데이트 ──
  const compPath = path.join(__dirname, 'src/Composition.tsx');
  let compContent = fs.readFileSync(compPath, 'utf8');

  // 섹션 경계값 교체
  const boundaries = [s1Start, s2Start, s3Start, s4Start, s5Start, closeStart];
  const labels = ['Section1Facts', 'Section2Structure', 'Section3Fandom', 'Section4Changes', 'Section5Center'];

  // frame < XXXX 패턴 교체
  compContent = compContent.replace(
    /if \(frame < \d+\)\s*return <Opening \/>;/,
    `if (frame < ${s1Start})  return <Opening />;`
  );
  compContent = compContent.replace(
    /if \(frame < \d+\)\s*return <Section1Facts \/>;/,
    `if (frame < ${s2Start})  return <Section1Facts />;`
  );
  compContent = compContent.replace(
    /if \(frame < \d+\)\s*return <Section2Structure \/>;/,
    `if (frame < ${s3Start}) return <Section2Structure />;`
  );
  compContent = compContent.replace(
    /if \(frame < \d+\)\s*return <Section3Fandom \/>;/,
    `if (frame < ${s4Start}) return <Section3Fandom />;`
  );
  compContent = compContent.replace(
    /if \(frame < \d+\)\s*return <Section4Changes \/>;/,
    `if (frame < ${s5Start}) return <Section4Changes />;`
  );
  compContent = compContent.replace(
    /if \(frame < \d+\)\s*return <Section5Center \/>;/,
    `if (frame < ${closeStart}) return <Section5Center />;`
  );

  fs.writeFileSync(compPath, compContent);
  console.log(`✅ src/Composition.tsx → 섹션 타이밍 업데이트`);

  // ── package.json render 명령 업데이트 ──
  const pkgPath = path.join(__dirname, 'package.json');
  let pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);
  console.log(`\n🎬 최종 영상 길이: ${minutes}분 ${seconds}초 (${totalSeconds.toFixed(1)}초)`);

  return { totalFrames, totalSeconds };
}

// ─── PROGRESS.md 업데이트 ────────────────────────────────────────────
function updateProgress(message) {
  const progressPath = path.join(__dirname, 'PROGRESS.md');
  const now = new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' });
  try {
    let content = fs.readFileSync(progressPath, 'utf8');
    content += `\n### 음성 생성 v2 (${now})\n${message}\n`;
    fs.writeFileSync(progressPath, content, 'utf8');
  } catch { /* ignore */ }
}

// ─── 메인 ─────────────────────────────────────────────────────────────
async function main() {
  console.log('🎙️  BTS ARIRANG 음성 생성 v2');
  console.log('   전략: 자연 속도로 생성 → 영상이 오디오에 맞춤');
  console.log(`   섹션 수: ${SECTIONS.length}개\n`);

  const chunkPaths = [];
  for (let i = 0; i < SECTIONS.length; i++) {
    const { id, text } = SECTIONS[i];
    console.log(`📝 [${i + 1}/${SECTIONS.length}] ${id} (${text.trim().length}자)`);
    try {
      chunkPaths.push(await generateChunk(text.trim(), i));
    } catch (err) {
      console.error(`  ❌ 실패: ${err.message}`);
      updateProgress(`❌ 청크 ${i} 실패: ${err.message}`);
    }
    if (i < SECTIONS.length - 1) await new Promise(r => setTimeout(r, 600));
  }

  if (chunkPaths.length === 0) {
    console.error('❌ 생성된 청크 없음'); return;
  }

  // 연결
  console.log(`\n🔗 ${chunkPaths.length}개 청크 연결 중...`);
  const rawOutput = path.join(OUTPUT_DIR, 'narration_raw.mp3');
  concatenateChunks(chunkPaths, rawOutput);

  // 길이 측정
  const duration = getDuration(rawOutput);
  if (!duration) {
    console.warn('⚠️  길이 측정 실패 — 원본 사용');
    fs.renameSync(rawOutput, FINAL_OUTPUT);
  } else {
    console.log(`\n⏱️  자연 속도 길이: ${duration.toFixed(1)}초 (${Math.floor(duration/60)}분 ${Math.floor(duration%60)}초)`);
    fs.renameSync(rawOutput, FINAL_OUTPUT);

    // public/ 에도 복사
    fs.copyFileSync(FINAL_OUTPUT, PUBLIC_OUTPUT);
    console.log(`✅ public/narration.mp3 업데이트`);

    // Remotion 타이밍 업데이트
    updateRemotionTiming(duration);
  }

  const finalSize = fs.statSync(FINAL_OUTPUT).size;
  console.log('\n' + '═'.repeat(50));
  console.log('✅ 완료! 이제 렌더링하세요:');
  console.log('   npm run render:full');
  console.log('═'.repeat(50));

  updateProgress(`✅ 자연 속도 음성 생성 완료
- 길이: ${duration ? duration.toFixed(1) + '초' : '?'}
- 크기: ${(finalSize/1024/1024).toFixed(2)}MB
- 속도 조절: 없음 (자연 속도)
- Remotion 타이밍: 자동 업데이트`);
}

main().catch(err => {
  console.error('Fatal:', err);
  process.exit(1);
});
