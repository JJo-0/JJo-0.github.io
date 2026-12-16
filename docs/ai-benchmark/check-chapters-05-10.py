"""Supplement the existing per-chapter checks with the new worked examples."""

from fractions import Fraction as F
from pathlib import Path
import re
import unittest

CONTENT = Path(__file__).resolve().parents[2] / "spaceship-ui/site/content"


class Examples(unittest.TestCase):
    def test_05_selection_and_judgment(self):
        left = {"read", "sum", "save"}
        right = {"read", "sum", "validate"}
        self.assertEqual(F(len(left & right), len(left | right)), F("0.5"))
        self.assertEqual(100 * F(37, 80), F("46.25"))
        self.assertEqual(F("64.3") - F("22.9"), F("41.4"))
        self.assertEqual(F("51.6") - F("41.9"), F("9.7"))

    def test_06_normalization_and_weights(self):
        def briefcase(elo):
            return 15 * min(1, max(0, F(elo - 500, 2000)))

        self.assertEqual([briefcase(v) for v in (400, 1500, 2600)], [0, F("7.5"), 15])
        weights = [80, 56, 12, 5]  # multiply all four weights by ten
        self.assertEqual([round(100*w/sum(weights), 2) for w in weights],
                         [52.29, 36.60, 7.84, 3.27])

        def indices(scores):
            total = sum(s*w for s, w in zip(scores, weights, strict=True))
            return sum(scores)/4, round(total/sum(weights), 2)

        self.assertEqual(indices((60, 70, 40, 20)), (47.50, 60.78))
        self.assertEqual(indices((70, 40, 50, 50)), (52.50, 56.80))
        self.assertEqual(indices((50, 70, 50, 50)), (55.00, 57.32))
        self.assertEqual(indices((72, 40, 50, 50)), (53.00, 57.84))
        self.assertEqual(F("46.5") - F("44.03"), F("2.47"))

    def test_06_cost_and_preferences(self):
        candidates = {"A": (1, 70), "B": (2, 68), "C": (3, 80)}
        kept = {name for name, (cost, score) in candidates.items()
                if not any(p <= cost and s >= score and (p < cost or s > score)
                           for p, s in candidates.values())}
        self.assertEqual(kept, {"A", "C"})
        expected = 1 / (1 + F(10)**((600 - 1000)//400))
        self.assertEqual(expected, F(10, 11))
        self.assertEqual([1000 + 22*(score - expected) for score in (1, 0)], [1002, 980])
        self.assertEqual(100 * (F("21.63") - F("7.23")), 1440)

    def test_07_to_08(self):
        def micro_macro(x, y):
            return x+y, 50*(F(x, 90) + F(y, 10))

        self.assertEqual(micro_macro(81, 3), (84, 60))
        self.assertEqual(micro_macro(72, 9), (81, 85))
        self.assertEqual(F("0.75")/2, F(3, 8))
        self.assertEqual(round(100/198, 3), 0.505)

    def test_10_ambiguous_examples(self):
        # Rebuild each output via coordinates, independently of the zip-based article code.
        def transforms(grid):
            columns = ["".join(row[j] for row in grid) for j in range(len(grid[0]))]
            return columns, [row[::-1] for row in columns]

        for grid, target in ((["10", "10"], ["11", "00"]),
                             (["020", "020"], ["00", "22", "00"])):
            self.assertEqual(transforms(grid), (target, target))

        predictions = [transforms(["100", "020"]), transforms(["03", "40", "00"])]
        targets = [["01", "20", "00"], ["040", "003"]]
        hits = [[answer == target for answer in pair]
                for pair, target in zip(predictions, targets, strict=True)]
        self.assertEqual(hits, [[False, True], [False, True]])
        self.assertFalse(all([hits[0][1], hits[1][0]]))
        self.assertTrue(all(any(row) for row in hits))
        self.assertEqual([F(v)/4 for v in ("0.06", "0.24")], [F("0.015"), F("0.06")])

    def test_language_pairs(self):
        for n in range(5, 11):
            with self.subTest(chapter=n):
                ko, = (CONTENT / "posts").glob(f"ai-benchmark-{n:02}-*.mdx")
                a = ko.read_text(encoding="utf-8")
                b = (CONTENT / "english" / ("en-" + ko.name)).read_text(encoding="utf-8")
                for pattern in (r"^#{2,3} ", r'https?://[^ )"\n<>]+', r"<BenchmarkSlide [^>]+/>",
                                r'```python[\s\S]+?```'):
                    self.assertEqual(re.findall(pattern, a, re.M), re.findall(pattern, b, re.M))
                self.assertCountEqual(re.findall(r"<Math [^>]+/>", a), re.findall(r"<Math [^>]+/>", b))
                for body, prefix in ((a, ""), (b, "/en")):
                    self.assertLessEqual(body.count("<StanfordSlide "), 1)
                    for neighbor in (n - 1, n + 1):
                        path, = (CONTENT / "posts").glob(f"ai-benchmark-{neighbor:02}-*.mdx")
                        self.assertIn(f"{prefix}/posts/{path.stem}/", body)


if __name__ == "__main__":
    unittest.main()
