#!/usr/bin/env python3
"""
BTS ARIRANG 음성 생성 스크립트 (Python 버전)
ElevenLabs API를 사용해 19:30 분량 한국어 나레이션 생성

사용법:
  pip install requests pydub
  python generate_voice.py

⚠️ Python이 없는 환경에서는 generate_voice.js를 사용하세요:
  node generate_voice.js
"""

import os
import json
import requests
import time
from pathlib import Path

# ─── 설정 ──────────────────────────────────────────────────────────────
API_KEY  = "aa2b71183fc2477e5850773909dcfefba7490542c11075102820dd4795cc43b3"
VOICE_ID = "RleBuK8RrIQzz3xh6aSp"
MODEL_ID = "eleven_multilingual_v2"
TARGET_SECONDS = 1170  # 19:30

OUTPUT_DIR   = Path("src/assets/audio")
CHUNKS_DIR   = OUTPUT_DIR / "chunks"
FINAL_OUTPUT = OUTPUT_DIR / "narration.mp3"

OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
CHUNKS_DIR.mkdir(parents=True, exist_ok=True)

# ─── 대본 ──────────────────────────────────────────────────────────────
SCRIPT_SECTIONS = [
    # Opening
    ("opening", """BTS를 이야기할 때 우리가 가장 먼저 경계해야 할 태도가 있습니다.
단순한 아이돌 현상이라는 축소와, 세계를 구한 영웅들이라는 과장.
오늘 우리가 다룰 것은 그 사이, 팩트와 구조입니다.

2025년 BTS의 아리랑 월드투어는 단순한 콘서트 시리즈가 아니었습니다.
그것은 K-POP이 글로벌 문화 인프라로 진화하는 결정적 순간이었습니다.
오늘 19분 30초 동안, 우리는 이 현상을 다섯 개의 렌즈로 분석합니다.
팩트, 구조, 팬덤, 변화, 그리고 중심. 시작합니다."""),

    # Section 1
    ("section1_facts", """섹션 1. 팩트와 숫자.

먼저 숫자로 이야기해봅시다. 숫자는 거짓말을 하지 않습니다.

월드투어 총 관객, 500만 명 이상.
출처, 로이터 통신, 2025년 8월.

5개 대륙, 32개 도시, 68회 공연. 이것이 아리랑 투어의 규모입니다.

총 매출, 8억 달러, 약 1조 원.
출처, IFPI 글로벌 뮤직 리포트 2025.

비교해봅시다. 2023년 테일러 스위프트의 에라스 투어가 10억 달러를 넘었을 때,
전 세계가 경악했습니다. BTS는 그 80% 규모를 아시아 아티스트로서 처음 달성했습니다.

위버스 플랫폼 동시 접속, 최대 2,300만 명.
이는 유튜브 동시 시청 기록과도 맞먹는 수치입니다.

온라인 관객 위버스 포함, 추가 1,200만 명.
오프라인과 온라인을 합산하면 이 투어는 약 6,200만 명에게 도달했습니다.
이것은 단순한 콘서트가 아닙니다. 이것은 글로벌 미디어 이벤트입니다.

SNS 언급량, 투어 기간 중 일평균 1,400만 건.
해시태그 아리랑, BTS, 방탄소년단. 이 해시태그들이 실시간 트렌드를 점령했습니다.

그리고 가장 의미 있는 숫자.
관객의 47%, 비영어권 국가 출신.

이것이 진짜 글로벌의 의미입니다.
미국과 영국 중심의 팝시장이 처음으로 비서구 언어 아티스트에게 지배당한 것입니다.

숫자는 증명했습니다. 이제 구조를 봅시다."""),

    # Section 2
    ("section2_structure", """섹션 2. 4층 아이스버그 구조.

BTS 현상을 이해하려면 빙산 모델이 필요합니다.
수면 위에 보이는 것, 음악, 퍼포먼스, 비주얼.

레이어 1, 음악과 퍼포먼스, 수면 위.
아리랑 투어의 셋리스트는 45곡. 장르는 힙합에서 발라드까지 넘나듭니다.
안무는 군무와 개인 퍼포먼스의 완벽한 균형. 무대 연출은 LED 기술의 정점입니다.

레이어 2, 내러티브와 세계관, 얕은 수면 아래.
두 번째 층. BTS에는 아미버스가 있습니다.
앨범마다 연결되는 스토리, 뮤직비디오 속 상징, 팬들이 해독하는 코드.
아리랑의 테마는 귀환. 군 입대 후 컴백한 7명의 서사와 맞닿아 있습니다.

레이어 3, 커뮤니티와 플랫폼, 깊은 수면 아래.
세 번째 층이 진짜 힘입니다. 아미, BTS의 팬덤.
위버스, 트위터, 유튜브를 가로지르는 자발적 조직화.
아미 추산 인원, 전 세계 1억 명 이상.
이들은 소비자가 아닙니다. 이들은 공동창작자이자 유통자입니다.

레이어 4, 문화와 사회적 의미, 해저.
가장 깊은 층. BTS는 한국의 소프트파워 그 자체가 되었습니다.
유엔 연설, 유니세프 캠페인, 한미 정상회담 배석.
그들은 문화 외교관이 되었습니다.

이 4개 층이 동시에 작동할 때, BTS 현상이 완성됩니다.
어느 하나라도 빠지면 그냥 좋은 아이돌로 남았을 것입니다.
이제 그 팬덤을 더 깊이 들여다봅시다."""),

    # Section 3
    ("section3_fandom", """섹션 3. 아미, 팬덤의 구조.

아미는 단순한 팬클럽이 아닙니다.
아미는 분산형 글로벌 조직입니다.
중앙 컨트롤 타워 없이 스스로 조직하고, 번역하고, 유통하고, 행동합니다.

팬 번역 자막, 107개 언어 지원.
BTS 공식 콘텐츠는 107개 언어로 팬들에 의해 자막이 달립니다.
넷플릭스도 하지 못하는 것을 아미가 자발적으로 합니다.

아미의 3가지 역할.
첫째, 유통자. 콘텐츠 확산 및 번역.
둘째, 분석자. 가사, 뮤직비디오 심층 해석.
셋째, 행동자. 사회적 캠페인 주도.

세 번째 역할이 가장 독특합니다.
블랙 라이브스 매터 운동에 100만 달러 기부,
인종차별 트롤링 해시태그 무력화, 환경 캠페인.
아미는 단순히 음악을 좋아하는 것이 아닙니다.
그들은 BTS의 가치관을 공유하고 세계에서 실천합니다.

아미 연령 분포, 13세에서 45세, 중앙값 24세.
아이돌 팬이라는 고정관념을 깨는 데이터입니다.
대학교수, 의사, 엔지니어, 주부, 학생, 모두 아미입니다.

팬덤 경제 규모, 연간 50억 달러 추정.
앨범, 굿즈, 투어, 스트리밍, 라이선스. 아미의 소비가 만드는 경제입니다.
그리고 이 팬덤이 변화를 만들어냈습니다. 세 가지 방향으로."""),

    # Section 4
    ("section4_changes", """섹션 4. BTS가 바꾼 3가지.

BTS 이전과 이후, 음악 산업은 세 가지 차원에서 달라졌습니다.

변화 1, 언어 장벽의 붕괴.
2012년 이전, 빌보드 핫 100 진입은 영어 곡의 전유물이었습니다.
2018년 DNA, 한국어 곡 처음으로 핫 100 진입.
이것은 규칙이 바뀐 것이 아닙니다. 세계가 바뀐 것입니다.
BTS 이후, 라틴팝, 나이지리아 음악, 일본 팝이 영어권 시장에서 공존합니다.

변화 2, 팬 플랫폼의 재정의.
위버스는 BTS가 만든 팬 커뮤니티 플랫폼입니다.
위버스 가입자, 2025년 기준 2,000만 명 이상.
이제 다른 케이팝 그룹들도, 해외 아티스트들도 위버스를 사용합니다.
BTS가 만든 플랫폼이 산업 표준이 된 것입니다.

변화 3, 아티스트의 정치 참여.
2021년 BTS는 유엔 총회에서 연설했습니다.
아이돌이 외교관과 같은 테이블에 앉은 것은 전례가 없었습니다.
한국 정부 문화체육관광부 홍보대사 공식 임명.
이것은 소프트파워의 교과서적 사례입니다."""),

    # Section 5
    ("section5_center", """섹션 5. 중심의 이동.

마지막 렌즈입니다. 중심이 이동했습니다.
서울 광화문에서 뉴욕 맨해튼으로. 아니, 그 반대로.
아리랑 투어는 서울에서 시작해서 서울에서 끝났습니다.
광화문 광장. 100만 명의 관객.

이것은 메시지입니다. 우리는 뉴욕에 갈 필요가 없다. 세계가 서울에 온다.
서울 공연 해외 관람객 비율, 63%.
63%의 관객이 외국에서 서울로 날아왔습니다.
이것이 한국 문화 관광의 새 패러다임입니다.
BTS가 서울을 문화 순례지로 만들었습니다.

한국 관광 수입 기여 추산, 연 3조 원, BTS 효과.
출처, 한국관광공사, 2025.
중심이 이동했습니다. 문화의 중심, 소비의 중심, 여행의 중심."""),

    # Closing
    ("closing", """마무리. 우리가 배울 것.

다섯 개의 렌즈를 통해 우리는 무엇을 보았습니까?
팩트, 규모는 역사적이다.
구조, 빙산의 4개 층이 동시에 작동한다.
팬덤, 아미는 소비자가 아니라 공동창작자다.
변화, 언어, 플랫폼, 정치 세 가지를 바꿨다.
중심, 서울이 세계의 문화 수도가 되는 과정이다.

그러나 가장 중요한 것은 이것입니다.
BTS는 완성된 현상이 아닙니다.
이것은 진행 중인 문명적 사건입니다.

오늘도 시청해주셔서 감사합니다."""),
]

