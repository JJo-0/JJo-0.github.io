#!/usr/bin/env python3
"""Render only the reviewed Chapter 09 source excerpts; never commit the PDFs.

Requires PyMuPDF and Pillow. Supply the three PDFs under the names in the
manifest's localFilename fields. The PDF hashes and page/crop coordinates are
checked before rendering. The manifest records the exact output byte hashes.
"""

import argparse
import hashlib
import json
from pathlib import Path

import fitz
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
MANIFEST = ROOT / "spaceship-ui/src/data/ai-benchmark-09-sources.json"
ASSETS = ROOT / "spaceship-ui/site/assets"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--sources-dir", type=Path, required=True)
    args = parser.parse_args()
    data = json.loads(MANIFEST.read_text())
    documents = {}
    for key, source in data["sources"].items():
        source_path = args.sources_dir / source["localFilename"]
        digest = hashlib.sha256(source_path.read_bytes()).hexdigest()
        if digest != source["sha256"]:
            raise ValueError(f"Unreviewed PDF version: {source_path}")
        document = fitz.open(source_path)
        if len(document) != source["pages"]:
            raise ValueError(f"Unexpected page count: {source_path}")
        documents[key] = document
    for figure in data["figures"]:
        page = documents[figure["sourceId"]][figure["page"] - 1]
        clip = fitz.Rect(figure["cropPdfPoints"]) if figure.get("cropPdfPoints") else page.rect
        if not page.rect.contains(clip) or clip.is_empty:
            raise ValueError(f"Invalid source crop: {figure['id']}")
        figure["images"] = []
        for width in (960, 1440, 2160):
            scale = width / clip.width
            pixmap = page.get_pixmap(matrix=fitz.Matrix(scale, scale), clip=clip, alpha=False)
            image = Image.frombytes("RGB", (pixmap.width, pixmap.height), pixmap.samples)
            height = round(width * clip.height / clip.width)
            if image.size != (width, height):
                image = image.resize((width, height), Image.Resampling.LANCZOS)
            src = f"/assets/posts/ai-benchmark-09-hle-and-hle-diamond/sources/{figure['id']}-{width}.webp"
            output = ASSETS / src.lstrip("/")
            output.parent.mkdir(parents=True, exist_ok=True)
            image.save(output, "WEBP", lossless=True, method=6)
            raw = output.read_bytes()
            figure["images"].append({"src": src, "width": width, "height": height,
                                     "sha256": hashlib.sha256(raw).hexdigest(), "bytes": len(raw)})
    MANIFEST.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")
    print(json.dumps({"figures": len(data["figures"]),
                      "images": sum(len(f["images"]) for f in data["figures"]),
                      "bytes": sum(i["bytes"] for f in data["figures"] for i in f["images"])}))


if __name__ == "__main__":
    main()
