"""Recalculate the 16–21 examples and check both editions without executing article code."""

from decimal import Decimal
from pathlib import Path
import re
from statistics import geometric_mean, mean, median, pstdev
import unittest


class CodingExamples(unittest.TestCase):
    def test_16_model_and_harness(self):
        a, b = (4, 6, 6, 7), (5, 5, 7, 8)
        self.assertEqual((b[0]-a[0], b[1]-b[0], b[3]-b[1]), (1, 0, 3))
        self.assertEqual((a[1]-a[0], b[1]-a[1], b[3]-b[1]), (2, -1, 3))
        self.assertEqual(round(100 * (51.4 / 41.4 - 1), 1), 24.2)
        self.assertEqual(440 * 45 / 55 / 4, 90)
        self.assertEqual([round(x - 53.6, 1) for x in (62, 58.4)], [8.4, 4.8])

    def test_17_regrade(self):
        files = ["20.00", "20", "120"]
        self.assertEqual(sum(x == "20.00" for x in files), 1)
        self.assertEqual(sum("20" in x for x in files), 3)
        self.assertEqual(sum(Decimal(x) == 20 for x in files), 2)
        self.assertEqual(sum([30, 30, 18]) * 20, 1560)

    def test_18_resume_and_finish(self):
        minutes = [26 + 12 + 14 + 10, 26 + 2 + 10]
        self.assertEqual([m + 5 for m in minutes], [67, 43])
        self.assertEqual([m * 20 for m in minutes], [1240, 760])
        groups = [[5, 3], [4, 4]]
        self.assertEqual([sum(g) for g in groups], [8, 8])
        self.assertEqual([g.count(5) for g in groups], [1, 0])

    def test_19_migration(self):
        cases = [[18, 22], [18, None, 22], [0, 20], [None, None]]
        results = []
        for case in cases:
            first = [x or 0 for x in case]
            second = [x for x in first if x]
            third = [x for x in case if x is not None]
            results.append([mean(xs) if xs else None for xs in (first, second, third)])
        self.assertEqual([sum(row[i] == row[-1] for row in results) for i in range(3)], [2, 3, 4])
        self.assertEqual((30*80 + 10*40)/40, 70)
        self.assertEqual(round((120*80 + 10*40)/130, 1), 76.9)

    def test_20_timing(self):
        self.assertEqual([0.08 <= 0.01 + 0.001*abs(y) for y in (100, 0)], [True, False])
        pairs = [(10, 12), (12, 12), (8, 10), (10, 11), (10, 50)]
        ratios = [sub/ref for ref, sub in pairs]
        self.assertEqual(median(ratios), 1.2)
        self.assertEqual(round(mean(ratios), 2), 1.91)
        self.assertEqual(mean([2, 0.5]), 1.25)
        self.assertAlmostEqual(geometric_mean([2, 0.5]), 1)
        self.assertEqual((10+10)/(5+20), 0.8)

    def test_21_selection(self):
        outcomes = [1, 0, 1, 1, 0, 0, 1, 0]
        self.assertEqual((mean(outcomes), pstdev(outcomes)), (0.5, 0.5))
        self.assertEqual(pstdev([1]*8), 0)
        self.assertEqual(round(100*2699/21681, 2), 12.45)
        self.assertEqual(round((73.5/47.8 - 1) * 100, 1), 53.8)
        gaps = [(42.4, 4.8), (50, 48.7), (49.5, 44), (52.2, 44), (54.2, 52.2), (15.1, 11.5)]
        self.assertEqual([round(x-y, 1) for x, y in gaps], [37.6, 1.3, 5.5, 8.2, 2.0, 3.6])
        self.assertEqual(round(1 - 0.9**10, 3), 0.651)
        runs = [("A", True, 10, 12), ("B", False, 5, 7), ("C", True, 8, 21)]
        self.assertEqual(min((r for r in runs if r[1]), key=lambda r: r[2])[0], "C")
        self.assertEqual(sum(r[3] for r in runs), 40)
        self.assertEqual(round(12/11, 3), 1.091)

    def test_language_pairs_and_slide_coverage(self):
        site = Path(__file__).resolve().parents[2] / "spaceship-ui/site"
        primary = []
        for number in range(16, 22):
            path, = (site / "content/posts").glob(f"ai-benchmark-{number}-*.mdx")
            ko = path.read_text(encoding="utf-8")
            en = (site / "content/english" / ("en-" + path.name)).read_text(encoding="utf-8")
            for pattern in (r'<BenchmarkSlide [^>]+>', r'<Math [^>]+>', r'```.+?```', r'\]\(([^)]+)\)'):
                self.assertEqual(re.findall(pattern, ko, re.S), re.findall(pattern, en.replace("/en/posts/", "/posts/"), re.S))
            for neighbor in (number - 1, number + 1):
                self.assertIn(f"/posts/ai-benchmark-{neighbor}-", ko)
            for deck, page in re.findall(r'<BenchmarkSlide deck="(z\d+)" page=\{(\d+)\}', ko):
                self.assertTrue((site / "assets/assets/posts/ai-benchmark/excerpts" / f"{deck}-{page}.webp").is_file())
                if deck == "z12":
                    primary.append(int(page))
        self.assertEqual(primary, [*range(42, 51), *range(25, 35), *range(51, 68)])


if __name__ == "__main__":
    unittest.main()
