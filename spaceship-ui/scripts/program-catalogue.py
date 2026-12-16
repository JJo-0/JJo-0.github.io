#!/usr/bin/env python3
"""Export a public Programs graph through a pinned Onto_base builder.

Generation imports only the verified builder file and passes the blog's dedicated
ontology directory to build(root=...). Offline --check never reads Onto_base.
"""

import argparse
import hashlib
import importlib.util
import ipaddress
import json
import os
import re
import sys
import tempfile
from datetime import date, datetime, timezone
from pathlib import Path
from urllib.parse import urlsplit


REPO_ROOT = Path(__file__).resolve().parents[2]
SOURCE_ROOT = Path("docs/programs/ontology")
MANIFEST = Path("docs/programs/publication.json")
OUTPUT = Path("spaceship-ui/src/data/programs.generated.json")
BUILDER_REPOSITORY = "JJo-0/Onto_base"
BUILDER_COMMIT = "f13398cb2ad0786167105e47c8131a1e62e11138"
BUILDER_BLOB = "730712559f9495a9b31ccc97edcc6c71a501bc0c"
ID_PATTERN = re.compile(r"blog\.[a-z0-9][a-z0-9.-]*\Z")
KEY_PATTERN = re.compile(r"[a-z][a-z0-9_]*\Z")
LOCAL_PATH_PATTERN = re.compile(
    r"(?:file|sandbox):|(?:^|[\s('=\"])(?:/(?:home|root|tmp|workspace|opt|mnt)/|"
    r"[a-zA-Z]:[\\/]|\.\./|\.git/|harness/(?:experiences|lessons)/)"
)

PROGRAM_TYPES = frozenset({"System", "Framework", "Model"})
SOURCE_TYPES = frozenset({"Publication", "EvidenceSource"})
TYPES = PROGRAM_TYPES | SOURCE_TYPES | {
    "Organization", "ResearchQuestion", "Concept", "EvaluationObservation", "ImpactTopic",
}
FACETS = frozenset({
    "domain", "task", "method", "architecture", "role", "data_condition",
    "research_area", "capability", "impact_area", "benefit", "risk", "stakeholder",
})
METADATA_FIELDS = frozenset("""
id type label_ko label_en summary_ko summary_en year year_note_ko year_note_en
limitations_ko limitations_en verification_question_ko verification_question_en
curation_status publication_status reviewed_by reviewed_at selection_reason_ko
selection_reason_en published_at verification_status source_url reading_scope_ko
reading_scope_en facet criterion_ko criterion_en source_checked_at status scope_ko
scope_en metric_name metric_value metric_unit system_version evaluation_version
evaluated_at observation_status
benefit_ko benefit_en risk_ko risk_en conditions_ko conditions_en
benefit_scope_ko benefit_scope_en risk_scope_ko risk_scope_en
benefit_evidence_status risk_evidence_status
""".split())

IMPACT_FIELDS = frozenset("""
benefit_ko benefit_en risk_ko risk_en conditions_ko conditions_en
benefit_scope_ko benefit_scope_en risk_scope_ko risk_scope_en
benefit_evidence_status risk_evidence_status
""".split())
BENEFIT_EVIDENCE = frozenset({"potential", "reported", "experimental", "mixed", "not_claimed"})
RISK_EVIDENCE = frozenset({"documented", "experimental", "modelled", "prospective", "mixed", "policy_concern"})

