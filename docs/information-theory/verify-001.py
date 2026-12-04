"""Recalculate the lesson's examples and check bilingual/source coverage.

Run from any working directory: python docs/information-theory/verify-001.py
Only the standard library is required. This verifies finite examples and source
structure; it is not a proof of the functional equation or a full site build.
"""
from collections import Counter
from contextlib import redirect_stdout
from fractions import Fraction
import hashlib
import io
import json
import math
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[2]
SLUG = 'information-theory-001-why-information-is-logarithmic'
KO = ROOT / 'spaceship-ui/site/content/posts' / f'{SLUG}.mdx'
EN = ROOT / 'spaceship-ui/site/content/english' / f'en-{SLUG}.mdx'
ko, en = KO.read_text(), EN.read_text()
math_pattern = r'<Math\b[^>]*tex=\{String\.raw`([^`]+)`\}'
assert re.findall(math_pattern, ko) == re.findall(math_pattern, en)
assert len(re.findall(math_pattern, ko)) == 72
assert len(re.findall(r'^## ', ko, re.M)) == len(re.findall(r'^## ', en, re.M))
assert len(re.findall(r'^### ', ko, re.M)) == len(re.findall(r'^### ', en, re.M))
assert len(re.findall(r'^\|', ko, re.M)) == len(re.findall(r'^\|', en, re.M))
assert Counter(re.findall(r'https://[^\s)"<>]+', ko)) == Counter(re.findall(r'https://[^\s)"<>]+', en))
assert not re.search(r'[가-힣]', en)
for page in range(1, 6):
    assert f'rlkey=c7m7i1ia4vz4arfie973j3j4o#page={page}' in ko
    assert f'rlkey=c7m7i1ia4vz4arfie973j3j4o#page={page}' in en
for name in ('surprisal.svg', 'sensor-joint-law.svg'):
    assert (ROOT / 'spaceship-ui/site/assets/assets/posts' / SLUG / name).is_file()

blocks = re.findall(r'```python\n(.*?)\n```', ko, re.S)
assert len(blocks) == 1
assert blocks == re.findall(r'```python\n(.*?)\n```', en, re.S)
namespace = {}
output = io.StringIO()
with redirect_stdout(output):
    exec(compile(blocks[0], str(KO), 'exec'), namespace)
surprisal = namespace['self_information']
for invalid in (0, -0.1, 1.1, float('nan'), float('inf')):
    try:
        surprisal(invalid)
    except ValueError:
        pass
    else:
        raise AssertionError(f'Invalid probability accepted: {invalid}')
for p in (Fraction(1, 2), Fraction(1, 4), Fraction(3, 4), Fraction(1, 100)):
    for q in (Fraction(1, 2), Fraction(1, 8), Fraction(3, 5)):
        assert math.isclose(surprisal(float(p*q)), surprisal(float(p))+surprisal(float(q)), rel_tol=0, abs_tol=1e-12)

dependent = {(0, 0): Fraction(3, 8), (0, 1): Fraction(1, 8),
             (1, 0): Fraction(1, 8), (1, 1): Fraction(3, 8)}
assert sum(dependent.values()) == 1
for (x, y), p_xy in dependent.items():
    marginal = sum(p for (a, _), p in dependent.items() if a == x)
    conditional = p_xy/marginal
    assert math.isclose(surprisal(float(p_xy)), surprisal(float(marginal))+surprisal(float(conditional)), rel_tol=0, abs_tol=1e-12)

p = Fraction(1, 4)
independent = {(0, 0): (1-p)**2, (0, 1): (1-p)*p, (1, 0): p*(1-p), (1, 1): p*p}
duplicate = {(0, 0): 1-p, (0, 1): 0, (1, 0): 0, (1, 1): p}
for joint in (independent, duplicate):
    assert sum(joint.values()) == 1
    assert sum(v for (x, _), v in joint.items() if x == 1) == p
    assert sum(v for (_, y), v in joint.items() if y == 1) == p
assert surprisal(float(independent[1, 1])) == 4
assert surprisal(float(duplicate[1, 1])) == 2

lengths = {}
for n in (1, 2, 5, 10):
    # Independent integer counting avoids verifying a float with the same float.
    exact_length = (3**n - 1).bit_length()
    assert math.ceil(n*math.log2(3)) == exact_length
    assert 2**exact_length >= 3**n > 2**(exact_length-1)
    lengths[str(n)] = exact_length
assert lengths == {'1': 2, '2': 4, '5': 8, '10': 16}

master = (ROOT / 'docs/information-theory/MASTER.md').read_text()
ids = re.findall(r'^- \*\*(I\d{2}\.\d{2})\*\* ', master, re.M)
nav = json.loads((ROOT / 'spaceship-ui/src/data/information-theory-series.json').read_text())
assert len(ids) == len(set(ids)) == nav['totalLearningUnits']
assert len(nav['modules']) == 26
for module in nav['modules']:
    assert module['units'] == sum(unit.startswith(module['id']+'.') for unit in ids)

result = {
    'status': 'passed',
    'scope': 'finite numerical examples, KO/EN structural parity, source-page mapping and curriculum IDs',
    'sourceSha256': hashlib.sha256(KO.read_bytes()).hexdigest(),
    'englishSha256': hashlib.sha256(EN.read_bytes()).hexdigest(),
    'mathComponentsPerLanguage': 72,
    'displayEquationsPerLanguage': len(re.findall(r'<Math\s+display\b', ko)),
    'ufSourcePagesLinked': [1, 2, 3, 4, 5],
    'modules': len(nav['modules']),
    'learningUnits': len(ids),
    'independentPairBits': 4,
    'duplicatePairBits': 2,
    'dependentPairBits': surprisal(3/8),
    'conditionalAdditionalBits': surprisal(3/4),
    'ternaryBlockLengths': lengths,
    'articleCodeOutput': output.getvalue().splitlines(),
}
path = Path(__file__).with_name('verification-001.json')
path.write_text(json.dumps(result, ensure_ascii=False, indent=2)+'\n')
print(json.dumps(result, ensure_ascii=False, indent=2))
