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
math_component_pattern = math_pattern + r'\s*/>'
math_count = len(re.findall(math_pattern, ko))
assert re.findall(math_pattern, ko) == re.findall(math_pattern, en)
assert math_count == 110
assert r'\Pr(\mathrm{heads})' in ko and r'\Pr(\mathrm{heads})' in en
assert r'h(n+1)&\ge h(n)' in ko and r'h(n+1)&\ge h(n)' in en
assert len(re.findall(r'^## ', ko, re.M)) == len(re.findall(r'^## ', en, re.M))
assert len(re.findall(r'^### ', ko, re.M)) == len(re.findall(r'^### ', en, re.M))
assert len(re.findall(r'^\|', ko, re.M)) == len(re.findall(r'^\|', en, re.M))
assert Counter(re.findall(r'https://[^\s)"<>]+', ko)) == Counter(re.findall(r'https://[^\s)"<>]+', en))
assert not re.search(r'[가-힣]', en)

# A valid page-wide Math count does not show that table notation was typeset.
# Inspect all five table scopes independently, including their numeric inputs.
table_pattern = r'<InformationTable\b([^>]*)>\s*(.*?)\s*</InformationTable>'
tables = {lang: re.findall(table_pattern, text, re.S)
          for lang, text in [('ko', ko), ('en', en)]}
expected_variants = ['numeric', 'explanation', 'explanation', 'numeric', 'numeric']
table_math_counts = []
for index, ((ko_attrs, ko_table), (en_attrs, en_table)) in enumerate(zip(tables['ko'], tables['en'])):
    assert f'variant="{expected_variants[index]}"' in ko_attrs
    assert f'variant="{expected_variants[index]}"' in en_attrs
    ko_math = re.findall(math_pattern, ko_table)
    en_math = re.findall(math_pattern, en_table)
    assert ko_math and ko_math == en_math, f'Table {index+1}: missing or divergent math'
    table_math_counts.append(len(ko_math))
    for table_text in [ko_table, en_table]:
        prose_only = re.sub(math_component_pattern, '', table_text)
        assert not re.search(r'(?:p|i)_X|L_n|R_n|log₂|\\(?:frac|log|Pr)\b', prose_only)
        assert not re.search(r'<Math\s+display\b', table_text)
assert len(tables['ko']) == len(tables['en']) == 5
assert table_math_counts == [2, 9, 8, 4, 13]


def table_rows(table_text):
    """Read cells without changing their mathematical or numeric payload."""
    rendered_source = re.sub(math_component_pattern, lambda match: match[1], table_text)
    rows = [line.strip().strip('|').split('|') for line in rendered_source.splitlines()
            if line.strip().startswith('|')]
    return [[cell.strip() for cell in row] for row in rows[2:]]


def first_number(cell):
    match = re.search(r'\d[\d,]*(?:\.\d+)?', cell)
    assert match is not None, f'Missing numeric cell: {cell}'
    return float(match[0].replace(',', ''))


def probability_cell(cell):
    fraction = re.fullmatch(r'\\frac\{(\d+)\}\{(\d+)\}', cell)
    return Fraction(int(fraction[1]), int(fraction[2])) if fraction else Fraction(cell)


for language_tables in tables.values():
    state_rows, probability_rows, notation_rows, block_rows, joint_rows = [
        table_rows(table_text) for _, table_text in language_tables]
    for state_count, logarithm, fixed_length in state_rows:
        count = int(state_count)
        assert math.isclose(first_number(logarithm), math.log2(count), rel_tol=0, abs_tol=5e-7)
        assert first_number(fixed_length) == (count - 1).bit_length()
    probabilities = [probability_cell(row[0]) for row in probability_rows]
    assert probabilities == [Fraction(1), Fraction(3, 4), Fraction(1, 2),
                             Fraction(1, 4), Fraction(1, 8), Fraction(1, 100)]
    for probability, row in zip(probabilities, probability_rows):
        assert math.isclose(first_number(row[1]), -math.log2(probability), rel_tol=0, abs_tol=5e-7)
    assert [row[0] for row in notation_rows] == ['X', 'x', 'p_X(x)', 'i_X(x)', 'i_X(X)']
    assert notation_rows[2][2] == r'\Pr(X=1)=\frac14'
    assert notation_rows[3][2].startswith('i_X(1)=2')
    for count, sequences, length, rate in block_rows:
        count, sequences, length, rate = [first_number(value) for value in (count, sequences, length, rate)]
        exact_length = (3**int(count) - 1).bit_length()
        assert sequences == 3**int(count) and length == exact_length
        assert rate == exact_length/count
    matrix = [[probability_cell(cell) for cell in row[1:]] for row in joint_rows]
    assert matrix == [[Fraction(3, 8), Fraction(1, 8), Fraction(1, 2)],
                      [Fraction(1, 8), Fraction(3, 8), Fraction(1, 2)],
                      [Fraction(1, 2), Fraction(1, 2), Fraction(1)]]

# Keep the five official review slides, but transcribe useful handwritten
# formulas as accessible KaTeX text rather than displaying seven manuscript scans.
component = ROOT / 'spaceship-ui/src/components/post/OriginalLecturePdfPage.astro'
component_text = component.read_text()
assert 'EEL_6532_Lec_2_slides.pdf' in component_text
assert 'dl.dropboxusercontent.com' in component_text
assert 'getDocument({url:src})' in component_text
assert 'original.render({canvasContext:ctx,viewport}).promise' in component_text
for page in range(1, 6):
    marker = f'<OriginalLecturePdfPage kind="slides" page={{{page}}} />'
    assert ko.count(marker) == en.count(marker) == 1, f'Missing or duplicate review slide {page}'
assert 'kind="notes"' not in ko and 'kind="notes"' not in en
assert 'guide-page-' not in ko and 'guide-page-' not in en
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
    'scope': 'finite numerical examples, table math and numeric cells, KO/EN structural parity, source-page mapping and curriculum IDs',
    'sourceSha256': hashlib.sha256(KO.read_bytes()).hexdigest(),
    'englishSha256': hashlib.sha256(EN.read_bytes()).hexdigest(),
    'mathComponentsPerLanguage': math_count,
    'tablesPerLanguage': len(tables['ko']),
    'tableMathComponents': table_math_counts,
    'tableNumericChecks': 'state counts, self-information values, ternary blocks and joint probabilities',
    'displayEquationsPerLanguage': len(re.findall(r'<Math\s+display\b', ko)),
    'ufOriginalReviewSlidesEmbedded': [1, 2, 3, 4, 5],
    'ufHandwrittenNoteImagesEmbedded': [],
    'ufNoteFormulaTranscriptions': ['fair/biased coin', 'entropy axioms and grouping'],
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
