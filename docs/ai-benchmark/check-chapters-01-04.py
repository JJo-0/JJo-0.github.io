"""Recalculate the examples and check source coverage in both language editions."""
from collections import defaultdict
from fractions import Fraction as F
from itertools import combinations, product
from math import comb, log, sqrt
from pathlib import Path
import csv
import json
import re
import unittest

UI = Path(__file__).resolve().parents[2] / "spaceship-ui"
ARTICLES = UI / "site/content"
SECTIONS = {
    1: {"cme7": [(1, 15)], "z01": [(32, 32)], "z13": [(1, 12), (25, 28), (51, 62)]},
    2: {"cme7": [(16, 58)], "z13": [(18, 24)], "z15": [(24, 53)]},
    3: {"z15": [(83, 88)]},
    4: {"z13": [(29, 37)], "z15": [(12, 23)], "z10": [(38, 38), (42, 49), (60, 61)]},
}


def article(number):
    path, = (ARTICLES / "posts").glob(f"ai-benchmark-{number:02}-*.mdx")
    return path.read_text(), (ARTICLES / "english" / ("en-" + path.name)).read_text()


def group_counts(trials, size):
    groups = list(combinations(trials, size))
    return tuple(F(sum(map(rule, groups)), len(groups)) for rule in (any, all))


class Foundations(unittest.TestCase):
    def test_01_agreement_and_model_card(self):
        observed = F(4 + 4, 10)
        expected = F(5, 10)**2 + F(5, 10)**2
        self.assertEqual((observed - expected) / (1 - expected), F(3, 5))
        self.assertEqual([round(-log(p), 3) for p in (.5, .8)], [.693, .223])
        self.assertEqual(F("72.5") - F("22.1"), F("50.4"))
        self.assertEqual(F("71.6") - F("5.6"), 66)

    def test_02_metrics(self):
        def metrics(tp, fp, fn, tn):
            p, r = F(tp, tp + fp), F(tp, tp + fn)
            return F(tp + tn, tp + fp + fn + tn), p, r, 2*p*r/(p+r)

        self.assertEqual(metrics(30, 5, 10, 55), (F(".85"), F(6, 7), F(".75"), F(".8")))
        self.assertEqual(metrics(36, 14, 4, 46), (F(".82"), F(".72"), F(".9"), F(".8")))
        self.assertEqual(F(14-5, 10-4), F("1.5"))
        pairs = list(product((.9, .6), (.8, .1)))
        self.assertEqual(sum(x > y for x, y in pairs) / len(pairs), .75)
        scores = [0, 20, 35, 50, 60, 70]
        self.assertEqual(sum(a+b for a, b in zip(scores, scores[1:])), 400)
        a = 1 / (1 + 10**((1200-1400)/400))
        self.assertEqual((round(a, 4), round(32*(1-a), 2), round(32*a, 2)), (.7597, 7.69, 24.31))

    def test_03_independent_and_observed_trials(self):
        self.assertEqual(group_counts([0, 1, 0, 0, 1], 2), (F(".7"), F(".1")))
        self.assertEqual(group_counts([0, 1, 0, 0, 1], 3), (F(".9"), 0))
        self.assertEqual(group_counts([1, 1, 0, 1, 0], 2)[1], F(".3"))
        self.assertEqual(group_counts([1, 1, 0, 0], 2), (F(5, 6), F(1, 6)))
        self.assertEqual(1 - (1 - F(".4"))**2, F(".64"))
        self.assertEqual(group_counts([1]*3 + [0]*7, 2), (F(24, 45), F(3, 45)))
        self.assertEqual(round(2*sum(comb(25, j) for j in range(11))/2**25, 4), .4244)
        for n, expected in [(100, (71.1, 86.7)), (1000, (77.4, 82.4))]:
            z, c = 1.96, int(.8*n)
            center = c + z*z/2
            offset = z*sqrt(c*(n-c)/n + z*z/4)
            self.assertEqual(tuple(round(100*x/(n+z*z), 1) for x in
                                   (center-offset, center+offset)), expected)

    def test_04_daily_totals(self):
        source = re.search(r"```csv\n(.*?)\n```", article(4)[0], re.S).group(1)
        data = defaultdict(list)
        for row in csv.DictReader(source.splitlines()):
            data[row["date"]].append(int(row["value"]))
        self.assertEqual({k: (len(v), sum(v)) for k, v in data.items()},
                         {"2026-12-01": (1, 5), "2026-12-02": (2, -3)})
        self.assertEqual((65-40)-(60-50), 15)

    def test_bilingual_sources(self):
        registry = json.loads((UI / "src/data/benchmark-excerpts.json").read_text())
        for num, assigned in SECTIONS.items():
            ko, en = article(num)
            for pattern in [r"<Math .*?/>", r"\]\((https?://[^)]+)\)", r"```[\s\S]*?```",
                            r'<BenchmarkSlide (.*?) alt="', r'<StanfordSlide .*?deck="(.*?)" (.*?)/>']:
                self.assertEqual(re.findall(pattern, ko), re.findall(pattern, en), num)
            for prefix, body in (("", ko), ("/en", en)):
                for other in range(max(1, num-1), num+2):
                    if other != num:
                        self.assertIn(f"]({prefix}/posts/ai-benchmark-{other:02}-", body)
                pages = defaultdict(list)
                for slide in re.findall(r"<(?:Benchmark|Stanford)Slide .*?/>", body):
                    deck = re.search(r'deck="([^"]+)"', slide).group(1).replace("lecture", "z")
                    props = {k: int(v) for k, v in re.findall(r"(page|end|focus)=\{(\d+)\}", slide)}
                    start = props["page"]
                    end = props.get("end", start)
                    focus = props.get("focus", end)
                    self.assertLessEqual(start, focus)
                    self.assertLessEqual(focus, end)
                    self.assertIn(str(focus), registry[deck]["pages"])
                    asset = UI / f"site/assets/assets/posts/ai-benchmark/excerpts/{deck}-{focus}.webp"
                    self.assertTrue(asset.is_file(), asset)
                    pages[deck].extend(range(start, end+1))
                self.assertEqual(pages, {deck: [p for a, b in ranges for p in range(a, b+1)]
                                         for deck, ranges in assigned.items()})


if __name__ == "__main__":
    unittest.main()
