"""Recompute the five worked examples with Python's standard library."""

from fractions import Fraction as F
from itertools import combinations
from pathlib import Path
import re
import unittest


class Examples(unittest.TestCase):
    def test_11_distinguishing_predictions_and_proofs(self):
        def fits(time, reading):
            return [abs(p - reading) <= F("0.6") for p in (2 * time, time**2)]

        self.assertEqual(fits(1, F("1.5")), [True, True])
        self.assertEqual(fits(4, F("15.8")), [False, True])
        self.assertGreater((-2)**2, (-1)**2)
        self.assertEqual((F(18, 20), F(18, 100)), (F("0.90"), F("0.18")))

    def test_12_coverage(self):
        ordered = [1, 1, 1, 0, 1, 1, 1, 1, 0, 0]
        results = []
        for attempted in (10, 7, 2, 0):
            correct = sum(ordered[:attempted])
            wrong = attempted - correct
            withheld = len(ordered) - attempted
            net = 100 * F(correct - wrong, len(ordered))
            risk = F(wrong, attempted) if attempted else None
            hallucination = F(wrong, wrong + withheld)
            f1 = F(2 * correct, len(ordered) + attempted)
            minutes = 10 * wrong + 2 * withheld
            results.append((net, risk, hallucination, f1, minutes))
        self.assertEqual(results, [
            (40, F(3, 10), 1, F(7, 10), 30),
            (50, F(1, 7), F(1, 4), F(12, 17), 16),
            (20, 0, 0, F(1, 3), 16),
            (0, None, 0, 0, 20),
        ])
        self.assertEqual(2 * F("0.4") + 3 * F("0.6"), F("2.6"))

    def test_13_instruction_and_prompt(self):
        def checks(text):
            words = text.split()
            first = words[0] if words else ""
            return (
                len(words) == 3,
                "mina" not in text.casefold(),
                re.fullmatch(r"ID[0-9]{2}", first) is not None,
            )

        rows = list(map(checks, ("ID17 CHECK LOG", "ID23 MINA CHECK", "PLEASE RETRY")))
        self.assertEqual(sum(map(sum, rows)), 6)
        self.assertEqual(sum(map(all, rows)), 1)
        self.assertEqual(checks("ID23 CHECK"), (False, True, True))
        self.assertFalse(all(checks("ID170 CHECK LOG")))
        self.assertTrue(all(checks("ID99 CHECK LOG")))
        self.assertEqual(F(10 + 30, 10 + 40), F("0.8"))
        self.assertEqual((1 + F(30, 40)) / 2, F("0.875"))

    def test_14_code_and_selection(self):
        def possible(w):
            return any((w - left) % 2 == 0 for left in range(2, w, 2))

        def errors(candidate):
            return [w for w in range(1, 101) if candidate(w) != possible(w)]

        self.assertEqual(errors(lambda w: w % 2 == 0), [2])
        self.assertEqual(errors(lambda w: w >= 4 and w % 2 == 0), [])
        first = list(combinations((0, 1, 0, 0, 1), 3))
        second = list(combinations((1, 1, 0, 1, 0), 2))
        self.assertEqual(F(sum(map(any, first)), len(first)), F("0.9"))
        self.assertEqual(1 - F("0.6")**3, F("0.784"))
        self.assertEqual(F(sum(map(all, second)), len(second)), F("0.3"))
        self.assertEqual(F(sum(map(any, second)), len(second)), F("0.9"))
        self.assertEqual(3 * (4 + 1) + 2, 17)

    def test_15_resolutions(self):
        def evaluate(candidate):
            return (not candidate(2), candidate(8), not candidate(3))

        changes = [lambda w: w % 2 == 0, lambda _: False, lambda w: w >= 4 and w % 2 == 0]
        self.assertEqual(list(map(evaluate, changes)), [
            (False, True, True), (True, False, True), (True, True, True)
        ])
        self.assertEqual(F("33.2") - 16, F("17.2"))
        self.assertEqual(731 + 276 + 858, 1865)
        a = {i: i < 8 for i in range(10)}
        b = {i: i != 11 for i in (0, 1, 2, 3, 10, 11)}
        self.assertEqual(F(sum(a.values()) + sum(b.values()), len(a) + len(b)), F("0.8125"))
        self.assertEqual(F(sum((a | b).values()), len(a | b)), F("0.75"))

    def test_article_pairs(self):
        content = Path(__file__).resolve().parents[2] / "spaceship-ui/site/content"
        for number in range(11, 16):
            with self.subTest(number=number):
                ko, = (content / "posts").glob(f"ai-benchmark-{number}-*.mdx")
                a = ko.read_text(encoding="utf-8")
                b = (content / "english" / ("en-" + ko.name)).read_text(encoding="utf-8")
                for pattern in (
                    r"<Math [^>]+/>",
                    r"<BenchmarkSlide [^>]+/>",
                    r"<BenchmarkLecturePage .*?page=\{(\d+)\}",
                    r"\]\((https?://[^)]+)\)",
                    r"```python\n([\s\S]+?)```",
                ):
                    self.assertCountEqual(re.findall(pattern, a), re.findall(pattern, b))
                for prefix, body in (("", a), ("/en", b)):
                    for other in (number - 1, number + 1):
                        self.assertIn(f"]({prefix}/posts/ai-benchmark-{other}-", body)


if __name__ == "__main__":
    unittest.main()
