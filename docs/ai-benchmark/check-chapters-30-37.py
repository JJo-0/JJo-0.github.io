"""Offline calculations and bilingual references in the vision and memory lessons."""

import json
import re
from fractions import Fraction as F
from math import isclose, log10, sqrt
from pathlib import Path


def examples():
    # 30. A majority of models, each succeeding on a majority of ten trials.
    def exclude(wins):
        return sum(w > 5 for w in wins) >= 3

    assert exclude([6, 6, 6, 0]) and not exclude([10, 10, 5, 5])
    r2, R2 = 1 + 1, 1 + 2
    assert isclose(sqrt(r2) * sqrt(R2), sqrt(6))
    assert (2 * (13 + 6), 2 * 18 + 6, 2 * (18 + 6)) == (38, 42, 48)
    assert 6 - 1 + 4 == 9

    # 31. Reassign two cells while preserving the column sums.
    assert F(sum(a != b for a, b in zip("24.70", "26.70")), 5) == F(1, 5)
    assert round(2 / 26.70 * 100, 2) == 7.49
    ref = [(12, 18), (6, 8), (7, 9)]
    out = [(12, 8), (6, 18), (7, 9)]
    assert list(map(sum, zip(*ref))) == list(map(sum, zip(*out))) == [25, 35]
    assert sum(sum(a == b for a, b in zip(r, o)) for r, o in zip(ref, out)) == 4
    assert sum(r == o for r, o in zip(ref, out)) == 1
    trials = [3, 2, 3, 1, 3]
    assert (sum(trials) / 15, trials.count(3) / 5) == (0.8, 0.6)

    # 32. Read log-scale endpoints from pixel offsets.
    assert [round(90 * log10(v / 10), 1) for v in [10, 20, 40, 80, 100]] == [0, 27.1, 54.2, 81.3, 90]
    assert [round(10 ** (1 + y / 90), 2) for y in (44, 45, 46)] == [30.82, 31.62, 32.44]
    assert isclose(72.5 - 22.1, 50.4)

    # 33. Scaling, reflow and box overlap.
    x, y = 1230 / 1600 * 800, 108 / 900 * 450
    assert (x, y) == (615, 54) and 600 <= x <= 630 and 45 <= y <= 63 and y < 390
    overlap = (60 - 20) * 36
    assert overlap / (2 * 60 * 36 - overlap) == 0.5
    assert isclose(85.9 - 55.5, 30.4)

    # 34. Integer hundredths of a second avoid float rounding at the clip boundary.
    def seen(start, step):
        return sum(242 <= t < 262 for t in range(start, 1000, step))

    assert (seen(0, 100), seen(50, 100), seen(0, 20)) == (0, 1, 1)
    assert sum(seen(i, 100) for i in range(100)) == 20
    assert ((sqrt(81) + sqrt(25)) / 2) ** 2 == 49
    assert (81 + 25) / 2 == 53

    # 35. BFS visits each node at its shortest distance.
    first = set("BCD")
    second = (set("D") | set("E")) - first
    answer = set("DE")
    assert second == {"E"} and F(2 * len(second & answer), len(second) + len(answer)) == F(2, 3)
    assert 1500 + 1000 + 5000 == 7500
    scores = [90, 40, 80]
    assert sum(scores) / 3 == 70 and sum(s * w for s, w in zip(scores, [1, 8, 1])) / 10 == 49

    # 36. Original tables, not re-runs of the models.
    assert isclose(82.7 - 76.7, 6) and 40.5 - 41.0 == -0.5
    assert 69 + 226 + 156 == 451
    assert isclose(74.9 - 58.6, 16.3) and isclose(108.3 - 26.9, 81.4)

    # 37. Two boxes with a common corner and aligned axes.
    assert round(1000 / (20.2 * 10 * 5), 4) == 0.9901
    assert F(20 * 8 * 5, 1000 + 25 * 8 * 5 - 800) == F(2, 3)
    assert 6 / 8 == 0.75 and 6 / 10 == 0.60


def editions():
    ui = Path(__file__).resolve().parents[2] / "spaceship-ui"
    content = ui / "site/content"
    registry = json.loads((ui / "src/data/benchmark-excerpts.json").read_text())
    for chapter in range(30, 38):
        ko, = (content / "posts").glob(f"ai-benchmark-{chapter}-*.mdx")
        en = content / "english" / ("en-" + ko.name)
        left, right = ko.read_text(), en.read_text()
        for doc in left, right:
            assert doc.count('id="stanford-slide"') == 1
            for adjacent in (chapter - 1, chapter + 1):
                assert f"/posts/ai-benchmark-{adjacent}-" in doc
        for pattern in (r'<Math .*?/>', r'<BenchmarkSlide deck="(.*?)" page=\{(\d+)\}', r'<ReferenceFigure src="([^"]+)"', r'https://[^\s")]+'):
            assert re.findall(pattern, left) == re.findall(pattern, right), (chapter, pattern)
        for deck, page in re.findall(r'<BenchmarkSlide deck="(.*?)" page=\{(\d+)\}', left):
            assert page in registry[deck]["pages"]
        assert left.count('<BenchmarkSlide ') + left.count('<ReferenceFigure ') >= 1


if __name__ == "__main__":
    examples()
    editions()
    print("30–37 worked examples, adjacent links, equations and paired figures passed")