CLASSIFIABLE = PROGRAM_TYPES | {"ResearchQuestion", "Publication", "ImpactTopic"}
DESCRIBABLE = PROGRAM_TYPES | {
    "Organization", "ResearchQuestion", "Concept", "EvaluationObservation", "ImpactTopic",
}
# Each relation declares a source class set, target class set and optional facet.
RELATIONS = {
    "applied_in": (CLASSIFIABLE, {"Concept"}, "domain"),
    "performs": (PROGRAM_TYPES, {"Concept"}, "task"),
    "uses_method": (PROGRAM_TYPES, {"Concept"}, "method"),
    "has_architecture": (PROGRAM_TYPES, {"Concept"}, "architecture"),
    "has_role": (PROGRAM_TYPES, {"Concept"}, "role"),
    "has_data_condition": (PROGRAM_TYPES, {"Concept"}, "data_condition"),
    "described_by": (DESCRIBABLE, SOURCE_TYPES, None),
    "addresses": (PROGRAM_TYPES | {"Publication"}, {"ResearchQuestion"}, None),
    "in_research_area": (CLASSIFIABLE, {"Concept"}, "research_area"),
    "broader": ({"Concept"}, {"Concept"}, None),
    "developed_by": (PROGRAM_TYPES, {"Organization"}, None),
    "funded_by": (PROGRAM_TYPES, {"Organization"}, None),
    "has_component": (PROGRAM_TYPES, PROGRAM_TYPES, None),
    "assesses": ({"EvaluationObservation"}, PROGRAM_TYPES, None),
    "assesses_capability": ({"EvaluationObservation"}, {"Concept"}, "capability"),
    "evidence_from": ({"ResearchQuestion", "EvaluationObservation", "ImpactTopic"}, SOURCE_TYPES, None),
    "related_impact": (PROGRAM_TYPES | {"ResearchQuestion"}, {"ImpactTopic"}, None),
    "in_impact_area": ({"ImpactTopic"}, {"Concept"}, "impact_area"),
    "has_potential_benefit": ({"ImpactTopic"}, {"Concept"}, "benefit"),
    "has_risk": ({"ImpactTopic"}, {"Concept"}, "risk"),
    "affects": ({"ImpactTopic"}, {"Concept"}, "stakeholder"),
    "benefit_supported_by": ({"ImpactTopic"}, SOURCE_TYPES, None),
    "risk_supported_by": ({"ImpactTopic"}, SOURCE_TYPES, None),
}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def strict_object(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result, f"duplicate JSON key: {key}")
        result[key] = value
    return result


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"), object_pairs_hook=strict_object)


def valid_date(value, field):
    """Accept a calendar date or an ISO timestamp with an explicit timezone."""
    require(isinstance(value, str), f"{field}: expected a date string")
    try:
        if re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
            return datetime.combine(date.fromisoformat(value), datetime.min.time(), timezone.utc)
        require(bool(re.fullmatch(
            r"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})", value
        )), f"{field}: expected YYYY-MM-DD or an ISO timestamp with timezone")
        return datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError as error:
        raise ValueError(f"{field}: invalid date {value!r}") from error


def public_https_url(value, field):
    try:
        parts = urlsplit(value)
        hostname = parts.hostname
        require(parts.scheme == "https" and bool(hostname), f"{field}: public HTTPS URL required")
        require(not parts.username and not parts.password, f"{field}: URL credentials are forbidden")
        require(not any(character.isspace() for character in value), f"{field}: URL contains whitespace")
        require(hostname not in {"localhost", "localhost.localdomain"} and
                not hostname.endswith((".local", ".localhost", ".internal")),
                f"{field}: private hostname is forbidden")
        try:
            address = ipaddress.ip_address(hostname)
        except ValueError:
            address = None
        require(address is None or address.is_global, f"{field}: private address is forbidden")
        # Access the port property so malformed ports are rejected as well.
        _ = parts.port
    except ValueError as error:
        raise ValueError(f"{field}: invalid public HTTPS URL") from error


