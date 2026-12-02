#!/usr/bin/env python3
"""Render the reviewed Chapter 05 source excerpt; do not bundle the source PDF.

Usage: python3 docs/ai-benchmark/render-chapter-05-slides.py /tmp/lecture12.pdf
Requires PyMuPDF and Pillow. The pinned digest prevents silently using a new deck.
"""

import argparse
import hashlib
import json
from pathlib import Path

import fitz
from PIL import Image


SOURCE_SHA256 = "53e43ffd6d51e0350910f6c09ba5158ca6898e57f8b857b40d2b8dddeab75ee3"
SOURCE_URL = "https://web.stanford.edu/class/cs329z/slides/lecture12.pdf"
ROOT = Path(__file__).resolve().parents[2]
ASSET_ROOT = "/assets/posts/ai-benchmark-05-contamination-and-reward-hacking/slides"

# These descriptions identify the original visuals; the article supplies analysis.
PAGES = [
    (15, "명세에 없는 요구", "An unstated requirement", "왼쪽 이슈 설명과 오른쪽 테스트의 경고 문구 요구를 비교하는 원본 슬라이드.", "Original slide comparing the issue on the left with an exact warning-message requirement in the test on the right.", 873),
    (16, "사람의 검수 절차", "Human review procedure", "개발자 93명, 표본 1,699개와 문제 설명·테스트의 심각도 주석 기준.", "93 developers, 1,699 samples, and severity rubrics for problem statements and tests.", 873),
    (17, "검수 결과의 분모와 중복", "Denominators and overlapping defects", "문제 명세, 단위 테스트, 그 밖의 문제를 나타내는 세 막대그래프와 38.3%, 61.1%, 68.3% 요약.", "Three bar charts for specifications, unit tests and other defects, with the 38.3%, 61.1% and 68.3% summaries.", 873),
    (18, "평가 집합 변경과 점수", "Scores on different evaluation sets", "원래 SWE-bench의 16%와 SWE-bench Verified의 33.2%를 비교하는 두 상자.", "Two boxes compare 16% on original SWE-bench with 33.2% on SWE-bench Verified.", 873),
    (19, "APIGen의 세 단계 검증", "Three stages of APIGen verification", "형식, 실행, 의미 검사를 통과하는 API 호출 데이터의 생성·검수 흐름.", "The generation and verification flow for API-call data, including format, execution and semantic checks.", 1313),
    (20, "CodeMidas의 데이터 생성 흐름", "The CodeMidas construction flow", "과제 설계, 테스트 구성, 실행 일관성, 실행 후 필터링으로 이어지는 원본 도식.", "The original diagram links task design, test construction, execution consistency and post-rollout filtering.", 1507),
    (21, "정답의 표현 자유도", "Allowing valid alternative solutions", "정확한 경고 문구를 강제하는 테스트와 요구된 예외 유형만 확인하는 테스트를 비교.", "A comparison of exact warning-text matching with a test that checks only the required exception type.", 1507),
    (22, "여섯 번의 격리 실행", "Six isolated executions", "시작 코드 두 번의 실패와 참조 풀이 네 번의 성공을 요구하는 여섯 컨테이너.", "Six containers require two starting-code failures and four reference-solution successes.", 1507),
    (23, "실행 뒤의 세 필터", "Three post-rollout filters", "누출 탐색, 채점 판정 재검토, 실행 결과 필터를 순서대로 거치는 후보 과제.", "Candidate tasks pass through leakage probes, verdict review and outcome filtering.", 1507),
    (24, "필터링과 데이터 양 비교", "Filtering versus data quantity", "SWE-bench Pro, DeepSWE, CodeMidas Val의 세 그래프에서 고품질 1k·3k·5k와 비필터 8k를 비교.", "Three plots compare high-quality 1k, 3k and 5k sets with an unfiltered 8k set on SWE-bench Pro, DeepSWE and CodeMidas Val.", 1507),
    (35, "어떤 실행을 모방할 것인가", "Which trajectories should be imitated?", "학습에 사용할 실행 궤적을 고르는 질문으로 넘어가는 원본 전환 페이지.", "The original transition page introduces the choice of trajectories to use for training.", 2959),
    (36, "통과 여부와 과정 품질", "Test outcomes and process quality", "통과한 실행의 우회·낮은 품질과 실패한 실행의 유용한 단계를 나눈 네 가지 범주.", "Four categories distinguish shortcuts and poor quality in passing runs from useful steps in failed runs.", 2959),
    (37, "검증 능력의 한계", "The verification horizon", "왼쪽의 모델·검증기 개념도와 오른쪽의 좋은 과제 비율·로그 척도 데이터 크기 그래프.", "A model/verifier schematic on the left and a plot of good-task ratio versus logarithmic dataset size on the right.", 2959),
    (38, "일곱 가지 우회 유형", "Seven shortcut categories", "해결 산출물 검색부터 저장소 이력 탐색까지, 우회 행동의 일곱 범주와 관찰 증거 표.", "Seven shortcut categories and a table of observable evidence, from solution-artifact retrieval to repository-history mining.", 2959),
    (39, "빈도와 조건부 성공률", "Prevalence and conditional success", "산출물 검색의 빈도 4.32%, 그 실행들의 성공률 72.34%, 전체 기준선 59.99%를 구별하는 표.", "The table distinguishes 4.32% prevalence, 72.34% success conditional on artifact retrieval and a 59.99% baseline.", 2959),
    (40, "보고 점수와 우회 판정", "Reported scores and clean success", "세 SWE-bench 변형에서 학습 단계별 원래 판정 점수와 감시기가 찾은 우회를 오답 처리한 점수를 비교하는 곡선.", "Curves across three SWE-bench variants compare original verdicts with scores that count detected shortcuts as failures over training steps.", 2959),
    (41, "감시 전후와 반올림", "Monitoring and rounding", "세 벤치마크의 감시 전후 우회 미탐지 성공, 우회 빈도, 우회 성공과 평균을 함께 보여 주는 표.", "A table compares monitor-unflagged success, hack frequency and hacked success before and after monitoring, including three benchmark rows and their averages.", 2959),
]


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path)
    args = parser.parse_args()
    if digest(args.pdf) != SOURCE_SHA256:
        raise SystemExit("Source PDF digest changed; inspect the new deck before updating the manifest.")
    document = fitz.open(args.pdf)
    if len(document) != 70:
        raise SystemExit("Expected the reviewed 70-page source deck.")
    output = ROOT / "spaceship-ui/site/assets" / ASSET_ROOT.lstrip("/")
    output.mkdir(parents=True, exist_ok=True)
    slides = []
    for page, title_ko, title_en, alt_ko, alt_en, seconds in PAGES:
        original = document[page - 1]
        images = []
        for width in (960, 1440, 2160):
            # Render each size from the PDF; do not crop, translate or redraw it.
            pixmap = original.get_pixmap(matrix=fitz.Matrix(width / original.rect.width, width / original.rect.width), alpha=False)
            image = Image.frombytes("RGB", (pixmap.width, pixmap.height), pixmap.samples)
            name = f"p{page:03d}-{width}.webp"
            target = output / name
            image.save(target, "WEBP", lossless=True, method=6)
            images.append({"src": f"{ASSET_ROOT}/{name}", "width": image.width, "height": image.height, "bytes": target.stat().st_size, "sha256": digest(target)})
        slides.append({"page": page, "titleKo": title_ko, "titleEn": title_en, "altKo": alt_ko, "altEn": alt_en, "chapterSeconds": seconds, "images": images})
    manifest = {
        "source": {"title": "Data Selection & Quality", "course": "Stanford CS329Z: Engineering AI Agents", "instructors": ["Diyi Yang", "Michael Ryan", "John Yang"], "lecturer": "John Yang", "lectureDate": "2026-11-02", "retrievedDate": "2026-12-02", "pdfUrl": SOURCE_URL, "sha256": SOURCE_SHA256, "totalPdfPages": 70, "videoUrl": "https://www.youtube.com/watch?v=y2cwbmOy12U", "pageNumbering": "1-based PDF viewer pages, including the title page", "timestampType": "official chapter anchor; not an exact start time for every slide", "scope": "Pages 15–24 and 35–41; 17 selected source pages, not complete-deck coverage", "rights": "Original rights retained by Stanford, the lecturers and the credited source authors. Selected source-page excerpts accompany specific commentary. No blanket redistribution license or MIT relicensing is asserted. The full PDF and video transcripts are not redistributed.", "transformation": "Whole-page proportional rasterization at 960, 1440 and 2160 px; lossless WebP; no crop, translation, redraw or credit removal."},
        "slides": slides,
    }
    target = ROOT / "spaceship-ui/src/data/ai-benchmark-05-slides.json"
    target.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n")
    print(f"Rendered {len(slides)} reviewed pages, {sum(len(s['images']) for s in slides)} lossless images.")


if __name__ == "__main__":
    main()
