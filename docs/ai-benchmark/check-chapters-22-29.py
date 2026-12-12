"""Offline checks for the worked examples and paired lecture pages in 22–29."""

from fractions import Fraction as F
from itertools import combinations
from math import prod
from pathlib import Path
import re


def examples():
    # 22: source retrieval versus answer quality
    relevant, retrieved = set("ABCD"), set("ABX")
    correct = len(relevant & retrieved)
    assert (F(correct, len(retrieved)), F(correct, len(relevant))) == (F(2, 3), F(1, 2))
    assert (5 + 1) / (5 + 2 + 1 + 2) == 0.6

    # 23: conditional passes
    passing = [10, 9, 8, 8, 6]
    assert prod(F(after, before) for before, after in zip(passing, passing[1:])) == F(3, 5)

    # 24: two trials drawn without replacement, plus relative improvement
    pairs = list(combinations([True] * 4 + [False], 2))
    assert (sum(map(all, pairs)), sum(map(any, pairs)), len(pairs)) == (6, 10, 10)
    assert F(20) * F(129, 100) == F("25.8")

    # 25: click, readback and discordant outcomes
    assert (480 * 2, 332 * 2) == ((900 + 1020) / 2, (640 + 688) / 2)
    clicked, saved = set(range(8)), set(range(6)) | {8}
    assert (len(clicked), len(saved), len(clicked ^ saved)) == (8, 7, 3)

    # 26: reviewer agreement and position effects
    assert (44 * 30, 44 * 5) == (1320, 220)
    expected = F(7, 10) ** 2 + F(3, 10) ** 2
    assert (F(8, 10) - expected) / (1 - expected) == F(11, 21)
    paired = list(zip("ABAA", "ABBB"))
    assert sum(first != second for first, second in paired) == 2

    # 27: cancellation cutoff, five attempts, citation adjustment
    def saving(rate):
        return 150_000 - (120_000 + 150_000 * F(rate, 100))

    assert [saving(r) for r in [19, 20, 21, 30]] == [1500, 0, -1500, -15000]
    assert 80 * 5 * 26 == 10400
    assert F(7, 10) + F(3, 10) * F(3, 4) == F("0.925")

    # 28: human effort, sample selection and cost
    review, rework = 5 * 3 + 3 * 5 + 2 * 10, 3 * 8 + 2 * 20
    saved = 200 - review - rework
    assert (saved, F(saved, 200)) == (86, F("0.43"))
    assert 1 - F(15 + 39, 160) == F("0.6625")
    assert (12000 / 5, round(12000 * 60 / saved)) == (2400, 8372)
    assert round(21.63 / 7.23, 2) == 2.99

    # 29: time horizon in seconds and net worth after moving cash
    assert [7200 * (F(100, p) - 1) for p in (50, 80, 90)] == [7200, 1800, 800]
    assert 410 + 55 + 30 * 2 == 465 + 30 * 2 == 525


def editions():
    path = Path(__file__).resolve().parents[2] / "spaceship-ui/site/content"
    frames = 0
    for n in range(22, 30):
        (article,) = (path / "posts").glob(f"ai-benchmark-{n}-*.mdx")
        ko = article.read_text(encoding="utf-8")
        en = (path / "english" / f"en-{article.name}").read_text(encoding="utf-8")
        for pattern in (r"^<BenchmarkSlide .*?/>", r"^<Math .*?/>", r"\]\((https://[^)]+)\)", r"```python\n[\s\S]+?\n```"):
            assert re.findall(pattern, ko, re.M) == re.findall(pattern, en, re.M), (n, pattern)
        assert ko.count('id="stanford-slide"') == en.count('id="stanford-slide"') == 1
        frames += ko.count("<BenchmarkSlide ")
        if n == 24:
            for deck, first, last in (("cme7", 59, 84), ("z13", 38, 50), ("z15", 54, 68)):
                spans = re.findall(rf'<BenchmarkSlide deck="{deck}" page=\{{(\d+)\}} end=\{{(\d+)\}}', ko)
                assert [p for a, b in spans for p in range(int(a), int(b) + 1)] == list(range(first, last + 1))
    return frames


if __name__ == "__main__":
    examples()
    print(f"22–29 arithmetic passed, 8 paired articles, {editions()} paired figures")