def validate_node(node):
    require(isinstance(node, dict), "node must be an object")
    require(set(node) <= METADATA_FIELDS, f"node has unknown/private fields: {sorted(set(node) - METADATA_FIELDS)}")
    for field, value in node.items():
        require(isinstance(value, str) and bool(value.strip()), f"{node.get('id', '?')}.{field}: nonempty string required")
        require(not LOCAL_PATH_PATTERN.search(value), f"{node.get('id', '?')}.{field}: private/local path forbidden")
        require("\x00" not in value, f"{node.get('id', '?')}.{field}: NUL is forbidden")
    for field in ("id", "type", "label_ko", "label_en"):
        require(field in node, f"node requires {field}")
    require(bool(ID_PATTERN.fullmatch(node["id"])), f"invalid public namespace id: {node['id']}")
    require(node["type"] in TYPES, f"{node['id']}: unknown/private type {node['type']}")
    if "year" in node:
        require(node["year"] == "unknown" or bool(re.fullmatch(r"\d{4}", node["year"])),
                f"{node['id']}: year must be four digits or unknown")
    if node["type"] == "Concept":
        require(node.get("facet") in FACETS, f"{node['id']}: Concept requires a known facet")
    else:
        require("facet" not in node, f"{node['id']}: only a Concept can declare facet")
    if node["type"] in SOURCE_TYPES:
        for field in ("source_url", "reading_scope_ko", "reading_scope_en"):
            require(field in node, f"{node['id']}: source requires {field}")
    if node["type"] == "ImpactTopic":
        for field in IMPACT_FIELDS | {
            "summary_ko", "summary_en", "verification_question_ko",
            "verification_question_en", "source_checked_at",
        }:
            require(field in node, f"{node['id']}: ImpactTopic requires {field}")
        require(node.get("status") == "literature_map", f"{node['id']}: ImpactTopic must be a literature_map")
        require(node["benefit_evidence_status"] in BENEFIT_EVIDENCE,
                f"{node['id']}: unknown benefit evidence status")
        require(node["risk_evidence_status"] in RISK_EVIDENCE,
                f"{node['id']}: unknown risk evidence status")
        assessment_fields = {
            "metric_name", "metric_value", "metric_unit", "system_version",
            "evaluation_version", "evaluated_at", "observation_status",
            "curation_status", "publication_status", "reviewed_by", "reviewed_at",
            "selection_reason_ko", "selection_reason_en", "published_at",
        }
        require(not (set(node) & assessment_fields),
                f"{node['id']}: a literature topic is not a scored evaluation or personal selection")
    else:
        require(not (set(node) & IMPACT_FIELDS), f"{node['id']}: impact fields require ImpactTopic")
    if "source_url" in node:
        public_https_url(node["source_url"], f"{node['id']}.source_url")
    for field in ("reviewed_at", "published_at", "source_checked_at", "evaluated_at"):
        if field in node:
            valid_date(node[field], f"{node['id']}.{field}")


def validate_graph(nodes, edges, published_ids):
    require(isinstance(nodes, list) and isinstance(edges, list), "nodes and edges must be arrays")
    index = {}
    for node in nodes:
        validate_node(node)
        require(node["id"] not in index, f"duplicate node id: {node['id']}")
        index[node["id"]] = node
    signatures = set()
    broader = {node_id: set() for node_id, node in index.items() if node["type"] == "Concept"}
    for edge in edges:
        require(isinstance(edge, dict) and set(edge) == {"source", "relation", "target", "provenance"},
                "edge must contain only source/relation/target/provenance")
        require(all(isinstance(value, str) for value in edge.values()), "edge values must be strings")
        require(edge["provenance"] == "declared", "only declared edges may be exported")
        signature = (edge["source"], edge["relation"], edge["target"])
        require(signature not in signatures, f"duplicate edge: {signature}")
        signatures.add(signature)
        require(edge["source"] in index and edge["target"] in index, f"dangling edge: {signature}")
        require(edge["relation"] in RELATIONS, f"unknown relation: {edge['relation']}")
        source, target = index[edge["source"]], index[edge["target"]]
        domain, range_types, facet = RELATIONS[edge["relation"]]
        require(source["type"] in domain and target["type"] in range_types,
                f"wrong-type edge: {signature} ({source['type']} -> {target['type']})")
        if facet:
            require(target.get("facet") == facet, f"wrong target facet for {signature}; expected {facet}")
        if edge["relation"] == "broader":
            require(source["facet"] == target["facet"], f"broader must stay within one facet: {signature}")
            broader[source["id"]].add(target["id"])

    # Separate evidence for benefits and risks; a topic is not a system verdict.
    for node in nodes:
        if node["type"] != "ImpactTopic":
            continue
        relations = {relation for source, relation, _ in signatures if source == node["id"]}
        required = {"in_impact_area", "applied_in", "has_risk", "affects", "risk_supported_by"}
        require(required <= relations, f"{node['id']}: missing impact context/evidence relations {sorted(required - relations)}")
        if node["benefit_evidence_status"] == "not_claimed":
            require("has_potential_benefit" not in relations,
                    f"{node['id']}: not_claimed cannot assert a benefit concept")
        else:
            require({"has_potential_benefit", "benefit_supported_by"} <= relations,
                    f"{node['id']}: claimed potential benefits require their own concepts and sources")

    # A topological traversal checks every broader component, including disconnected cycles.
    incoming = {node_id: 0 for node_id in broader}
    for targets in broader.values():
        for target in targets:
            incoming[target] += 1
    queue = [node_id for node_id, count in incoming.items() if count == 0]
    visited = 0
    while queue:
        node_id = queue.pop()
        visited += 1
        for target in broader[node_id]:
            incoming[target] -= 1
            if incoming[target] == 0:
                queue.append(target)
    require(visited == len(broader), "broader hierarchy contains a cycle")

    require(isinstance(published_ids, list) and all(isinstance(item, str) for item in published_ids),
            "publishedIds must be a string array")
    require(len(published_ids) == len(set(published_ids)), "duplicate publishedIds")
    for node_id in published_ids:
        require(node_id in index, f"published id does not exist: {node_id}")
        node = index[node_id]
        require(node["type"] in PROGRAM_TYPES, f"only System/Framework/Model may be published: {node_id}")
        require(node.get("curation_status") == "selected" and node.get("publication_status") == "published",
                f"unreviewed publication: {node_id} requires selected and published status")
        require(node.get("reviewed_by") == "Jiho", f"unreviewed publication: {node_id} requires Jiho's review")
        for field in ("reviewed_at", "published_at", "selection_reason_ko", "selection_reason_en"):
            require(bool(node.get(field, "").strip()), f"unreviewed publication: {node_id} requires {field}")
        reviewed = valid_date(node["reviewed_at"], f"{node_id}.reviewed_at")
        published = valid_date(node["published_at"], f"{node_id}.published_at")
        require(published >= reviewed, f"{node_id}: publication cannot precede review")
        require(any(source == node_id and relation == "described_by" for source, relation, _ in signatures),
                f"{node_id}: publication requires at least one described_by source")
    declared_public = {node["id"] for node in nodes if node.get("publication_status") == "published"}
    require(declared_public == set(published_ids), "published status and publication manifest do not agree")


