#!/usr/bin/env python3
"""Offline regression tests for the public graph and human selection boundary."""

import copy
import importlib.util
import json
import tempfile
import unittest
from pathlib import Path


SPEC = importlib.util.spec_from_file_location(
    "program_catalogue", Path(__file__).with_name("program-catalogue.py")
)
catalogue = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(catalogue)


def entity(metadata, relations=None, body="Source note."):
    lines = ["---", *(f"{key}: {value}" for key, value in metadata.items())]
    if relations:
        lines.append("relations:")
        lines.extend(f"  {name}: [{', '.join(targets)}]" for name, targets in relations.items())
    return "\n".join([*lines, "---", body, ""])


class CatalogueTests(unittest.TestCase):
    def setUp(self):
        self.temporary = tempfile.TemporaryDirectory(prefix="program-catalogue-test-")
        self.root = Path(self.temporary.name)
        self.sources = self.root / catalogue.SOURCE_ROOT
        self.sources.mkdir(parents=True)
        self.manifest = self.root / catalogue.MANIFEST
        self.manifest.write_text('{"publishedIds": []}\n', encoding="utf-8")
        self.system = {
            "id": "blog.system.remote-agent", "type": "System",
            "label_ko": "원격 에이전트", "label_en": "Remote Agent",
            "curation_status": "candidate", "publication_status": "draft",
            "verification_status": "source_checked",
        }
        self.write_system()
        self.write("source.md", {
            "id": "blog.source.remote-agent", "type": "Publication",
            "label_ko": "원문", "label_en": "Original paper", "year": "1999",
            "source_url": "https://example.org/remote-agent",
            "reading_scope_ko": "초록·서지 확인", "reading_scope_en": "Metadata and abstract checked",
        })
        self.write("method.md", {
            "id": "blog.method.planning", "type": "Concept",
            "label_ko": "계획", "label_en": "Planning", "facet": "method",
        })
        self.write("domain.md", {
            "id": "blog.domain.space", "type": "Concept",
            "label_ko": "우주", "label_en": "Space", "facet": "domain",
        })

    def tearDown(self):
        self.temporary.cleanup()

    def write(self, name, metadata, relations=None):
        (self.sources / name).write_text(entity(metadata, relations), encoding="utf-8")

    def write_system(self):
        self.write("system.md", self.system, {
            "described_by": ["blog.source.remote-agent"],
            "uses_method": ["blog.method.planning"],
            "applied_in": ["blog.domain.space"],
        })

    def payload(self):
        return catalogue.expected_catalogue(self.root)

    def write_impact(self, changes=None, omit_relation=None):
        topic = {
            "id": "blog.impact.water", "type": "ImpactTopic",
            "label_ko": "식수 공급", "label_en": "Drinking water",
            "status": "literature_map", "source_checked_at": "2026-12-04",
            "benefit_evidence_status": "potential", "risk_evidence_status": "policy_concern",
        }
        for field in ("summary", "benefit", "risk", "conditions", "verification_question",
                      "benefit_scope", "risk_scope"):
            topic[f"{field}_ko"] = "사용 조건과 문헌 범위를 확인한다"
            topic[f"{field}_en"] = "Review the use conditions and literature scope"
        topic.update(changes or {})
        for facet in ("impact_area", "benefit", "risk", "stakeholder"):
            self.write(f"impact-{facet}.md", {
                "id": f"blog.concept.{facet.replace('_', '-')}", "type": "Concept",
                "label_ko": "분류", "label_en": "Classification", "facet": facet,
            })
        relations = {
            "in_impact_area": ["blog.concept.impact-area"],
            "has_potential_benefit": ["blog.concept.benefit"],
            "has_risk": ["blog.concept.risk"],
            "affects": ["blog.concept.stakeholder"],
            "applied_in": ["blog.domain.space"],
            "benefit_supported_by": ["blog.source.remote-agent"],
            "risk_supported_by": ["blog.source.remote-agent"],
        }
        if omit_relation:
            relations.pop(omit_relation)
        self.write("impact.md", topic, relations)

    def test_literature_impact_keeps_benefit_risk_evidence_and_selection_separate(self):
        self.write_impact()
        payload = self.payload()
        catalogue.write_catalogue(self.root, payload)
        self.assertEqual(catalogue.check_catalogue(self.root), payload)
        self.assertEqual(payload["publishedIds"], [])

    def test_impact_requires_risk_evidence_and_affected_people(self):
        for relation in ("risk_supported_by", "affects", "applied_in"):
            with self.subTest(relation=relation):
                self.write_impact(omit_relation=relation)
                with self.assertRaisesRegex(ValueError, "missing impact context/evidence"):
                    self.payload()

    def test_impact_benefit_requires_its_own_source_relation(self):
        self.write_impact(omit_relation="benefit_supported_by")
        with self.assertRaisesRegex(ValueError, "own concepts and sources"):
            self.payload()

    def test_impact_does_not_force_an_unsubstantiated_benefit(self):
        self.write_impact({"benefit_evidence_status": "not_claimed"}, "has_potential_benefit")
        self.assertEqual(self.payload()["publishedIds"], [])
        self.write_impact({"benefit_evidence_status": "not_claimed"})
        with self.assertRaisesRegex(ValueError, "not_claimed cannot assert"):
            self.payload()

    def test_impact_rejects_unknown_evidence_and_missing_scope(self):
        self.write_impact({"risk_evidence_status": "certain"})
        with self.assertRaisesRegex(ValueError, "unknown risk evidence status"):
            self.payload()
        self.write_impact()
        payload = self.payload()
        topic = next(n for n in payload["nodes"] if n["type"] == "ImpactTopic")
        del topic["risk_scope_en"]
        with self.assertRaisesRegex(ValueError, "requires risk_scope_en"):
            catalogue.validate_payload(payload)

    def test_impact_topic_cannot_masquerade_as_a_scored_or_selected_programme(self):
        for changes in ({"metric_value": "95"}, {"reviewed_by": "Jiho"}):
            with self.subTest(changes=changes):
                self.write_impact(changes)
                with self.assertRaisesRegex(ValueError, "not a scored evaluation or personal selection"):
                    self.payload()
        self.write_impact()
        self.manifest.write_text('{"publishedIds": ["blog.impact.water"]}\n', encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "only System/Framework/Model"):
            self.payload()

    def test_risk_and_application_domain_cannot_be_interchanged(self):
        self.write_impact()
        payload = self.payload()
        edge = next(e for e in payload["edges"] if e["relation"] == "has_risk")
        edge["target"] = "blog.domain.space"
        with self.assertRaisesRegex(ValueError, "wrong target facet"):
            catalogue.validate_payload(payload)

    def test_programme_cannot_embed_an_unscoped_impact_claim(self):
        with self.assertRaisesRegex(ValueError, "impact fields require ImpactTopic"):
            catalogue.validate_node(dict(self.system, risk_ko="위험하다"))

    def test_valid_candidate_round_trip_is_offline(self):
        payload = self.payload()
        catalogue.write_catalogue(self.root, payload)
        self.assertEqual(catalogue.check_catalogue(self.root), payload)
        self.assertEqual(payload["publishedIds"], [])
        self.assertTrue(all("file" not in node for node in payload["nodes"]))
        self.assertTrue(all(set(edge) == {"source", "relation", "target", "provenance"} for edge in payload["edges"]))

    def test_stale_body_is_detected_even_when_graph_values_are_unchanged(self):
        catalogue.write_catalogue(self.root, self.payload())
        with (self.sources / "source.md").open("a", encoding="utf-8") as stream:
            stream.write("An additional reading note.\n")
        with self.assertRaisesRegex(ValueError, "stale source digest"):
            catalogue.check_catalogue(self.root)

    def test_tampered_generated_label_is_detected_with_original_digest(self):
        payload = self.payload()
        payload["nodes"][0]["label_en"] = "Changed only in generated JSON"
        catalogue.write_catalogue(self.root, payload)
        with self.assertRaisesRegex(ValueError, "does not match source"):
            catalogue.check_catalogue(self.root)

    def test_duplicate_entity_is_rejected(self):
        self.write("duplicate.md", self.system)
        with self.assertRaisesRegex(ValueError, "duplicate node id"):
            self.payload()

    def test_duplicate_metadata_is_rejected(self):
        path = self.sources / "system.md"
        path.write_text(path.read_text().replace("type: System", "type: System\ntype: Model"), encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "duplicate metadata key"):
            self.payload()

    def test_duplicate_edge_is_rejected(self):
        payload = self.payload()
        payload["edges"].append(copy.deepcopy(payload["edges"][0]))
        with self.assertRaisesRegex(ValueError, "duplicate edge"):
            catalogue.validate_payload(payload)

    def test_dangling_edge_is_rejected(self):
        payload = self.payload()
        payload["edges"][0]["target"] = "blog.missing"
        with self.assertRaisesRegex(ValueError, "dangling edge"):
            catalogue.validate_payload(payload)

    def test_wrong_type_edge_is_rejected(self):
        payload = self.payload()
        payload["edges"].append({"source": self.system["id"], "relation": "developed_by",
                                 "target": "blog.source.remote-agent", "provenance": "declared"})
        with self.assertRaisesRegex(ValueError, "wrong-type edge"):
            catalogue.validate_payload(payload)

    def test_wrong_facet_edge_is_rejected(self):
        payload = self.payload()
        for edge in payload["edges"]:
            if edge["relation"] == "uses_method":
                edge["target"] = "blog.domain.space"
        with self.assertRaisesRegex(ValueError, "wrong target facet"):
            catalogue.validate_payload(payload)

    def test_broader_cycle_is_rejected(self):
        self.write("another-method.md", {
            "id": "blog.method.search", "type": "Concept", "facet": "method",
            "label_ko": "탐색", "label_en": "Search",
        }, {"broader": ["blog.method.planning"]})
        path = self.sources / "method.md"
        path.write_text(path.read_text().replace("\n---\nSource", "\nrelations:\n  broader: [blog.method.search]\n---\nSource"), encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "contains a cycle"):
            self.payload()

    def test_cross_facet_broader_is_rejected(self):
        payload = self.payload()
        payload["edges"].append({"source": "blog.method.planning", "relation": "broader",
                                 "target": "blog.domain.space", "provenance": "declared"})
        with self.assertRaisesRegex(ValueError, "within one facet"):
            catalogue.validate_payload(payload)

    def test_source_check_does_not_authorize_publication(self):
        self.manifest.write_text(json.dumps({"publishedIds": [self.system["id"]]}), encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "unreviewed publication"):
            self.payload()

    def test_selected_without_jihos_review_is_rejected(self):
        self.system.update(curation_status="selected", publication_status="published", reviewed_by="AI")
        self.write_system()
        self.manifest.write_text(json.dumps({"publishedIds": [self.system["id"]]}), encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "requires Jiho's review"):
            self.payload()

    def test_approved_publication_is_valid(self):
        self.system.update(
            curation_status="selected", publication_status="published", reviewed_by="Jiho",
            reviewed_at="2026-12-04", published_at="2026-12-04",
            selection_reason_ko="독립 검토한 역사적 사례", selection_reason_en="A personally reviewed historical case",
        )
        self.write_system()
        self.manifest.write_text(json.dumps({"publishedIds": [self.system["id"]]}), encoding="utf-8")
        catalogue.write_catalogue(self.root, self.payload())
        self.assertEqual(catalogue.check_catalogue(self.root)["publishedIds"], [self.system["id"]])

    def test_invalid_review_date_is_rejected(self):
        self.system["reviewed_at"] = "2026-02-30"
        self.write_system()
        with self.assertRaisesRegex(ValueError, "invalid date"):
            self.payload()

    def test_private_metadata_and_local_paths_are_rejected(self):
        for field, value in (("source_file", "harness/experiences/private.md"),
                             ("summary_en", "/home/agent/private-record.md")):
            with self.subTest(field=field):
                node = dict(self.system, **{field: value})
                with self.assertRaisesRegex(ValueError, "private"):
                    catalogue.validate_node(node)

    def test_private_type_and_namespace_are_rejected(self):
        for change in ({"type": "Experience"}, {"id": "L-0001"}):
            with self.subTest(change=change), self.assertRaises(ValueError):
                catalogue.validate_node(dict(self.system, **change))

    def test_inferred_edge_is_rejected(self):
        payload = self.payload()
        payload["edges"][0]["provenance"] = "inferred"
        with self.assertRaisesRegex(ValueError, "only declared"):
            catalogue.validate_payload(payload)

    def test_private_source_url_is_rejected(self):
        payload = self.payload()
        source = next(node for node in payload["nodes"] if node["type"] == "Publication")
        for url in ("http://example.org/paper", "https://127.0.0.1/paper", "https://user:secret@example.org/paper"):
            with self.subTest(url=url), self.assertRaisesRegex(ValueError, "public HTTPS"):
                catalogue.validate_node(dict(source, source_url=url))

    def test_modified_builder_is_rejected_before_execution(self):
        builder = self.root / "untrusted-builder.py"
        marker = self.root / "executed"
        builder.write_text(f"from pathlib import Path\nPath({str(marker)!r}).touch()\n", encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "builder blob mismatch"):
            catalogue.generate_catalogue(self.root, builder)
        self.assertFalse(marker.exists())


if __name__ == "__main__":
    unittest.main()