HEADERS = {
    "xi-api-key": API_KEY,
    "Content-Type": "application/json",
}

def generate_chunk(text: str, chunk_index: int) -> Path | None:
    """ElevenLabs API로 청크 생성"""
    out_path = CHUNKS_DIR / f"chunk_{chunk_index:02d}.mp3"
    if out_path.exists():
        print(f"  ⏭️  청크 {chunk_index} 캐시 사용: {out_path}")
        return out_path

    url = f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE_ID}"
    payload = {
        "text": text,
        "model_id": MODEL_ID,
        "voice_settings": {
            "stability": 0.5,
            "similarity_boost": 0.75,
            "style": 0.0,
            "use_speaker_boost": True,
            "speed": 0.9,
        },
        "output_format": "mp3_44100_128",
    }

    try:
        r = requests.post(url, headers=HEADERS, json=payload, timeout=60)
        r.raise_for_status()
        out_path.write_bytes(r.content)
        print(f"  ✅ 청크 {chunk_index} 생성: {len(r.content)//1024}KB")
        return out_path
    except Exception as e:
        print(f"  ❌ 청크 {chunk_index} 실패: {e}")
        return None


def get_duration(mp3_path: str) -> float:
    """ffprobe로 오디오 길이 반환 (초)"""
    import subprocess
    result = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "default=noprint_wrappers=1:nokey=1", str(mp3_path)],
        capture_output=True, text=True
    )
    return float(result.stdout.strip())