def parse_entity(raw, relative):
    """Validate the deliberately small, unquoted Onto_base frontmatter subset."""
    try:
        lines = raw.decode("utf-8").splitlines()
    except UnicodeDecodeError as error:
        raise ValueError(f"{relative}: UTF-8 required") from error
    require(lines and lines[0] == "---", f"{relative}: frontmatter must start on line 1")
    end = next((index for index, line in enumerate(lines[1:], 1) if line == "---"), None)
    require(end is not None, f"{relative}: closing frontmatter delimiter missing")
    metadata, assertions = {}, []
    in_relations = False
    relation_block_seen = False
    relation_names = set()
    for number, line in enumerate(lines[1:end], 2):
        if not line.strip():
            continue
        require("\t" not in line, f"{relative}:{number}: tabs are unsupported")
        if line.startswith(" "):
            require(in_relations and line.startswith("  ") and not line.startswith("   "),
                    f"{relative}:{number}: relation entries require exactly two spaces")
            relation, separator, value = line.strip().partition(":")
            value = value.strip()
            require(separator and relation in RELATIONS, f"{relative}:{number}: unknown relation {relation}")
            require(relation not in relation_names, f"{relative}:{number}: duplicate relation key {relation}")
            relation_names.add(relation)
            require(value.startswith("[") and value.endswith("]"),
                    f"{relative}:{number}: relations require inline [blog.id, ...] lists")
            targets = [target.strip() for target in value[1:-1].split(",")]
            require(all(ID_PATTERN.fullmatch(target) for target in targets),
                    f"{relative}:{number}: invalid or empty relation target")
            assertions.extend((relation, target) for target in targets)
            continue
        key, separator, value = line.partition(":")
        value = value.strip()
        require(separator and KEY_PATTERN.fullmatch(key), f"{relative}:{number}: malformed metadata")
        if key == "relations":
            require(not relation_block_seen and value == "", f"{relative}:{number}: invalid relations block")
            relation_block_seen = True
            in_relations = True
            continue
        in_relations = False
        require(key in METADATA_FIELDS, f"{relative}:{number}: unknown/private field {key}")
        require(key not in metadata, f"{relative}:{number}: duplicate metadata key {key}")
        require(value and value[0] not in "[{'\"|>" and not value.endswith(("'", '"')),
                f"{relative}:{number}: use a nonempty, unquoted single-line scalar")
        metadata[key] = value
    validate_node(metadata)
    edges = [dict(source=metadata["id"], relation=relation, target=target, provenance="declared")
             for relation, target in assertions]
    return metadata, edges


