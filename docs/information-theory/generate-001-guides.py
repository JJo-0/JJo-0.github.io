#!/usr/bin/env python3
"""Generate five original, vector teaching diagrams for Information Theory 001.

These diagrams illustrate the article's own examples. They are not reproductions
or traced versions of UF lecture slides. Only the Python standard library is used.
Run from any working directory; outputs are deterministic and contain no scripts,
external fonts, embedded images, or network references.
"""

from fractions import Fraction
from html import escape
from math import isclose, log2
from pathlib import Path
from xml.etree import ElementTree


ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "spaceship-ui/site/assets/assets/posts/information-theory-001-why-information-is-logarithmic"
INK = "#172b4d"
MUTED = "#415777"
TEAL = "#006d77"
PALE = "#eaf7f7"
AMBER = "#9a4a0a"
AMBER_PALE = "#fff5e8"
BORDER = "#bdccda"
WHITE = "#ffffff"


def text(x, y, value, size=28, color=INK, anchor="start", weight=400):
    # Unicode has no capital-X subscript. Emit a real SVG subscript so the
    # notation remains p_X / i_X (the random variable), not p_x / i_x.
    content = escape(str(value)).replace(
        "ₓ", '<tspan baseline-shift="sub" font-size="70%">X</tspan>')
    return (f'<text x="{x}" y="{y}" font-size="{size}" fill="{color}" '
            f'text-anchor="{anchor}" font-weight="{weight}">{content}</text>')


def rect(x, y, width, height, fill=PALE, stroke=BORDER, radius=14):
    return (f'<rect x="{x}" y="{y}" width="{width}" height="{height}" '
            f'rx="{radius}" fill="{fill}" stroke="{stroke}" stroke-width="2"/>')


def line(x1, y1, x2, y2, color=MUTED, width=3, arrow=False):
    marker = ' marker-end="url(#arrow)"' if arrow else ""
    return (f'<path d="M{x1} {y1}L{x2} {y2}" fill="none" stroke="{color}" '
            f'stroke-width="{width}"{marker}/>')


def node(x, y, width, label, height=68, fill=PALE, size=30):
    return rect(x-width/2, y-height/2, width, height, fill) + text(x, y+10, label, size, anchor="middle", weight=600)


def save(page, title, description, height, parts):
    document = (f'<svg xmlns="http://www.w3.org/2000/svg" width="800" height="{height}" '
                f'viewBox="0 0 800 {height}" role="img" aria-labelledby="title desc">'
                f'<title id="title">{escape(title)}</title>'
                f'<desc id="desc">{escape(description)} Author-created explanatory diagram; '
                'not a reproduction of a lecture slide.</desc>'
                '<defs><marker id="arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" '
                'orient="auto"><path d="M0 0L8 4.5L0 9Z" fill="#415777"/></marker></defs>'
                f'<rect width="800" height="{height}" fill="#ffffff"/>'
                '<g font-family="Arial,Helvetica,sans-serif">' + "".join(parts) + '</g></svg>\n')
    # Parse each generated document, catching malformed XML before writing it.
    ElementTree.fromstring(document)
    OUT.mkdir(parents=True, exist_ok=True)
    output = OUT / f"guide-page-{page}.svg"
    output.write_text(document, encoding="utf-8")
    print(f"{output.name}: 800 × {height}; {output.stat().st_size:,} bytes")


def guide_one():
    parts = [text(48, 60, "One observation, four steps", 34, weight=700),
             text(48, 106, "Define the experiment before counting bits.", 26, MUTED)]
    cards = [
        ("Trial", "Pick one time window"),
        ("Observation", "X = 1: detection reported"),
        ("Probability model", "Pr(X = 1) = 1/4"),
        ("Self-information", "iₓ(1) = −log₂(1/4) = 2 bits"),
    ]
    for index, (heading, body) in enumerate(cards):
        y = 142 + index * 140
        parts += [rect(48, y, 704, 108),
                  text(80, y+40, f"{index+1}  {heading}", 26, TEAL, weight=700),
                  text(80, y+82, body, 30)]
        if index < len(cards)-1:
            parts.append(line(400, y+112, 400, y+132, arrow=True))
    parts += [text(400, 742, "The probability belongs to a specified model.", 28, anchor="middle"),
              text(400, 785, "Change that model, and the information may change.", 26, MUTED, "middle")]
    save(1, "From a defined experiment to self-information",
         "Select a time window, observe a detection report X equals one, specify its probability as one quarter, "
         "and compute two bits of self-information. The numerical probability is an assumed model, not measured data.",
         824, parts)


