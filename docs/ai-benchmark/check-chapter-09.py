#!/usr/bin/env python3
"""Reproduce Chapter 09 arithmetic and check its published source inventory.

The default run uses only Python's standard library and makes no network calls.
Use --math-only while the articles/assets are being edited. The optional
--official-judge PATH requires NumPy and the exact, locally supplied, pinned
run_judge_results.py. It extracts and executes only that file's calib_err AST
function; it never imports the upstream module or initializes its API client.

These are arithmetic checks and a synthetic function-level reproduction, not a
rerun of HLE/HLE-Diamond, model inference, or a correction of upstream results.
"""

import argparse
import ast
from decimal import Decimal
from fractions import Fraction
import hashlib
import json
import math
from pathlib import Path
import re
import sys


ROOT = Path(__file__).resolve().parents[2]
SLUG = "ai-benchmark-09-hle-and-hle-diamond"
PREVIOUS = "ai-benchmark-08-math-answer-grading"
NEXT = "ai-benchmark-10-arc-agi-rule-induction"
FIGURE_IDS = [
    "z13-p017", "hle-v12-fig3", "hle-v12-fig4",
    "z13-p060", "z13-p061", "cme7-p125",
]
OFFICIAL_JUDGE_SHA256 = "a796e74d6e58beab3bd88f46182f599443a102308b2d1c7e0b4b22f578468446"
OFFICIAL_COMMIT = "22ed3074b1e7b134bcbc09028d0ba320839b0655"


def serializable(value):
    if isinstance(value, Fraction):
        return {"exact_fraction": str(value), "decimal": float(value)}
    if isinstance(value, Decimal):
        return str(value)
    if isinstance(value, (tuple, list)):
        return [serializable(item) for item in value]
    if isinstance(value, dict):
        return {key: serializable(item) for key, item in value.items()}
    return value


class Checks:
    def __init__(self):
        self.results = []

    def equal(self, label, observed, expected):
        if observed != expected:
            raise AssertionError(f"{label}: {observed!r} != {expected!r}")
        self.results.append({"check": label, "value": serializable(observed)})

    def close(self, label, observed, expected, *, tolerance=1e-12):
        if not math.isclose(observed, expected, rel_tol=0.0, abs_tol=tolerance):
            raise AssertionError(f"{label}: {observed!r} != {expected!r}")
        self.results.append({"check": label, "value": observed,
                             "absolute_tolerance": tolerance})


def wilson_interval(correct, total, z=1.96):
    """Wilson score interval for an illustrative iid Bernoulli sample."""
    if not (isinstance(total, int) and total > 0 and 0 <= correct <= total):
        raise ValueError("Wilson inputs require 0 <= correct <= total, total > 0")
    proportion = correct / total
    denominator = 1 + z * z / total
    centre = (proportion + z * z / (2 * total)) / denominator
    half_width = z * math.sqrt(
        proportion * (1 - proportion) / total + z * z / (4 * total * total)
    ) / denominator
    return centre - half_width, centre + half_width


def rms_calibration_from_bins(bins):
    """Definition-level RMS calibration error over all supplied bins.

    Each tuple is (count, mean confidence, accuracy), with probabilities in
    [0, 1]. These bins are explicitly authored; no model output is loaded.
    """
    if not bins or any(n <= 0 or not 0 <= c <= 1 or not 0 <= a <= 1
                       for n, c, a in bins):
        raise ValueError("Each bin needs a positive count and probabilities")
    total = sum(n for n, _, _ in bins)
    return math.sqrt(sum(n / total * (confidence - accuracy) ** 2
                         for n, confidence, accuracy in bins))