def source_files(repo_root):
    directory = repo_root / SOURCE_ROOT
    require(directory.is_dir() and not directory.is_symlink(), f"missing regular ontology directory: {SOURCE_ROOT}")
    require(directory.resolve().is_relative_to(repo_root.resolve()), "ontology directory escapes the blog checkout")
    files = []
    for parent, folders, names in os.walk(directory, followlinks=False):
        for name in folders + names:
            path = Path(parent) / name
            require(not path.is_symlink(), f"ontology symlink is forbidden: {path.relative_to(repo_root)}")
        for name in names:
            path = Path(parent) / name
            require(path.suffix == ".md", f"ontology accepts only entity Markdown: {path.relative_to(repo_root)}")
            files.append(path)
    require(files, "public ontology must contain at least one entity")
    return sorted(files)


def digest_sources(repo_root, files):
    digest = hashlib.sha256()
    for path in sorted([*files, repo_root / MANIFEST]):
        relative = path.relative_to(repo_root).as_posix().encode("utf-8")
        raw = path.read_bytes()
        # Length prefixes make the byte framing unambiguous.
        digest.update(len(relative).to_bytes(8, "big"))
        digest.update(relative)
        digest.update(len(raw).to_bytes(8, "big"))
        digest.update(raw)
    return digest.hexdigest()


def expected_catalogue(repo_root):
    files = source_files(repo_root)
    manifest_path = repo_root / MANIFEST
    require(manifest_path.is_file() and not manifest_path.is_symlink(), f"missing regular manifest: {MANIFEST}")
    require(manifest_path.resolve().is_relative_to(repo_root.resolve()), "manifest escapes the blog checkout")
    manifest = read_json(manifest_path)
    require(isinstance(manifest, dict) and set(manifest) == {"publishedIds"},
            "publication manifest must contain only publishedIds")
    nodes, edges = [], []
    for path in files:
        node, assertions = parse_entity(path.read_bytes(), path.relative_to(repo_root).as_posix())
        nodes.append(node)
        edges.extend(assertions)
    nodes.sort(key=lambda node: node["id"])
    edges.sort(key=lambda edge: (edge["source"], edge["relation"], edge["target"]))
    validate_graph(nodes, edges, manifest["publishedIds"])
    return {
        "schemaVersion": 1,
        "generatedFrom": {
            "builderRepository": BUILDER_REPOSITORY,
            "builderCommit": BUILDER_COMMIT,
            "builderBlob": BUILDER_BLOB,
            "sourceRoot": SOURCE_ROOT.as_posix(),
            "manifest": MANIFEST.as_posix(),
            "sourceDigest": digest_sources(repo_root, files),
        },
        "publishedIds": manifest["publishedIds"],
        "nodes": nodes,
        "edges": edges,
    }


def validate_payload(payload):
    require(isinstance(payload, dict) and set(payload) == {
        "schemaVersion", "generatedFrom", "publishedIds", "nodes", "edges",
    }, "generated catalogue has unknown or missing top-level fields")
    require(type(payload["schemaVersion"]) is int and payload["schemaVersion"] == 1, "unsupported schemaVersion")
    expected_origin = {
        "builderRepository": BUILDER_REPOSITORY, "builderCommit": BUILDER_COMMIT,
        "builderBlob": BUILDER_BLOB, "sourceRoot": SOURCE_ROOT.as_posix(),
        "manifest": MANIFEST.as_posix(),
    }
    origin = payload["generatedFrom"]
    require(isinstance(origin, dict) and set(origin) == set(expected_origin) | {"sourceDigest"},
            "invalid generatedFrom fields")
    for key, value in expected_origin.items():
        require(origin[key] == value, f"unexpected generatedFrom.{key}")
    require(isinstance(origin["sourceDigest"], str) and re.fullmatch(r"[a-f0-9]{64}", origin["sourceDigest"]),
            "invalid sourceDigest")
    validate_graph(payload["nodes"], payload["edges"], payload["publishedIds"])


