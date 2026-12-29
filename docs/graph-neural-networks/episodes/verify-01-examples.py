"""Recalculate the author's GNN 01 examples using only Python's standard library.

Run from any directory with Python 3. Edges are undirected, unweighted,
without self-loops. The numerical inputs and expected outputs are stated
in the article; this does not train or benchmark a GCN.
"""

from itertools import permutations
import json
from math import dist


def neighbor_sum(features, edges):
    totals = [0] * len(features)
    degrees = [0] * len(features)
    for left, right in edges:
        assert left != right
        totals[left] += features[right]
        totals[right] += features[left]
        degrees[left] += 1
        degrees[right] += 1
    return totals, degrees


path_edges = [(0, 1), (1, 2)]
triangle_edges = path_edges + [(0, 2)]
ones = [1, 1, 1]
path_sum, path_degree = neighbor_sum(ones, path_edges)
triangle_sum, triangle_degree = neighbor_sum(ones, triangle_edges)
assert path_sum == [1, 2, 1]
assert triangle_sum == [2, 2, 2]
assert path_sum == path_degree and triangle_sum == triangle_degree
assert sum(path_sum) == 2 * len(path_edges) == 4
assert sum(triangle_sum) == 2 * len(triangle_edges) == 6

path_mean = [total / degree for total, degree in zip(path_sum, path_degree)]
triangle_mean = [total / degree for total, degree in zip(triangle_sum, triangle_degree)]
assert path_mean == triangle_mean == [1.0, 1.0, 1.0]

cycle_edges = [(0, 1), (1, 2), (2, 3), (3, 4), (4, 5), (5, 0)]
two_triangles = [(0, 1), (1, 2), (2, 0), (3, 4), (4, 5), (5, 3)]
cycle_sum, _ = neighbor_sum([1] * 6, cycle_edges)
disconnected_sum, _ = neighbor_sum([1] * 6, two_triangles)
assert cycle_sum == disconnected_sum == [2] * 6
assert sum(cycle_sum) == sum(disconnected_sum) == 12

# More layers do not help: every node keeps one common value.
a, b = [1] * 6, [1] * 6
layer_values = []
for _ in range(4):
    a, _ = neighbor_sum(a, cycle_edges)
    b, _ = neighbor_sum(b, two_triangles)
    assert a == b and len(set(a)) == 1
    layer_values.append(a[0])
assert layer_values == [2, 4, 8, 16]

# Features 2, 3, 5: here the means on the path and the triangle differ.
means = []
for edges in (path_edges, triangle_edges):
    totals, degrees = neighbor_sum([2, 3, 5], edges)
    means.append([t / d for t, d in zip(totals, degrees)])
assert means == [[3, 3.5, 3], [4, 3.5, 2.5]]

# Nodes P1, P2, P3 of the paper graph give the triangle; without P1-P3, the path.
citations = [(1, 2), (1, 3), (2, 3), (4, 2)]
kept = {(u - 1, v - 1) for u, v in citations if max(u, v) <= 3}
assert kept == set(triangle_edges) and kept - {(0, 2)} == set(path_edges)
linked = [sum(p in edge for edge in citations) for p in (1, 2, 3, 4)]
assert linked == [2, 3, 2, 1]

# Combining by adding the node's own value changes the path to (2, 3, 2).
assert [x + m for x, m in zip(ones, path_sum)] == [2, 3, 2]

# Equal degrees alone are not enough for equal totals: rings of five and six.
ring5 = [(i, (i + 1) % 5) for i in range(5)]
assert sum(neighbor_sum([1] * 5, ring5)[0]) == 10 != sum(cycle_sum)


def rounds(features, edges, count, own=0):
    history = []
    for _ in range(count):
        totals, _ = neighbor_sum(features, edges)
        features = [own * x + m for x, m in zip(features, totals)]
        history.append(features)
    return history


# Exercise 2: a ring of eight and two squares, node 1 changed to 5.
# Values are in the order of nodes 1 to 8.
ring8 = [(i, (i + 1) % 8) for i in range(8)]
squares = [(0, 1), (1, 2), (2, 3), (3, 0), (4, 5), (5, 6), (6, 7), (7, 4)]
assert neighbor_sum([1] * 8, ring8)[0] == neighbor_sum([1] * 8, squares)[0] == [2] * 8
ring8_rounds = rounds([5] + [1] * 7, ring8, 2)
squares_rounds = rounds([5] + [1] * 7, squares, 2)
assert ring8_rounds == [[2, 6, 2, 2, 2, 2, 2, 6], [12, 4, 8, 4, 4, 4, 8, 4]]
assert squares_rounds == [[2, 6, 2, 6, 2, 2, 2, 2], [12, 4, 12, 4, 4, 4, 4, 4]]
assert sorted(ring8_rounds[0]) == sorted(squares_rounds[0])
assert sum(ring8_rounds[1]) == sum(squares_rounds[1]) == 48