def arithmetic(check):
    check.equal("Chapter 08: correct attempts / all attempts",
                Fraction(10, 192), Fraction(5, 96))
    check.equal("Chapter 08: items solved at least once / all items",
                Fraction(3, 12), Fraction(1, 4))

    # Hypothetical paired outcomes, not HLE or Diamond item-level observations.
    both_correct, a_only, b_only, both_wrong = 40, 30, 20, 10
    total = both_correct + a_only + b_only + both_wrong
    check.equal("Synthetic paired population size", total, 100)
    check.equal("Synthetic full-population accuracy A",
                Fraction(both_correct + a_only, total), Fraction(7, 10))
    check.equal("Synthetic full-population accuracy B",
                Fraction(both_correct + b_only, total), Fraction(3, 5))
    selected = b_only + both_wrong
    check.equal("Synthetic selection: items A failed", selected, 30)
    check.equal("Synthetic accuracy A conditional on A failing",
                Fraction(0, selected), Fraction(0))
    check.equal("Synthetic accuracy B conditional on A failing",
                Fraction(b_only, selected), Fraction(2, 3))

    for total, expected_pp in [(2500, "0.04"), (1000, "0.1"),
                                (500, "0.2"), (50, "2")]:
        check.equal(f"One correct item at N={total} (percentage points)",
                    Decimal(100) / Decimal(total), Decimal(expected_pp))

    original, retained = Fraction(600, 1000), Fraction(600, 900)
    check.equal("Synthetic accuracy before exclusions", original, Fraction(3, 5))
    check.equal("Synthetic accuracy after excluding 100 previously wrong items",
                retained, Fraction(2, 3))
    check.equal("Synthetic exclusion-only score change (percentage points)",
                100 * (retained - original), Fraction(20, 3))

    reasoning, knowledge = Fraction(4, 5), Fraction(2, 5)
    correct = 500 * reasoning + 500 * knowledge
    check.equal("Synthetic 500+500 partitions: total correct", correct, Fraction(600))
    check.equal("Synthetic equally weighted overall accuracy",
                correct / 1000, Fraction(3, 5))
    check.equal("Synthetic 20:80 usage mixture accuracy",
                Fraction(1, 5) * reasoning + Fraction(4, 5) * knowledge,
                Fraction(12, 25))
    check.equal("CAIS page snapshot: mean of displayed 78.8% and 54.4%",
                (Decimal("78.8") + Decimal("54.4")) / 2, Decimal("66.6"))

    expected_intervals = {
        1000: (56.93088606220993, 62.99257596606225),
        500: (55.64533144716549, 64.20217618221643),
        50: (46.18118910275937, 72.39181021375425),
    }
    for total, expected in expected_intervals.items():
        low, high = wilson_interval(3 * total // 5, total)
        check.close(f"Synthetic Wilson 95%, z=1.96, N={total}: lower (%)",
                    low * 100, expected[0])
        check.close(f"Synthetic Wilson 95%, z=1.96, N={total}: upper (%)",
                    high * 100, expected[1])

    rms = rms_calibration_from_bins([(100, 0.0, 0.0), (100, 1.0, 0.0)])
    check.close("Definition RMSCE: two complete bins, probability scale",
                rms, math.sqrt(0.5))
    check.close("Definition RMSCE: two complete bins, percent scale",
                rms * 100, 70.71067811865476)


def inventory(check):
    manifest_path = ROOT / "spaceship-ui/src/data/ai-benchmark-09-sources.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    figures = manifest["figures"]
    check.equal("Manifest: six reviewed figures in reading order",
                [figure["id"] for figure in figures], FIGURE_IDS)

    assets_root = ROOT / "spaceship-ui/site/assets"
    paths = []
    total_bytes = 0
    for figure in figures:
        check.equal(f"{figure['id']}: responsive image widths",
                    [item["width"] for item in figure["images"]],
                    [960, 1440, 2160])
        for image in figure["images"]:
            source_path = image["src"]
            if not source_path.startswith(f"/assets/posts/{SLUG}/"):
                raise AssertionError(f"Unexpected Chapter 09 asset path: {source_path}")
            file = assets_root / source_path.lstrip("/")
            if not file.resolve().is_relative_to(assets_root.resolve()):
                raise AssertionError(f"Asset path leaves site/assets: {source_path}")
            raw = file.read_bytes()
            check.equal(f"Asset integrity: {file.name}",
                        {"sha256": hashlib.sha256(raw).hexdigest(), "bytes": len(raw)},
                        {"sha256": image["sha256"], "bytes": image["bytes"]})
            paths.append(source_path)
            total_bytes += len(raw)
    check.equal("Manifest: responsive image count", len(paths), 18)
    check.equal("Manifest: distinct asset paths", len(set(paths)), 18)

    observed_by_language = {}
    for lang, directory, prefix in [("ko", "posts", ""), ("en", "english", "en-")]:
        article = ROOT / f"spaceship-ui/site/content/{directory}/{prefix}{SLUG}.mdx"
        text = article.read_text(encoding="utf-8")
        sections = text.split("---", 2)
        if len(sections) != 3:
            raise AssertionError(f"Missing frontmatter: {article}")
        body = sections[2]
        tags = re.findall(r"<BenchmarkHleFigure\b[^>]*>", body)
        observed, languages = [], []
        for tag in tags:
            figure = re.search(r"\bfigure=([\"'])([^\"']+)\1", tag)
            language = re.search(r"\blang=([\"'])([^\"']+)\1", tag)
            if figure is None or language is None:
                raise AssertionError(f"Explicit figure/lang required: {tag}")
            observed.append(figure.group(2))
            languages.append(language.group(2))
        observed_by_language[lang] = observed
        check.equal(f"{lang}: all six source figures in order", observed, FIGURE_IDS)
        check.equal(f"{lang}: localized figure captions", languages, [lang] * 6)
        prior_route = f"{'/en' if lang == 'en' else ''}/posts/{PREVIOUS}/"
        check.equal(f"{lang}: concrete link back to Chapter 08", prior_route in body, True)
        next_route = f"{'/en' if lang == 'en' else ''}/posts/{NEXT}/"
        next_links = re.findall(r"/(?:en/)?posts/ai-benchmark-10[^\s\"'<>)\]}]*", body)
        check.equal(f"{lang}: concrete link to Chapter 10", next_links, [next_route])
    check.equal("Korean/English source-figure order is identical",
                observed_by_language["ko"], observed_by_language["en"])
    return {"figures": len(figures), "image_files": len(paths),
            "image_bytes": total_bytes, "article_languages": ["ko", "en"]}


def reproduce_official_function(check, path):
    source = path.read_bytes()
    check.equal("Locally supplied official judge SHA-256",
                hashlib.sha256(source).hexdigest(), OFFICIAL_JUDGE_SHA256)
    tree = ast.parse(source.decode("utf-8"), filename=str(path))
    definitions = [node for node in tree.body
                   if isinstance(node, ast.FunctionDef) and node.name == "calib_err"]
    check.equal("Exactly one upstream calib_err function extracted", len(definitions), 1)
    if definitions[0].decorator_list:
        raise AssertionError("Unexpected decorated upstream function")
    try:
        import numpy as np
    except ImportError as error:
        raise RuntimeError("--official-judge needs NumPy; default arithmetic does not") from error

    # The hash above pins the exact source. Do not execute its import statements,
    # global AsyncOpenAI initialization, judge prompt, async calls or main().
    extracted = ast.fix_missing_locations(ast.Module(body=definitions, type_ignores=[]))
    namespace = {"np": np, "__builtins__": {"len": len, "range": range,
                                            "AssertionError": AssertionError}}
    exec(compile(extracted, filename=str(path) + "::calib_err-only", mode="exec"), namespace)
    confidence = np.array([0.0] * 100 + [1.0] * 100)
    correct = np.zeros(200, dtype=bool)
    observed = float(namespace["calib_err"](confidence, correct, p="2", beta=100))
    check.close("Pinned upstream function on the synthetic 200-item input", observed, 0.0)
    definition = rms_calibration_from_bins([(100, 0.0, 0.0), (100, 1.0, 0.0)])
    return {
        "commit": OFFICIAL_COMMIT,
        "sha256": OFFICIAL_JUDGE_SHA256,
        "executed_scope": "AST-extracted calib_err only; upstream module not imported",
        "synthetic_items": 200,
        "target_bin_size": 100,
        "pinned_function_probability": observed,
        "complete_bins_definition_probability": definition,
        "pinned_function_percent": observed * 100,
        "complete_bins_definition_percent": definition * 100,
        "interpretation": (
            "This pinned function skips its final bin. This synthetic local example "
            "does not establish how every published benchmark score was computed; "
            "no upstream code was changed and no model evaluation was rerun."
        ),
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--math-only", action="store_true",
                        help="Skip article, manifest and asset checks")
    parser.add_argument("--official-judge", type=Path, metavar="PATH",
                        help="Reproduce the pinned upstream calib_err on synthetic inputs")
    args = parser.parse_args()
    check = Checks()
    report = {
        "chapter": 9,
        "mode": "math-only" if args.math_only else "math-and-source-inventory",
        "network_calls": 0,
        "model_evaluation_rerun": False,
        "statistical_scope": (
            "Wilson intervals illustrate iid Bernoulli sampling at z=1.96. "
            "They do not make a fixed exam's observed accuracy uncertain, "
            "cover annotation errors, or replace paired model comparisons."
        ),
    }
    try:
        arithmetic(check)
        if not args.math_only:
            report["inventory"] = inventory(check)
        if args.official_judge is not None:
            report["official_function_reproduction"] = reproduce_official_function(
                check, args.official_judge)
        report["status"] = "passed"
    except (AssertionError, OSError, ValueError, KeyError, RuntimeError) as error:
        report["status"] = "failed"
        report["error"] = str(error)
    report["checks_passed"] = len(check.results)
    report["checks"] = check.results
    print(json.dumps(report, indent=2, ensure_ascii=False))
    return 0 if report["status"] == "passed" else 1


if __name__ == "__main__":
    sys.exit(main())