def import_pinned_builder(builder_path):
    raw = builder_path.read_bytes()
    blob = hashlib.sha1(b"blob " + str(len(raw)).encode("ascii") + b"\0" + raw).hexdigest()
    require(blob == BUILDER_BLOB, f"Onto_base builder blob mismatch: expected {BUILDER_BLOB}, got {blob}")
    spec = importlib.util.spec_from_file_location("program_catalogue_onto_base", builder_path)
    require(spec is not None and spec.loader is not None, "cannot import pinned Onto_base builder")
    module = importlib.util.module_from_spec(spec)
    # Execute exactly the bytes just verified, avoiding a second path read.
    exec(compile(raw, str(builder_path), "exec"), module.__dict__)
    return module


def generate_catalogue(repo_root, builder_path):
    expected = expected_catalogue(repo_root)
    builder = import_pinned_builder(builder_path)
    # Never pass the private repository root, and never load its graph.json.
    graph = builder.build(root=repo_root / SOURCE_ROOT)
    require(isinstance(graph, dict) and not graph.get("dangling"), "Onto_base returned dangling graph targets")
    nodes = []
    for node_id, raw in graph["nodes"].items():
        require(raw.get("id") == node_id, "Onto_base node identity mismatch")
        nodes.append({key: value for key, value in raw.items() if key not in {"file", "source_file", "source_line"}})
    edges = [{key: value for key, value in edge.items() if key not in {"source_file", "source_line"}}
             for edge in graph["edges"]]
    nodes.sort(key=lambda node: node["id"])
    edges.sort(key=lambda edge: (edge["source"], edge["relation"], edge["target"]))
    validate_graph(nodes, edges, expected["publishedIds"])
    require(nodes == expected["nodes"] and edges == expected["edges"],
            "pinned Onto_base output differs from the validated public source projection")
    expected["nodes"], expected["edges"] = nodes, edges
    return expected


def write_catalogue(repo_root, payload):
    validate_payload(payload)
    destination = repo_root / OUTPUT
    destination.parent.mkdir(parents=True, exist_ok=True)
    descriptor, temporary = tempfile.mkstemp(prefix=".program-catalogue-", dir=destination.parent)
    try:
        with os.fdopen(descriptor, "w", encoding="utf-8") as stream:
            json.dump(payload, stream, ensure_ascii=False, indent=2)
            stream.write("\n")
        os.chmod(temporary, 0o644)
        os.replace(temporary, destination)
    finally:
        Path(temporary).unlink(missing_ok=True)


def check_catalogue(repo_root):
    payload = read_json(repo_root / OUTPUT)
    validate_payload(payload)
    expected = expected_catalogue(repo_root)
    require(payload["generatedFrom"]["sourceDigest"] == expected["generatedFrom"]["sourceDigest"],
            "stale source digest; regenerate the Programs catalogue")
    require(payload == expected, "generated catalogue does not match source nodes, edges or publication manifest")
    return payload


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo-root", type=Path, default=REPO_ROOT,
                        help="blog checkout root (source/output paths remain fixed)")
    modes = parser.add_mutually_exclusive_group(required=True)
    modes.add_argument("--check", action="store_true", help="offline source/schema/publication check")
    modes.add_argument("--onto-base-builder", type=Path, help="exact pinned Onto_base tools/build_graph.py")
    args = parser.parse_args(argv)
    try:
        repo_root = args.repo_root.resolve()
        payload = check_catalogue(repo_root) if args.check else generate_catalogue(repo_root, args.onto_base_builder.resolve())
        if not args.check:
            write_catalogue(repo_root, payload)
        print(f"program-catalogue: PASS ({len(payload['nodes'])} public entities, "
              f"{len(payload['edges'])} declared edges, {len(payload['publishedIds'])} selected publications)")
        return 0
    except (OSError, ValueError, KeyError, TypeError) as error:
        print(f"program-catalogue: {error}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
