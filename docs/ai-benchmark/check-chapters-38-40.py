"""Check worked numbers, independent grading, reruns, and the 40-chapter sequence."""
from fractions import Fraction
import json
from pathlib import Path
import re
import runpy
import subprocess
import sys
import tempfile
import unittest

SITE = Path(__file__).resolve().parents[2] / "spaceship-ui/site"
SCRIPT = SITE / "assets/benchmarks/daily_totals.py"
GRADE = runpy.run_path(str(SCRIPT))["grade"]


class PersonalBenchmark(unittest.TestCase):
    def test_decision(self):
        self.assertEqual((72+20, 78+19), (92, 97))
        self.assertEqual((8/80, 2/80, 1/20), (.1, .025, .05))
        self.assertEqual((100*Fraction(1, 4)+100*Fraction(3, 5))/2, 42.5)
        self.assertEqual(((4-1)/4 + (2-1)/4)/2, .5)
        self.assertEqual(8-2, 6)

    def test_joint(self):
        runs = [(True, False)] * 6 + [(True, True)] * 2 + [(False, False), (False, True)]
        self.assertEqual(sum(correct and not posted for correct, posted in runs), 6)
        self.assertEqual(sum(posted for _, posted in runs), 3)

    def test_grader(self):
        correct = {"2026-12-01": (1, 5), "2026-12-02": (2, -3)}
        header = "date,count,total\n"
        first, second = "2026-12-01,1,5\n", "2026-12-02,2,-3\n"
        for text, verdict in [
            (second + first, "pass"),
            (first + first + second, "duplicate-date"),
            (first, "dates"),
            (first + "2026-12-02,1,-3\n", "values"),
            (second + "bad", "format"),
        ]:
            self.assertEqual(GRADE(header + text, correct), verdict)
        self.assertEqual(GRADE("not csv", correct), "header")
        self.assertEqual(GRADE("", correct), "no-output")

    def test_runs(self):
        with tempfile.TemporaryDirectory() as root:
            def call(*args):
                return subprocess.check_output([sys.executable, SCRIPT, *args], text=True,
                                               env={"TMPDIR": root})
            demo = call()
            self.assertIn("oracle: trials 8/8, any 4/4, all 4/4", demo)
            self.assertIn("A: trials 4/8, any 2/4, all 2/4", demo)
            self.assertIn("B: trials 7/8, any 4/4, all 3/4", demo)
            report = Path(demo.split("Report: ")[1].strip())
            self.assertEqual(len(json.loads((report / 'results.json').read_text())), 24)
            self.assertEqual(len(json.loads((report / 'manifest.json').read_text())['inputs']), 4)
            (Path(root) / 'repeat-1.csv').write_text("date,count,total\n2026-12-01,2,10\n")
            self.assertIn("trial: trials 1/8, any 1/4, all 0/4",
                          call("--submissions", root, "--label", "trial"))

    def test_navigation(self):
        posts = sorted((SITE / "content/posts").glob("ai-benchmark-*.mdx"))
        self.assertEqual(len(posts), 40)
        for pos, post in enumerate(posts, 1):
            for prefix, file in [("", post), ("/en", SITE / "content/english" / ("en-" + post.name))]:
                text = file.read_text()
                self.assertIn(f"  order: {pos}\n", text)
                for index in (pos-2, pos):
                    if 0 <= index < len(posts):
                        self.assertIn(f"]({prefix}/posts/{posts[index].stem}/", text, file.name)

    def test_sources(self):
        registry = json.loads((SITE.parent / 'src/data/benchmark-excerpts.json').read_text())
        for slug, deck in registry.items():
            for page in deck['pages']:
                path = SITE / 'assets/assets/posts/ai-benchmark/excerpts' / f'{slug}-{page}.webp'
                self.assertEqual(path.read_bytes()[8:12], b'WEBP', path)
        for language in ['posts', 'english']:
            ranges = {deck: set() for deck in ['cme7','z12','z13','z15']}
            for file in (SITE / 'content' / language).glob('*ai-benchmark-*.mdx'):
                for tag in re.findall(r'<(?:BenchmarkSlide|StanfordSlide|BenchmarkLecturePage) [^>]*>', file.read_text()):
                    src = re.search('deck="([^"]+)"', tag)
                    name = src[1].replace('lecture', 'z') if src else 'z12'
                    if name in ranges:
                        first = int(re.search(r'page=\{(\d+)\}', tag)[1])
                        end = re.search(r'end=\{(\d+)\}', tag)
                        ranges[name].update(range(first, 1+(int(end[1]) if end else first)))
            for deck, pages in ranges.items():
                self.assertEqual(pages, set(range(1, registry[deck]['count']+1)), deck)


if __name__ == "__main__":
    unittest.main()