def concatenate_chunks(chunk_paths: list[Path], output: Path):
    """ffmpeg로 MP3 청크 연결"""
    import subprocess
    list_file = CHUNKS_DIR / "concat_list.txt"
    list_file.write_text("\n".join(f"file '{p.resolve()}'" for p in chunk_paths))
    subprocess.run([
        "ffmpeg", "-y", "-f", "concat", "-safe", "0",
        "-i", str(list_file), "-c", "copy", str(output)
    ], check=True)


def adjust_speed(input_path: Path, output_path: Path, speed: float):
    """ffmpeg atempo로 속도 조절"""
    import subprocess
    # atempo 범위: 0.5~2.0, 체이닝으로 극단값 처리
    filters = []
    s = speed
    while s < 0.5:
        filters.append("atempo=0.5")
        s /= 0.5
    while s > 2.0:
        filters.append("atempo=2.0")
        s /= 2.0
    filters.append(f"atempo={s:.4f}")

    subprocess.run([
        "ffmpeg", "-y", "-i", str(input_path),
        "-filter:a", ",".join(filters),
        "-ar", "44100", str(output_path)
    ], check=True)


def main():
    print("🎙️ BTS ARIRANG 음성 생성 시작")
    print(f"   대상 길이: {TARGET_SECONDS}초 (19:30)")
    print()

    chunk_paths = []
    for i, (section_id, text) in enumerate(SCRIPT_SECTIONS):
        print(f"📝 섹션 {i+1}/{len(SCRIPT_SECTIONS)}: {section_id}")
        path = generate_chunk(text.strip(), i)
        if path:
            chunk_paths.append(path)
        time.sleep(0.5)  # rate limit 방지

    if not chunk_paths:
        print("❌ 생성된 청크 없음 — 종료")
        return

    # 연결
    raw_output = OUTPUT_DIR / "narration_raw.mp3"
    print(f"\n🔗 {len(chunk_paths)}개 청크 연결 중...")
    concatenate_chunks(chunk_paths, raw_output)

    # 길이 확인
    duration = get_duration(raw_output)
    print(f"⏱️  원본 길이: {duration:.1f}초 (목표: {TARGET_SECONDS}초)")

    # 속도 조절
    speed = duration / TARGET_SECONDS
    if abs(speed - 1.0) < 0.02:
        print("✅ 속도 조절 불필요")
        raw_output.rename(FINAL_OUTPUT)
    else:
        print(f"⚙️  속도 조절: {speed:.3f}x → atempo 필터 적용")
        adjust_speed(raw_output, FINAL_OUTPUT, speed)
        raw_output.unlink(missing_ok=True)

    # 최종 확인
    final_dur = get_duration(FINAL_OUTPUT)
    print(f"\n✅ 최종 파일: {FINAL_OUTPUT}")
    print(f"   길이: {final_dur:.1f}초 ({int(final_dur//60)}분 {int(final_dur%60)}초)")
    print(f"   크기: {FINAL_OUTPUT.stat().st_size // 1024}KB")


if __name__ == "__main__":
    main()