def guide_two():
    parts = [text(48, 60, "Eight states, three binary answers", 34, weight=700),
             text(48, 106, "Each question halves the remaining set.", 26, MUTED)]
    levels = [[(400, 178, "0–7")],
              [(210, 320, "0–3"), (590, 320, "4–7")],
              [(115, 462, "0–1"), (305, 462, "2–3"), (495, 462, "4–5"), (685, 462, "6–7")],
              [(67.5+95*i, 606, str(i)) for i in range(8)]]
    for level in range(3):
        for index, (x, y, _) in enumerate(levels[level]):
            for bit in (0, 1):
                child_x, child_y, _ = levels[level+1][2*index+bit]
                parts.append(line(x, y+34, child_x, child_y-34, TEAL if bit else MUTED))
                parts.append(text((x+child_x)/2 + (-14 if not bit else 14),
                                  (y+child_y)/2+5, bit, 26,
                                  TEAL if bit else MUTED, "middle", 700))
    for level, positions in enumerate(levels):
        for x, y, label in positions:
            parts.append(node(x, y, [150, 150, 112, 66][level], label,
                              fill=WHITE if level == 3 else PALE,
                              size=32 if level == 3 else 30))
    for state, (x, _, _) in enumerate(levels[-1]):
        parts.append(text(x, 679, f"{state:03b}", 25, TEAL, "middle", 700))
    parts += [text(400, 738, "Each leaf has a unique 3-bit path.", 28, anchor="middle"),
              text(400, 780, "2³ = 8 possible answer sequences", 28, TEAL, "middle", 600)]
    save(2, "A depth-three binary question tree for eight states",
         "The root contains states zero through seven. Its children contain zero through three and four through seven. "
         "Two further equal splits identify a single state. Edges are labeled zero and one; leaf paths are 000 through 111.",
         820, parts)


def guide_three():
    rare_bits = -log2(Fraction(1, 100))
    common_bits = -log2(Fraction(99, 100))
    assert isclose(rare_bits, 6.643856189774724, abs_tol=1e-12)
    parts = [text(48, 60, "A rare result can be very surprising", 34, weight=700),
             text(48, 106, "The distribution can still be easy to predict.", 26, MUTED),
             rect(48, 144, 704, 226),
             text(78, 186, "Balanced distribution", 30, TEAL, weight=700),
             rect(80, 214, 320, 60, TEAL, TEAL, 0),
             rect(400, 214, 320, 60, "#365578", "#365578", 0),
             text(240, 255, "1/2", 30, WHITE, "middle", 700),
             text(560, 255, "1/2", 30, WHITE, "middle", 700),
             text(80, 318, "Either result: s = 1 bit", 28),
             rect(48, 402, 704, 278, AMBER_PALE),
             text(78, 444, "Skewed distribution", 30, AMBER, weight=700),
             rect(80, 476, 633.6, 60, TEAL, TEAL, 0),
             rect(713.6, 476, 6.4, 60, AMBER, AMBER, 0),
             text(380, 517, "99/100", 30, WHITE, "middle", 700),
             line(716.8, 541, 716.8, 563, AMBER, 2),
             line(716.8, 563, 591, 563, AMBER, 2),
             text(580, 572, "1/100", 28, AMBER, "end", 700),
             text(80, 612, f"Common result: s ≈ {common_bits:.6f} bits", 28),
             text(80, 652, f"Rare result: s ≈ {rare_bits:.6f} bits", 28, AMBER, weight=700),
             text(400, 735, "An outcome's surprise and a distribution's", 28, anchor="middle"),
             text(400, 776, "uncertainty are different questions.", 28, anchor="middle")]
    save(3, "Balanced and highly skewed binary probability models",
         "Two equally likely outcomes each carry one bit of self-information. In a 99 to 1 model, the common outcome "
         "carries approximately 0.014500 bits and the rare outcome 6.643856 bits. Bar lengths are proportional to probability. "
         "This compares individual outcomes and predictability without yet defining average entropy.",
         816, parts)


