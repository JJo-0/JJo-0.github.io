"""Daily totals v1. Python 3.10+, standard library only. No API calls.

python3 daily_totals.py
python3 daily_totals.py --submissions my-answers --label my-model-v1
The second command reads my-answers/<case>-<trial>.csv as data only.
"""
import argparse
import csv
import hashlib
import json
import platform
import subprocess
import sys
import tempfile
from io import StringIO
from pathlib import Path

PROMPT = ("Group the input CSV by date. Ignore blank readings. Keep zeros and "
          "negative integers. Omit dates with no readings. Return only CSV "
          "with header date,count,total and one row per date, in any order.")
# Expected values are hand-checked independently of the example solvers.
CASES = {
    "single": ("2026-12-01,7\n", {"2026-12-01": (1, 7)}),
    "repeat": ("2026-12-01,4\n2026-12-01,6\n", {"2026-12-01": (2, 10)}),
    "mixed": ("2026-12-02,0\n2026-12-01,5\n2026-12-02,-3\n",
              {"2026-12-02": (2, -3), "2026-12-01": (1, 5)}),
    "blank": ("2026-12-01,\n2026-12-02,3\n", {"2026-12-02": (1, 3)}),
}
TRIALS = 2
TIMEOUT = 5
VERSION = "daily-totals-v1"


def grade(answer, expected):
    if not answer.strip():
        return "no-output"
    try:
        rows = csv.reader(StringIO(answer), strict=True)
        if next(rows, None) != ["date", "count", "total"]:
            return "header"
        result = {}
        for day, count, total in rows:
            if day in result:
                return "duplicate-date"
            result[day] = (int(count), int(total))
    except (csv.Error, ValueError):
        return "format"
    if result.keys() != expected.keys():
        return "dates"
    return "pass" if result == expected else "values"


def example_solver(strategy):
    # This worker receives the input over stdin. Never execute a submitted file.
    totals = {}
    for day, value in list(csv.reader(sys.stdin))[1:]:
        if not value:
            continue
        count, total = totals.get(day, (0, 0)) if strategy != "A" else (0, 0)
        totals[day] = count + 1, total + int(value)
    if strategy == "drop":
        return  # Simulated missing response.
    writer = csv.writer(sys.stdout)
    writer.writerow(["date", "count", "total"])
    for day, pair in totals.items():
        writer.writerow([day, *pair])


def digest(data):
    return hashlib.sha256(data).hexdigest()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--submissions", type=Path)
    parser.add_argument("--label")
    args = parser.parse_args()
    if args.submissions and (not args.submissions.is_dir() or not args.label):
        parser.error("Provide both a submission directory and --label")
    script = Path(__file__).resolve()
    report = Path(tempfile.mkdtemp(prefix="daily-totals-"))
    inputs = report / "inputs"
    inputs.mkdir()
    records = []
    systems = [args.label] if args.submissions else ["oracle", "A", "B"]
    for name, (data, expected) in CASES.items():
        payload = "date,value\n" + data
        (inputs / (name + ".csv")).write_text(payload, encoding="utf-8")
        for system in systems:
            for trial in range(1, TRIALS + 1):
                filename = f"{name}-{trial}.csv"
                output = ""
                try:
                    if args.submissions:
                        output = (args.submissions / filename).read_text(encoding="utf-8-sig")
                    else:
                        # B is the correct algorithm with one fixed delivery failure.
                        strategy = "drop" if (system, name, trial) == ("B", "blank", 2) else system
                        with tempfile.TemporaryDirectory() as tmp:
                            process = subprocess.run(
                                [sys.executable, "-I", script, "--worker", strategy],
                                cwd=tmp, input=payload, text=True, capture_output=True,
                                timeout=TIMEOUT, check=True,
                            )
                            output = process.stdout
                    verdict = grade(output, expected)
                except FileNotFoundError:
                    verdict = "missing"
                except UnicodeDecodeError:
                    verdict = "encoding"
                except subprocess.TimeoutExpired:
                    verdict = "timeout"
                except (OSError, subprocess.CalledProcessError):
                    verdict = "error"
                records.append(dict(system=system, case=name, trial=trial, verdict=verdict,
                                    output_sha256=digest(output.encode()), output=output))
    manifest = dict(version=VERSION, python=platform.python_version(), prompt=PROMPT,
                    script_sha256=digest(script.read_bytes()), trials=TRIALS,
                    worker_timeout_seconds=None if args.submissions else TIMEOUT,
                    mode="replay" if args.submissions else "demo",
                    inputs={p.name:digest(p.read_bytes()) for p in sorted(inputs.iterdir())})
    (report / "manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    (report / "results.json").write_text(json.dumps(records, indent=2), encoding="utf-8")
    for system in systems:
        counts = [sum(r["verdict"] == "pass" for r in records
                      if r["system"] == system and r["case"] == case) for case in CASES]
        print(f"{system}: trials {sum(counts)}/{len(CASES)*TRIALS}, "
              f"any {sum(n>0 for n in counts)}/{len(CASES)}, "
              f"all {counts.count(TRIALS)}/{len(CASES)}")
    print("Report:", report)


if __name__ == "__main__":
    if len(sys.argv) == 3 and sys.argv[1] == "--worker":
        example_solver(sys.argv[2])
    else:
        main()