# The same change on the ring of six and two triangles: neighbor sums alone
# keep giving the same list of values; adding the own value separates them.
marked = [5] + [1] * 5
for a, b in zip(rounds(marked, cycle_edges, 8), rounds(marked, two_triangles, 8)):
    assert sorted(a) == sorted(b)
marked_second = sorted(rounds(marked, cycle_edges, 2)[1], reverse=True)
assert marked_second == [12, 8, 8, 4, 4, 4]
with_own = [sorted(rounds(marked, edges, 2, own=1)[1], reverse=True)
            for edges in (cycle_edges, two_triangles)]
assert with_own == [[21, 17, 17, 13, 13, 9], [21, 21, 21, 9, 9, 9]]

# Exercise 3: features 2, 3, 5 on the path, then the storage order 3, 1, 2.
exercise3 = neighbor_sum([2, 3, 5], path_edges)[0]
assert exercise3 == [3, 7, 3] and sum(exercise3) == 13
assert [exercise3[old] for old in (2, 0, 1)] == [3, 3, 7]

# Exercise 1: records known on the morning of June 11, and the downloads graph.
records = {"#1": ("R1", "P1", (5, 2)), "#2": ("R1", "P1", (6, 10)),
           "#3": ("R2", "P1", (6, 11)), "#4": ("R2", "P2", (6, 11))}
assert [k for k, v in records.items() if v[2] < (6, 1)] == ["#1"]
known = [k for k, v in records.items() if v[2] < (6, 11)]
assert known == ["#1", "#2"]
assert not any(end in records[k] for k in known for end in ("R2", "P2"))
row_edges = [(k, end) for k, v in records.items() for end in v[:2]]
assert len(row_edges) == 2 * len(records)

# A non-constant feature vector also checks that features follow their nodes
# during reindexing; testing only all-ones features would miss that mistake.
permutation_checks = 0
for features in (ones, [2, 3, 5]):
    for edges in (path_edges, triangle_edges):
        expected, _ = neighbor_sum(features, edges)
        for order in permutations(range(3)):
            new_index = {old: new for new, old in enumerate(order)}
            moved_edges = [(new_index[u], new_index[v]) for u, v in edges]
            moved_features = [features[old] for old in order]
            actual, _ = neighbor_sum(moved_features, moved_edges)
            assert actual == [expected[old] for old in order]
            assert sum(actual) == sum(expected)
            permutation_checks += 1

assert [path_sum[old] for old in [2, 0, 1]] == [1, 1, 2]

# The two-person picture: positions of shoulder, elbow, wrist, and the limit r.
joints = {
    "Sh1": (0, 3.5), "El1": (1.6, 1.8), "Wr1": (2.7, 1),
    "Sh2": (5.4, 3.5), "El2": (3.9, 1.9), "Wr2": (4.9, 0.8),
}
r = 1.9
names = list(joints)
pairs = [(a, b) for k, a in enumerate(names) for b in names[k + 1:]]
near = {frozenset(p) for p in pairs if dist(joints[p[0]], joints[p[1]]) < r}
assert near == {frozenset(p) for p in
                [("El1", "Wr1"), ("Wr1", "El2"), ("El2", "Wr2")]}

print(json.dumps({
    "status": "PASS",
    "path_sum": path_sum,
    "triangle_sum": triangle_sum,
    "graph_readouts": [sum(path_sum), sum(triangle_sum)],
    "path_mean": path_mean,
    "triangle_mean": triangle_mean,
    "cycle6_and_two_triangles_sum": cycle_sum,
    "counterexample_graph_readout": sum(cycle_sum),
    "six_node_values_by_layer": layer_values,
    "means_for_2_3_5": means,
    "exercise1_known_records": known,
    "exercise2_ring8_rounds": ring8_rounds,
    "exercise2_squares_rounds": squares_rounds,
    "one_node_changed_second_round_six_ring_and_triangles": marked_second,
    "same_with_own_value_ring_then_triangles": with_own,
    "exercise3_path_sum": exercise3,
    "reordered_path_3_1_2": [path_sum[old] for old in [2, 0, 1]],
    "permutation_checks": permutation_checks,
    "closer_than_r": sorted("-".join(sorted(p)) for p in near),
    "scope": "author-created arithmetic examples; no learned model or benchmark"
}, indent=2))
