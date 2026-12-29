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

# Exercise: four nodes in a row, then with the edge 1-4 added.
row = [(0, 1), (1, 2), (2, 3)]
before, before_degree = neighbor_sum([1] * 4, row)
after, _ = neighbor_sum([1] * 4, row + [(0, 3)])
assert before == before_degree == [1, 2, 2, 1] and after == [2, 2, 2, 2]
assert [before[k] for k in (1, 0, 2, 3)] == [2, 1, 2, 1]
# Exercise 1: a ring of eight and two squares, with one node changed to 5.
ring8 = [(i, (i + 1) % 8) for i in range(8)]
squares = [(0, 1), (1, 2), (2, 3), (3, 0), (4, 5), (5, 6), (6, 7), (7, 4)]
assert neighbor_sum([1] * 8, ring8)[0] == neighbor_sum([1] * 8, squares)[0] == [2] * 8
twice = {}
for name, edges in (("ring8", ring8), ("squares", squares)):
    once = neighbor_sum([5] + [1] * 7, edges)[0]
    assert sorted(once) == [2] * 6 + [6] * 2
    twice[name] = sorted(neighbor_sum(once, edges)[0])
assert twice["ring8"] == [4] * 5 + [8, 8, 12]
assert twice["squares"] == [4] * 6 + [12, 12]
assert sum(twice["ring8"]) == sum(twice["squares"]) == 48

assert neighbor_sum([2, 3, 5], path_edges)[0] == [3, 7, 3]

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
    "reordered_path_3_1_2": [path_sum[old] for old in [2, 0, 1]],
    "permutation_checks": permutation_checks,
    "closer_than_r": sorted("-".join(sorted(p)) for p in near),
    "scope": "author-created arithmetic examples; no learned model or benchmark"
}, indent=2))