def guide_four():
    parts = [text(48, 60, "Random variable → observed value", 34, weight=700),
             text(48, 106, "Keep the variable, model and measured value distinct.", 26, MUTED)]
    cards = [
        ("Define a random variable", "X ∈ {0, 1}"),
        ("Specify its probability mass function", "pₓ(0) = 3/4;   pₓ(1) = 1/4"),
        ("Read one realization", "x = 1"),
        ("Evaluate the observed information", "iₓ(1) = −log₂ pₓ(1) = 2 bits"),
    ]
    for index, (heading, body) in enumerate(cards):
        y = 142 + index * 140
        parts += [rect(48, y, 704, 108),
                  text(78, y+40, f"{index+1}  {heading}", 26, TEAL, weight=700),
                  text(78, y+83, body, 30)]
        if index < len(cards)-1:
            parts.append(line(400, y+112, 400, y+132, arrow=True))
    parts += [text(400, 742, "Before observing X, iₓ(X) is also random.", 28, anchor="middle"),
              text(400, 785, "It takes either 2 or approximately 0.415037 bits.", 26, MUTED, "middle")]
    save(4, "The distinction between X, x, the PMF and self-information",
         "Define the binary random variable X and a PMF assigning probability three quarters to zero and one quarter to one. "
         "When the realized value is x equals one, evaluate the PMF there and take its negative base-two logarithm to obtain two bits. "
         "Before observation, i of X is itself a random variable.",
         824, parts)


def guide_five():
    probabilities = (Fraction(1, 2), Fraction(1, 4), Fraction(1, 4))
    group_probability = probabilities[0] + probabilities[1]
    assert sum(probabilities) == 1 and group_probability == Fraction(3, 4)
    assert probabilities[0] / group_probability == Fraction(2, 3)
    assert probabilities[1] / group_probability == Fraction(1, 3)
    parts = [text(48, 60, "Group first, then split inside", 34, weight=700),
             text(48, 106, "The second step happens only within the group.", 26, MUTED),
             line(400, 201, 245, 283), line(400, 201, 635, 283),
             text(292, 239, "3/4", 28, TEAL, "middle", 700),
             text(548, 239, "1/4", 28, MUTED, "middle", 700),
             line(245, 367, 132, 487), line(245, 367, 388, 487),
             text(157, 435, "2/3", 28, TEAL, "middle", 700),
             text(342, 435, "1/3", 28, TEAL, "middle", 700),
             node(400, 167, 160, "Total: 1"),
             rect(112, 283, 266, 84),
             text(245, 319, "Group {1, 2}", 28, TEAL, "middle", 700),
             text(245, 352, "Pr(G) = 3/4", 26, INK, "middle"),
             rect(524, 283, 222, 84, AMBER_PALE),
             text(635, 319, "Outcome 3", 28, AMBER, "middle", 700),
             text(635, 352, "p₃ = 1/4", 26, INK, "middle"),
             rect(34, 487, 196, 96),
             text(132, 525, "Outcome 1", 28, TEAL, "middle", 700),
             text(132, 563, "p₁ = 1/2", 28, INK, "middle"),
             rect(290, 487, 196, 96),
             text(388, 525, "Outcome 2", 28, TEAL, "middle", 700),
             text(388, 563, "p₂ = 1/4", 28, INK, "middle"),
             text(660, 463, "Within G:", 26, MUTED, "middle"),
             text(660, 504, "(2/3, 1/3)", 28, TEAL, "middle", 700),
             rect(48, 626, 704, 144, "#f6f8fb"),
             text(400, 668, "H(1/2, 1/4, 1/4)", 30, INK, "middle", 600),
             text(400, 714, "= H(3/4, 1/4) + (3/4) H(2/3, 1/3)", 28, INK, "middle"),
             text(400, 749, "whole = group + probability × within-group", 26, TEAL, "middle"),
             text(400, 819, "The within-group uncertainty is weighted by 3/4.", 27, anchor="middle")]
    save(5, "Grouping probabilities and the weighted second-stage uncertainty",
         "Three outcomes have probabilities one half, one quarter and one quarter. First separate the first two outcomes, "
         "a group with probability three quarters, from the third outcome. Inside the group, the conditional probabilities "
         "are two thirds and one third. The grouping identity weights the inner uncertainty by three quarters. "
         "No formula for average entropy or uniqueness proof is asserted by this diagram.",
         856, parts)


if __name__ == "__main__":
    guide_one()
    guide_two()
    guide_three()
    guide_four()
    guide_five()
