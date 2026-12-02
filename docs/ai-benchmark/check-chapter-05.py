#!/usr/bin/env python3
"""Reproduce Chapter 05 arithmetic and verify its exact source-page inventory.

Run from any directory with Python 3; no network or third-party package required.
Use --math-only while an article is still being edited. These are arithmetic
checks of cited values and explicitly hypothetical examples, not model reruns.
"""

import argparse
from collections import Counter
from decimal import Decimal, ROUND_HALF_UP
from fractions import Fraction
import hashlib
import json
from pathlib import Path
import re


ROOT = Path(__file__).resolve().parents[2]
PAGES = list(range(15, 25)) + list(range(35, 42))
SLUG = "ai-benchmark-05-contamination-and-reward-hacking"
D = Decimal
checks = 0


def equal(label, observed, expected):
    global checks
    assert observed == expected, f"{label}: {observed!r} != {expected!r}"
    checks += 1
    print(f"PASS {label}: {observed}")


def arithmetic():
    # p17: two hypothetical 1,000-task populations have identical marginals and
    # total filtering but different overlap. These are not recovered raw data.
    scenarios = [(72, 300, 311, 0, 317), (0, 228, 383, 72, 317)]
    for index, (only_a, only_b, both, other_filtered, retained) in enumerate(scenarios, 1):
        equal(f"p17 hypothetical population {index}",
              (only_a + both, only_b + both,
               only_a + only_b + both + other_filtered,
               only_a + only_b + both + other_filtered + retained),
              (383, 611, 683, 1000))
    equal("p17 inclusion-exclusion lower bound if A,B are subsets of filtered F (displayed values)",
          D("38.3") + D("61.1") - D("68.3"), D("31.1"))

    equal("p18 different-set score change (percentage points)", D("33.2") - D("16"), D("17.2"))
    equal("p18 relative change, not a controlled capability gain (%)",
          (D("33.2") / D("16") - 1) * 100, D("107.5"))
    equal("p20 final task retention (exact fraction)", Fraction(5545, 22575), Fraction(1109, 4515))
    equal("p22 four independent false passes at p=0.1 (hypothetical probability)",
          Fraction(1, 10) ** 4, Fraction(1, 10000))

    baseline = [D("53.81"), D("17.11"), D("40.24")]
    full = [D("54.40"), D("21.70"), D("44.73")]
    smaller = [D("54.02"), D("19.05"), D("43.22")]
    equal("p24 filtered 5k minus unfiltered 8k (pp)",
          tuple(a - b for a, b in zip(full, baseline)), (D("0.59"), D("4.59"), D("4.49")))
    equal("p24 filtered 3k minus unfiltered 8k (pp)",
          tuple(a - b for a, b in zip(smaller, baseline)), (D("0.21"), D("1.94"), D("2.98")))

    equal("p39 conditional success minus baseline (pp)", D("72.34") - D("59.99"), D("12.35"))
    equal("p39 joint prevalence using displayed probabilities (%)",
          D("4.32") * D("72.34") / 100, D("3.125088"))

    # Verification Horizon v2, Table 3, PDF p7 (lecture p41). Averaging the
    # printed benchmark rows before rounding reproduces the reported delta.
    hacked_base = [D("41.35"), D("23.76"), D("20.61")]
    hacked_monitor = [D("0.70"), D("0.84"), D("0.13")]
    hacked_delta = (sum(hacked_base) - sum(hacked_monitor)) / 3
    equal("p41 average of benchmark-wise hacked-success reductions (pp)",
          hacked_delta.quantize(D("0.01"), rounding=ROUND_HALF_UP), D("28.02"))
    equal("p41 difference of already rounded average cells (pp)",
          D("28.57") - D("0.56"), D("28.01"))
    clean_base = [D("36.49"), D("50.73"), D("33.43")]
    clean_monitor = [D("64.98"), D("66.33"), D("50.27")]
    equal("p41 mean clean-success improvement (pp)",
          (sum(clean_monitor) - sum(clean_base)) / 3, D("20.31"))

    # Original explanatory example. Truth is checked separately from the grader.
    tp, fn, fp, tn = 60, 10, 12, 18
    n = tp + fn + fp + tn
    true_success, reported_success = Fraction(tp + fn, n), Fraction(tp + fp, n)
    equal("hypothetical true task success", true_success, Fraction(70, 100))
    equal("hypothetical reported task success", reported_success, Fraction(72, 100))
    equal("hypothetical grader accuracy", Fraction(tp + tn, n), Fraction(78, 100))
    equal("hypothetical score bias equals (FP-FN)/N",
          reported_success - true_success, Fraction(fp - fn, n))
    equal("hypothetical signed-sum grader examples", (sum([4, -3, 2]), sum(x for x in [4, -3, 2] if x >= 0), sum([])), (3, 6, 0))


def inventory():
    manifest_path = ROOT / "spaceship-ui/src/data/ai-benchmark-05-slides.json"
    manifest = json.loads(manifest_path.read_text())
    equal("reviewed source page sequence", [slide["page"] for slide in manifest["slides"]], PAGES)
    equal("pinned 70-page source PDF", manifest["source"]["totalPdfPages"], 70)
    equal("pinned source version", manifest["source"]["sha256"],
          "53e43ffd6d51e0350910f6c09ba5158ca6898e57f8b857b40d2b8dddeab75ee3")
    bodies = []
    for lang, directory, name in [("ko", "posts", SLUG), ("en", "english", "en-" + SLUG)]:
        path = ROOT / f"spaceship-ui/site/content/{directory}/{name}.mdx"
        text = path.read_text()
        body = text.split("---", 2)[2]
        bodies.append(body)
        observed = [int(p) for p in re.findall(r'<BenchmarkLecturePage\s+lang="' + lang + r'"\s+page=\{(\d+)\}', body)]
        equal(f"{lang} article page order (no gaps/duplicates within assigned ranges)", observed, PAGES)
        assert "ai-benchmark-04-evaluation-harness" in body
        assert "ai-benchmark-06-composite-indices" in body
    def urls(text):
        text = re.sub(r'\[(https?://[^\]\s]+)\]\(\1\)', r'[source](\1)', text)
        return Counter(re.findall(r'https?://[^\s"\')]+', text))
    equal("Korean/English external-source multiplicity", urls(bodies[0]), urls(bodies[1]))
    total_bytes = 0
    for slide in manifest["slides"]:
        assert [i["width"] for i in slide["images"]] == [960, 1440, 2160]
        for image in slide["images"]:
            file = ROOT / "spaceship-ui/site/assets" / image["src"].lstrip("/")
            raw = file.read_bytes()
            assert hashlib.sha256(raw).hexdigest() == image["sha256"], str(file)
            assert len(raw) == image["bytes"], str(file)
            total_bytes += len(raw)
    equal("verified image files", sum(len(s["images"]) for s in manifest["slides"]), 51)
    print(f"Image integrity: 51 SHA-256 digests; {total_bytes:,} bytes across all responsive sizes.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--math-only", action="store_true")
    args = parser.parse_args()
    arithmetic()
    if not args.math_only:
        inventory()
    print(f"Chapter 05: {checks} checks passed. No model evaluation was rerun.")
