#!/usr/bin/env python3
"""Extend the frozen taxonomy migration manifest for post-cutover articles.

`normalize_tags.py` intentionally records the 50 posts that existed when the
explicit taxonomy was introduced. New posts are registered here, then the same
strict parser, rewrite path, and manifest-coverage check are reused unchanged.
"""

from normalize_tags import CATEGORY_IDS, POST_TAXONOMY, Taxonomy, main

# Extend the current registry without rewriting the frozen cutover manifest.
CATEGORY_IDS.add("biblical-studies")

POST_TAXONOMY.update({
    f'isaiah-43-18-21-{i}.mdx': Taxonomy(
        'biblical-studies', 'isaiah-43-18-21', 'research-report',
        ('isaiah', 'biblical-studies', 'hebrew-exegesis', 'old-testament'),
    ) for i in (1, 2, 3)
})

POST_TAXONOMY.update(
    {
        "bengio-berlin-safe-by-design-ai.mdx": Taxonomy(
            "ai-machine-learning", "ai-safety", "research-report",
            ("ai-safety", "alignment", "scientist-ai", "ai-lectures-interviews"),
        ),
        "hinton-lectures-2026-paul-christiano.mdx": Taxonomy(
            "ai-machine-learning", "ai-safety", "research-report",
            ("ai-safety", "alignment", "ai-governance", "ai-lectures-interviews"),
        ),
        "ai-consciousness-deep-research-5.mdx": Taxonomy(
            "ai-machine-learning", "ai-consciousness", "research-report",
            ("consciousness", "philosophy-of-mind", "ai-welfare", "ai-governance", "ai-lectures-interviews"),
            "ai-consciousness-governance", True, 5,
        ),
        "lecun-ntu-world-models.mdx": Taxonomy(
            "ai-machine-learning", "computer-vision", "research-report",
            ("world-models", "computer-vision", "robot-learning", "ai-lectures-interviews"),
        ),
        "segmentation-from-pixels-to-robot-observations.mdx": Taxonomy(
            "ai-machine-learning", "semantic-segmentation", "study-note",
            ("computer-vision", "semantic-segmentation", "robot-learning", "study"),
        ),
        "human-motion-study-0.md": Taxonomy(
            "vision-perception-neuroscience", "human-motion", "study-note",
            ("human-pose-estimation", "motion-prediction", "human-robot-interaction", "uncertainty"),
            "vision-pose-human-perception", True, 5,
        ),
        "self-improving-ai-chip-design.md": Taxonomy(
            "ai-machine-learning", "semiconductor-ai", "research-report",
            ("ai-for-eda", "reinforcement-learning", "chip-design", "openroad", "semiconductor"),
            "ml-foundations-evaluation", True, 12,
        ),
        "modern-artificial-intelligence-3.mdx": Taxonomy(
            "ai-machine-learning", "neural-network-foundations", "study-note",
            ("deep-learning", "perceptron", "multilayer-perceptron", "convolution", "convolutional-neural-network"),
            "ml-foundations-evaluation", True, 5,
        ),
        "semiconductor-supply-chain-universe-map.md": Taxonomy(
            "finance-industry", "semiconductor-industry", "research-report",
            ("semiconductor", "supply-chain", "materials-equipment", "advanced-packaging", "industry-analysis"),
        ),
        "modern-artificial-intelligence-4.mdx": Taxonomy(
            "ai-machine-learning", "optimization", "study-note",
            ("gradient-descent", "convex-optimization", "accelerated-optimization", "preconditioning", "logistic-regression"),
            "ml-foundations-evaluation", True, 6,
        ),
        "modern-artificial-intelligence-5.mdx": Taxonomy(
            "ai-machine-learning", "image-classification", "study-note",
            ("image-classification", "convolutional-neural-network", "imagenet", "vision-transformer", "foundation-model"),
            "ml-foundations-evaluation", True, 7,
        ),
        "modern-artificial-intelligence-6.mdx": Taxonomy(
            "ai-machine-learning", "semantic-segmentation", "study-note",
            ("semantic-segmentation", "fully-convolutional-network", "u-net", "deeplab", "computer-vision"),
            "ml-foundations-evaluation", True, 8,
        ),
        "modern-artificial-intelligence-7.mdx": Taxonomy(
            "ai-machine-learning", "generative-models", "study-note",
            ("image-denoising", "variational-autoencoder", "diffusion-model", "classifier-free-guidance", "score-matching"),
            "ml-foundations-evaluation", True, 9,
        ),
        "modern-artificial-intelligence-8.mdx": Taxonomy(
            "ai-machine-learning", "representation-learning", "study-note",
            ("contrastive-learning", "self-supervised-learning", "infonce", "simclr", "clip"),
            "ml-foundations-evaluation", True, 10,
        ),
        "2026-09-05-weathernext-3-frontier-one.mdx": Taxonomy(
            "ai-machine-learning", "weather-forecasting", "research-report",
            ("frontier-one", "ai-weather", "weather-forecasting", "google-deepmind"),
        ),
        "2026-09-09-navier-stokes-openai-frontier-one.mdx": Taxonomy(
            "ai-machine-learning", "ai-mathematical-discovery", "research-report",
            ("frontier-one", "ai-mathematics", "formal-verification", "navier-stokes"),
        ),
        "2026-09-09-nanoplasma-sot-memory-news.mdx": Taxonomy(
            "finance-industry", "spintronic-memory", "paper-review",
            ("frontier-one", "semiconductor", "spintronics", "sot-mram"),
        ),
        "2026-09-09-vdw-selector-memory-news.mdx": Taxonomy(
            "finance-industry", "memory-selectors", "paper-review",
            ("frontier-one", "semiconductor", "memory", "two-dimensional-materials"),
        ),
        "2026-09-09-high-na-euv-car-resist-news.mdx": Taxonomy(
            "finance-industry", "semiconductor-lithography", "research-report",
            ("frontier-one", "semiconductor", "high-na-euv", "photoresist"),
        ),
        "2026-09-09-samsung-asml-high-na-mask-news.mdx": Taxonomy(
            "finance-industry", "semiconductor-manufacturing", "research-report",
            ("frontier-one", "semiconductor", "high-na-euv", "photomask", "dram"),
        ),
        "2026-09-07-openai-research-automation-frontier-one.mdx": Taxonomy(
            "ai-machine-learning", "ai-research-automation", "research-report",
            ("frontier-one", "ai-agents", "research-automation", "codex"),
        ),
    }
)

POST_TAXONOMY.update(
    {
        '2026-09-05-aml-paradigm-news.mdx': Taxonomy('health-lifestyle', 'clinical-trial-methods', 'paper-review', ('frontier-one', 'clinical-trial-methods')),
        '2026-09-05-gpt-6-astra-safety-news.mdx': Taxonomy('ai-machine-learning', 'frontier-model-evaluation', 'research-report', ('frontier-one', 'frontier-model-evaluation')),
        '2026-09-05-nvidia-hugging-face-news.mdx': Taxonomy('finance-industry', 'ai-infrastructure', 'research-report', ('frontier-one', 'ai-infrastructure')),
        '2026-09-05-perovskite-interface-news.mdx': Taxonomy('finance-industry', 'photovoltaic-interfaces', 'paper-review', ('frontier-one', 'photovoltaic-interfaces')),
        '2026-09-06-autothermal-methane-news.mdx': Taxonomy('finance-industry', 'hydrogen-process-engineering', 'paper-review', ('frontier-one', 'hydrogen-process-engineering')),
        '2026-09-06-clear-ec-news.mdx': Taxonomy('health-lifestyle', 'clinical-oncology', 'paper-review', ('frontier-one', 'clinical-oncology')),
        '2026-09-06-feederbw-news.mdx': Taxonomy('finance-industry', 'power-grid-data', 'paper-review', ('frontier-one', 'power-grid-data')),
        '2026-09-06-hugcl-news.mdx': Taxonomy('ai-machine-learning', 'continual-learning-robotics', 'paper-review', ('frontier-one', 'continual-learning-robotics')),
        '2026-09-06-solar-blind-corona-news.mdx': Taxonomy('finance-industry', 'power-grid-sensing', 'paper-review', ('frontier-one', 'power-grid-sensing')),
        '2026-09-06-tilted-mnte-news.mdx': Taxonomy('finance-industry', 'spintronics', 'paper-review', ('frontier-one', 'spintronics')),
        '2026-09-07-dlcatalysis-neuac-news.mdx': Taxonomy('health-lifestyle', 'computational-biomanufacturing', 'paper-review', ('frontier-one', 'computational-biomanufacturing')),
        '2026-09-07-glud1-hsc-news.mdx': Taxonomy('health-lifestyle', 'stem-cell-bioengineering', 'paper-review', ('frontier-one', 'stem-cell-bioengineering')),
        '2026-09-08-carep-news.mdx': Taxonomy('health-lifestyle', 'cell-therapy-engineering', 'paper-review', ('frontier-one', 'cell-therapy-engineering')),
        '2026-09-08-chorus-news.mdx': Taxonomy('health-lifestyle', 'clinical-oncology', 'paper-review', ('frontier-one', 'clinical-oncology')),
        '2026-09-08-deepwonder3d-news.mdx': Taxonomy('ai-machine-learning', 'biomedical-image-analysis', 'paper-review', ('frontier-one', 'biomedical-image-analysis')),
        '2026-09-08-imec-nbtin-news.mdx': Taxonomy('finance-industry', 'superconducting-computing', 'research-report', ('frontier-one', 'superconducting-computing')),
        '2026-09-08-rentosertib-aging-news.mdx': Taxonomy('health-lifestyle', 'aging-biomarkers', 'paper-review', ('frontier-one', 'aging-biomarkers')),
    }
)

POST_TAXONOMY.update(
    {
        '2026-09-11-embryo-base-editing-news.mdx': Taxonomy('health-lifestyle', 'genome-editing', 'paper-review', ('frontier-one', 'genome-editing')),
        '2026-09-11-high-na-large-mask-news.mdx': Taxonomy('finance-industry', 'semiconductor-lithography', 'research-report', ('frontier-one', 'semiconductor-lithography')),
        '2026-09-11-sulfide-electrolyte-film-news.mdx': Taxonomy('finance-industry', 'solid-state-batteries', 'paper-review', ('frontier-one', 'solid-state-batteries')),
    }
)

POST_TAXONOMY.update(
    {
        'acts-overview-1.mdx': Taxonomy('biblical-studies', 'acts-overview', 'interactive-guide', ('acts', 'biblical-studies', 'narrative-criticism', 'new-testament')),
        'acts-overview-2.mdx': Taxonomy('biblical-studies', 'acts-overview', 'interactive-guide', ('acts', 'biblical-studies', 'archaeology', 'textual-criticism')),
        'acts-overview-3.mdx': Taxonomy('biblical-studies', 'acts-overview', 'interactive-guide', ('acts', 'biblical-studies', 'reception-history', 'comparative-theology')),
        'acts-1-1-5-1.mdx': Taxonomy('biblical-studies', 'acts-1-1-5', 'interactive-guide', ('acts', 'biblical-studies', 'greek-exegesis', 'textual-criticism')),
        'acts-1-1-5-2.mdx': Taxonomy('biblical-studies', 'acts-1-1-5', 'interactive-guide', ('acts', 'biblical-studies', 'narrative-criticism', 'rhetoric')),
        'acts-1-1-5-3.mdx': Taxonomy('biblical-studies', 'acts-1-1-5', 'interactive-guide', ('acts', 'biblical-studies', 'pneumatology', 'reception-history')),
        'acts-1-6-14-1.mdx': Taxonomy('biblical-studies', 'acts-1-6-14', 'interactive-guide', ('acts', 'biblical-studies', 'greek-exegesis', 'textual-criticism')),
        'acts-1-6-14-2.mdx': Taxonomy('biblical-studies', 'acts-1-6-14', 'interactive-guide', ('acts', 'biblical-studies', 'narrative-criticism', 'rhetoric')),
        'acts-1-6-14-3.mdx': Taxonomy('biblical-studies', 'acts-1-6-14', 'interactive-guide', ('acts', 'biblical-studies', 'pneumatology', 'reception-history')),
    }
)

POST_TAXONOMY.update(
    {
        '2026-09-12-lithium-disulfur-dichloride-frontier-one.mdx': Taxonomy(
            'finance-industry', 'lithium-sulfur-batteries', 'research-report',
            ('frontier-one', 'energy-storage', 'lithium-sulfur-batteries'),
        ),
        '2026-09-14-justgrpo-diffusion-reasoning-news.mdx': Taxonomy(
            'ai-machine-learning', 'diffusion-language-models', 'research-report',
            ('frontier-one', 'diffusion-language-models', 'reinforcement-learning', 'reasoning', 'open-source'),
        ),
        '2026-09-14-fors-diffusion-sampling-news.mdx': Taxonomy(
            'ai-machine-learning', 'diffusion-models', 'research-report',
            ('frontier-candidate', 'diffusion-models', 'sampling-theory', 'mathematics'),
        ),
        '2026-09-14-d4rt-dynamic-4d-vision-news.mdx': Taxonomy(
            'ai-machine-learning', 'computer-vision', 'research-report',
            ('frontier-candidate', 'computer-vision', 'robotics', '3d-vision', 'world-models'),
        ),
    }
)

POST_TAXONOMY.update(
    {
        '2026-09-15-mspa-fpba-nanopore-news.mdx': Taxonomy('research-methods-tools', 'nanopore-sensing', 'paper-review', ('frontier-one', 'nanopore-sensing')),
        '2026-09-15-apoe-stratified-alzheimer-news.mdx': Taxonomy('health-lifestyle', 'neurogenetics', 'paper-review', ('frontier-candidate', 'alzheimers-disease', 'apoe', 'genome-wide-association')),
        '2026-09-15-mos2-snn-in-logic-news.mdx': Taxonomy('finance-industry', 'neuromorphic-computing', 'paper-review', ('frontier-candidate', 'semiconductor', 'neuromorphic-computing')),
    }
)

POST_TAXONOMY.update(
    {
        '2026-09-16-seawater-hydrogen-water-news.mdx': Taxonomy('finance-industry', 'hydrogen-energy', "paper-review", ('frontier-one', 'hydrogen-energy')),
        '2026-09-16-onprem-medical-agent-news.mdx': Taxonomy('health-lifestyle', 'clinical-ai', "paper-review", ('frontier-candidate', 'clinical-ai')),
        '2026-09-16-oect-swelling-mapping-news.mdx': Taxonomy('finance-industry', 'organic-bioelectronics', "paper-review", ('frontier-candidate', 'organic-bioelectronics')),
    }
)


POST_TAXONOMY.update({
    '2026-09-17-vera-rubin-mlperf-news.mdx': Taxonomy('ai-machine-learning', 'ai-compute-hardware', 'research-report', ('frontier-one', 'ai-infrastructure')),
    '2026-09-17-ms-ebv-prerelapse-news.mdx': Taxonomy('health-lifestyle', 'neuroimmunology', 'paper-review', ('frontier-candidate', 'neuroimmunology')),
    '2026-09-17-adolescent-hemophilia-b-news.mdx': Taxonomy('health-lifestyle', 'gene-therapy', 'paper-review', ('frontier-candidate', 'gene-therapy')),
})

POST_TAXONOMY.update({
    '2026-09-18-paper2agent-news.mdx': Taxonomy('ai-machine-learning', 'ai-agents-for-science', 'paper-review', ('frontier-one', 'ai-for-science')),
})

POST_TAXONOMY.update({
    '2026-09-18-delphy-outbreak-phylogenetics-news.mdx': Taxonomy('research-methods-tools', 'bayesian-phylogenetics', 'paper-review', ('frontier-candidate', 'bayesian-phylogenetics')),
    '2026-09-18-panxeon-pancreatic-liquid-biopsy-news.mdx': Taxonomy('health-lifestyle', 'cancer-early-detection', 'paper-review', ('frontier-candidate', 'cancer-early-detection')),
    '2026-09-18-nanomembrane-photonic-integration-news.mdx': Taxonomy('finance-industry', 'integrated-photonics', 'paper-review', ('frontier-candidate', 'integrated-photonics')),
    '2026-09-18-soft-muscle-spectral-control-news.mdx': Taxonomy('robotics-embedded', 'soft-robotics-control', 'paper-review', ('frontier-candidate', 'soft-robotics-control')),
})

POST_TAXONOMY.update({
    '2026-09-19-anthropic-wet-lab-mhs-news.mdx': Taxonomy(
        'ai-machine-learning', 'autonomous-labs', 'research-report',
        ('frontier-one', 'ai-for-science'),
    ),
})

POST_TAXONOMY.update({
    '2026-09-19-dual-neural-progenitors-news.mdx': Taxonomy('health-lifestyle', 'neural-development', 'paper-review', ('frontier-candidate', 'neural-development')),
    '2026-09-19-phosphate-molecular-walker-news.mdx': Taxonomy('research-methods-tools', 'molecular-machines', 'paper-review', ('frontier-candidate', 'molecular-machines')),
    '2026-09-19-whisker-tactile-flight-news.mdx': Taxonomy('robotics-embedded', 'tactile-flight', 'paper-review', ('frontier-candidate', 'tactile-flight')),
})

POST_TAXONOMY.update({
    '2026-09-20-elpr-oled-lithography-news.mdx': Taxonomy('finance-industry', 'oled-lithography', 'paper-review', ('frontier-one', 'oled-lithography')),
    '2026-09-20-developmental-xenocortication-news.mdx': Taxonomy('health-lifestyle', 'neural-organoids', 'paper-review', ('frontier-candidate', 'neural-organoids')),
    '2026-09-20-claude-biomolecular-optimization-news.mdx': Taxonomy('ai-machine-learning', 'scientific-computing', 'research-report', ('frontier-candidate', 'scientific-computing')),
    '2026-09-20-hydrogen-spatial-demand-policy-news.mdx': Taxonomy('finance-industry', 'hydrogen-policy', 'paper-review', ('frontier-candidate', 'hydrogen-policy')),
})

POST_TAXONOMY.update({
    '2026-09-21-memristive-svd-news.mdx': Taxonomy('finance-industry', 'memristive-computing', 'paper-review', ('frontier-one', 'compute-in-memory')),
    '2026-09-21-single-fiber-hyperspectral-news.mdx': Taxonomy('research-methods-tools', 'hyperspectral-imaging', 'paper-review', ('frontier-candidate', 'hyperspectral-imaging')),
    '2026-09-21-erbium-1540nm-led-news.mdx': Taxonomy('finance-industry', 'near-infrared-optoelectronics', 'paper-review', ('frontier-candidate', 'integrated-photonics')),
})

POST_TAXONOMY.update({
    '2026-09-22-mos2-sub5nm-transistors-news.mdx': Taxonomy('finance-industry', '2d-transistors', 'paper-review', ('frontier-one', 'semiconductor')),
    '2026-09-22-irf4-treg-stability-news.mdx': Taxonomy('health-lifestyle', 'treg-engineering', 'paper-review', ('frontier-candidate', 'treg-engineering')),
    '2026-09-22-personalized-phage-guideline-news.mdx': Taxonomy('health-lifestyle', 'phage-therapy', 'research-report', ('frontier-candidate', 'phage-therapy')),
})

POST_TAXONOMY.update({
    '2026-09-23-nioh2-electrochemical-dac-news.mdx': Taxonomy('finance-industry', 'direct-air-capture', 'paper-review', ('frontier-one', 'direct-air-capture')),
    '2026-09-23-vc-mram-ising-machine-news.mdx': Taxonomy('finance-industry', 'spintronic-ising-machine', 'paper-review', ('frontier-candidate', 'semiconductor')),
    '2026-09-23-herbot-her2-biliary-cancer-news.mdx': Taxonomy('health-lifestyle', 'clinical-oncology', 'paper-review', ('frontier-candidate', 'clinical-oncology')),
})

POST_TAXONOMY.update({
    '2026-09-25-soec-stack-operational-control-news.mdx': Taxonomy('finance-industry', 'solid-oxide-electrolysis', 'paper-review', ('frontier-one', 'green-hydrogen')),
    '2026-09-25-nhs-galleri-screening-performance-news.mdx': Taxonomy('health-lifestyle', 'multi-cancer-screening', 'paper-review', ('frontier-candidate', 'cancer-screening')),
    '2026-09-25-npu-sparrow-wing-tail-coordination-news.mdx': Taxonomy('robotics-embedded', 'flapping-wing-robotics', 'paper-review', ('frontier-candidate', 'aerial-robotics')),
})

POST_TAXONOMY.update({
    '2026-09-25-power-bank-buying-guide.mdx': Taxonomy(
        'health-lifestyle', 'consumer-guides', 'buying-guide',
        ('power-bank', 'usb-pd', 'consumer-guides', 'lifestyle'),
    ),
})

POST_TAXONOMY.update({
    '2026-09-28-variation-tolerant-implant-wpt-news.mdx': Taxonomy(
        'finance-industry', 'wearable-implant-bioelectronics', 'paper-review',
        ('frontier-one', 'bioelectronics'),
    ),
    '2026-09-28-high-voltage-linio2-nanorod-news.mdx': Taxonomy(
        'finance-industry', 'high-nickel-cathodes', 'paper-review',
        ('frontier-candidate', 'battery-materials'),
    ),
    '2026-09-28-spacey-spatial-omics-gnn-news.mdx': Taxonomy(
        'ai-machine-learning', 'explainable-spatial-omics', 'paper-review',
        ('frontier-candidate', 'ai-for-science'),
    ),
})

POST_TAXONOMY.update({
    '2026-09-28-soc-00-system-map.mdx': Taxonomy(
        'robotics-embedded', 'embedded-systems', 'tutorial',
        ('soc', 'embedded-systems', 'hardware-software', 'soc-from-code-to-chip'),
    ),
})

POST_TAXONOMY.update({
    '2026-09-29-agent-thermostable-mrna-vaccine-news.mdx': Taxonomy(
        'ai-machine-learning', 'bayesian-vaccine-formulation', 'paper-review',
        ('frontier-one', 'ai-for-science', 'bioengineering'),
    ),
    '2026-09-29-lc1-large-rna-delivery-news.mdx': Taxonomy(
        'health-lifestyle', 'large-rna-lipid-delivery', 'paper-review',
        ('frontier-candidate', 'bioengineering', 'genome-editing'),
    ),
    '2026-09-29-silicon-solid-polymer-battery-news.mdx': Taxonomy(
        'finance-industry', 'silicon-solid-state-batteries', 'paper-review',
        ('frontier-candidate', 'silicon-anode', 'solid-polymer-electrolyte'),
    ),
    '2026-09-30-wrn-inhibitor-phase1-news.mdx': Taxonomy(
        'health-lifestyle', 'wrn-msi-clinical-trial', 'paper-review',
        ('frontier-candidate', 'oncology', 'clinical-trial'),
    ),
    '2026-09-30-rbn-sliding-ferroelectric-memory-news.mdx': Taxonomy(
        'finance-industry', 'sliding-ferroelectric-memory', 'paper-review',
        ('frontier-one', 'semiconductor', 'two-dimensional-materials'),
    ),
    '2026-09-30-trans-interface-perovskite-solar-news.mdx': Taxonomy(
        'finance-industry', 'perovskite-photovoltaics', 'paper-review',
        ('frontier-candidate', 'solar-energy', 'materials-science'),
    ),
})

POST_TAXONOMY.update({
    '2026-10-01-synthidbio-protein-watermark-news.mdx': Taxonomy(
        'ai-machine-learning', 'protein-design-provenance', 'paper-review',
        ('frontier-one', 'ai-for-science', 'bioengineering'),
    ),
    '2026-10-01-wafer-scale-p-type-bcn-news.mdx': Taxonomy(
        'finance-industry', '2d-transistors', 'paper-review',
        ('frontier-candidate', 'semiconductor'),
    ),
    '2026-10-01-ataraxos-hidden-information-games-news.mdx': Taxonomy(
        'ai-machine-learning', 'imperfect-information-agents', 'paper-review',
        ('frontier-candidate', 'reinforcement-learning'),
    ),
})

POST_TAXONOMY.update({
    'ezekiel-2-1-3-11-1.mdx': Taxonomy(
        'biblical-studies', 'ezekiel-2-1-3-11', 'research-report',
        ('ezekiel', 'biblical-studies', 'hebrew-exegesis', 'old-testament'),
    ),
    'ezekiel-2-1-3-11-2.mdx': Taxonomy(
        'biblical-studies', 'ezekiel-2-1-3-11', 'research-report',
        ('ezekiel', 'biblical-studies', 'narrative-criticism', 'old-testament'),
    ),
    'ezekiel-2-1-3-11-3.mdx': Taxonomy(
        'biblical-studies', 'ezekiel-2-1-3-11', 'research-report',
        ('ezekiel', 'biblical-studies', 'reception-history', 'old-testament'),
    ),
})

POST_TAXONOMY.update({
    'acts-2-14-37-1.mdx': Taxonomy(
        'biblical-studies', 'acts-2-14-37', 'research-report',
        ('acts', 'biblical-studies', 'greek-exegesis', 'new-testament'),
    ),
    'acts-2-14-37-2.mdx': Taxonomy(
        'biblical-studies', 'acts-2-14-37', 'research-report',
        ('acts', 'biblical-studies', 'narrative-criticism', 'new-testament'),
    ),
    'acts-2-14-37-3.mdx': Taxonomy(
        'biblical-studies', 'acts-2-14-37', 'research-report',
        ('acts', 'biblical-studies', 'reception-history', 'new-testament'),
    ),
})

# Public retirement keeps the frozen cutover registry intact and removes only
# the two explicitly retired articles from the current publication manifest.
for retired in ("deep-search-gemini.md", "deep-search-travel-prompt.md"):
    POST_TAXONOMY.pop(retired, None)

POST_TAXONOMY.update({
    '2026-10-03-ai-nanocrystal-photovoltaics-news.mdx': Taxonomy('finance-industry', 'ai-accelerated-photovoltaics', 'paper-review', ('frontier-one', 'perovskite-photovoltaics')),
    '2026-10-03-mccv-regulatory-variant-mapping-news.mdx': Taxonomy('health-lifestyle', 'regulatory-genomics', 'paper-review', ('frontier-candidate', 'functional-genomics')),
    '2026-10-03-paml-chemoresistant-cell-risk-news.mdx': Taxonomy('health-lifestyle', 'pediatric-leukemia', 'paper-review', ('frontier-candidate', 'precision-oncology')),
})

POST_TAXONOMY.update({
    '2026-10-02-lace-complementary-heuristics-news.mdx': Taxonomy('ai-machine-learning', 'automated-algorithm-design', 'paper-review', ('frontier-one', 'algorithm-discovery')),
    '2026-10-02-perturbation-benchmark-calibration-news.mdx': Taxonomy('ai-machine-learning', 'genetic-perturbation-evaluation', 'paper-review', ('frontier-candidate', 'virtual-cell-benchmark')),
    '2026-10-02-glassrecon-depth-prior-news.mdx': Taxonomy('robotics-embedded', 'glass-depth-reconstruction', 'paper-review', ('frontier-candidate', 'depth-reconstruction')),
})

POST_TAXONOMY.update({
    '2026-09-13-rentosertib-phase3-news.mdx': Taxonomy('health-lifestyle', 'ai-drug-discovery', 'research-report', ('frontier-one', 'ai-drug-discovery', 'clinical-trials')),
    '2026-09-24-raibo2-marathon-news.mdx': Taxonomy('ai-machine-learning', 'energy-efficient-legged-robotics', 'paper-review', ('frontier-one', 'robotics', 'embodied-ai')),
    '2026-10-04-nutrivax-measles-uptake-news.mdx': Taxonomy('health-lifestyle', 'vaccine-implementation-science', 'paper-review', ('frontier-candidate', 'vaccination', 'public-health')),
    '2026-10-04-room-temperature-cqd-phase-shift-news.mdx': Taxonomy('finance-industry', 'room-temperature-quantum-photonics', 'paper-review', ('frontier-one', 'quantum-photonics', 'semiconductor')),
    '2026-10-04-ultrahigh-voltage-li-metal-pouch-cell-news.mdx': Taxonomy('finance-industry', 'ultrahigh-voltage-lithium-metal-battery', 'paper-review', ('frontier-candidate', 'lithium-metal-battery', 'machine-learning')),
    '2026-10-05-avian-r2-targeted-integration-news.mdx': Taxonomy('health-lifestyle', 'targeted-gene-integration', 'paper-review', ('frontier-one', 'genome-editing', 'synthetic-biology')),
    '2026-10-05-inspire-photonic-in-situ-learning-news.mdx': Taxonomy('ai-machine-learning', 'photonic-in-situ-learning', 'paper-review', ('frontier-one', 'photonic-ai', 'neuromorphic-computing')),
    '2026-10-05-survodutide-phase3-news.mdx': Taxonomy('health-lifestyle', 'obesity-diabetes-therapy', 'paper-review', ('frontier-candidate', 'metabolic-medicine', 'phase-3')),
    '2026-10-06-rapid-wgs-pediatric-cancer-news.mdx': Taxonomy('health-lifestyle', 'rapid-cancer-genomics', 'paper-review', ('frontier-candidate', 'pediatric-oncology', 'genomics')),
    '2026-10-06-shotgun-mammalian-metabolic-engineering-news.mdx': Taxonomy('health-lifestyle', 'mammalian-metabolic-engineering', 'paper-review', ('frontier-one', 'synthetic-biology', 'cell-engineering')),
    '2026-10-06-visionary-ai-preeclampsia-news.mdx': Taxonomy('health-lifestyle', 'retinal-ai-preeclampsia', 'paper-review', ('frontier-one', 'maternal-health', 'medical-ai')),
    '2026-10-07-7ev-colossal-bandgap-semiconductor-news.mdx': Taxonomy('finance-industry', 'colossal-bandgap-semiconductor', 'paper-review', ('frontier-one', 'semiconductor', 'power-electronics')),
    '2026-10-07-deterministic-2d-semiconductor-nucleation-news.mdx': Taxonomy('finance-industry', 'deterministic-2d-crystal-growth', 'paper-review', ('frontier-one', 'two-dimensional-materials', 'semiconductor-manufacturing')),
    '2026-10-07-horizontal-up-microfluidic-chip-cooling-news.mdx': Taxonomy('finance-industry', 'embedded-chip-cooling', 'paper-review', ('frontier-candidate', 'semiconductor-cooling', 'data-center-infrastructure')),
    '2026-10-08-google-constellation-nuclear-uprate-news.mdx': Taxonomy('finance-industry', 'nuclear-power-uprates', 'research-report', ('frontier-one', 'nuclear-energy', 'power-grid', 'ai-infrastructure')),
    '2026-10-08-overhead-cable-radiative-cooling-news.mdx': Taxonomy('finance-industry', 'grid-radiative-cooling', 'paper-review', ('frontier-candidate', 'power-grid', 'radiative-cooling')),
    '2026-10-08-single-crystal-cof-carbon-capture-news.mdx': Taxonomy('finance-industry', 'carbon-capture-membranes', 'paper-review', ('frontier-candidate', 'carbon-capture', 'membrane-technology')),
})

POST_TAXONOMY.update({
    '2026-10-09-feather-star-soft-swimmer-news.mdx': Taxonomy(
        'robotics-embedded', 'minimal-actuation-soft-swimmers', 'paper-review',
        ('frontier-candidate', 'soft-robotics', 'underwater-robotics', 'mechanical-intelligence'),
    ),
    '2026-10-09-sando-safe-dynamic-trajectory-news.mdx': Taxonomy(
        'ai-machine-learning', 'safe-autonomous-robotics', 'paper-review',
        ('frontier-one', 'robotics', 'safety-critical-planning', 'trajectory-optimization'),
    ),
    '2026-10-09-tongue-controlled-fes-exoskeleton-news.mdx': Taxonomy(
        'health-lifestyle', 'assistive-robotics-fes', 'paper-review',
        ('frontier-candidate', 'assistive-robotics', 'human-robot-interaction', 'functional-electrical-stimulation'),
    ),
    '2026-10-09-blog-automation-living-guide.mdx': Taxonomy(
        'meta', 'publishing-workflow', 'meta',
        ('ai-agents', 'technical-writing', 'publishing-workflow', 'automation'),
    ),
})

POST_TAXONOMY.update({
    '2026-10-10-cuopt-mpdlp-multi-gpu-news.mdx': Taxonomy('software-engineering-cs', 'distributed-linear-optimization', 'research-report', ('frontier-one', 'linear-programming', 'gpu-computing', 'numerical-optimization')),
    '2026-10-10-neural-crest-nuclear-confinement-news.mdx': Taxonomy('health-lifestyle', 'developmental-cell-mechanics', 'paper-review', ('frontier-candidate', 'cell-mechanics', 'developmental-biology')),
    '2026-10-10-endometriosis-spatial-neuroimmune-news.mdx': Taxonomy('health-lifestyle', 'spatial-transcriptomics-endometriosis', 'paper-review', ('frontier-one', 'spatial-transcriptomics', 'endometriosis')),
})

# Register existing October 14–21 drafts without changing their metadata or visibility.
POST_TAXONOMY.update({
    '2026-10-14-cacheflex-l2-scratchpad-news.mdx': Taxonomy(category='software-engineering-cs', subcategory='cpu-cache-architecture', content_type='paper-review', tags=('frontier-one', 'computer-architecture', 'cache', 'cpu-inference'), research_area=None, research_featured=False, research_order=None),
    '2026-10-14-cpu-gpu-uma-memory-sharing-news.mdx': Taxonomy(category='software-engineering-cs', subcategory='heterogeneous-memory-systems', content_type='paper-review', tags=('frontier-candidate', 'heterogeneous-computing', 'unified-memory', 'systems'), research_area=None, research_featured=False, research_order=None),
    '2026-10-14-iot-ai-self-replication-news.mdx': Taxonomy(category='ai-machine-learning', subcategory='autonomous-replication-safety', content_type='research-report', tags=('frontier-candidate', 'ai-safety', 'cybersecurity', 'edge-ai'), research_area=None, research_featured=False, research_order=None),
    '2026-10-15-iea-ai-data-centre-grid-integration-news.mdx': Taxonomy(category='finance-industry', subcategory='ai-data-centre-power-grid', content_type='research-report', tags=('frontier-one', 'power-grid', 'data-centre', 'energy-policy'), research_area=None, research_featured=False, research_order=None),
    '2026-10-15-pjm-emergency-order-backup-generation-news.mdx': Taxonomy(category='finance-industry', subcategory='grid-reliability', content_type='research-report', tags=('frontier-candidate', 'power-grid', 'reliability'), research_area=None, research_featured=False, research_order=None),
    '2026-10-15-tva-grid-expansion-84-projects-news.mdx': Taxonomy(category='finance-industry', subcategory='grid-modernization', content_type='research-report', tags=('frontier-candidate', 'power-grid', 'transmission'), research_area=None, research_featured=False, research_order=None),
    '2026-10-16-computational-metalloproteases-news.mdx': Taxonomy(category='health-lifestyle', subcategory='computational-protein-design', content_type='paper-review', tags=('frontier-candidate', 'protein-design', 'enzyme-engineering', 'bio-ai'), research_area=None, research_featured=False, research_order=None),
    '2026-10-16-fomo-multiseason-robot-navigation-news.mdx': Taxonomy(category='robotics-embedded', subcategory='multiseason-robot-navigation', content_type='paper-review', tags=('frontier-candidate', 'robotics', 'slam', 'open-dataset'), research_area=None, research_featured=False, research_order=None),
    '2026-10-16-satellite-methane-blind-test-news.mdx': Taxonomy(category='finance-industry', subcategory='satellite-methane-monitoring', content_type='paper-review', tags=('frontier-one', 'methane', 'satellite-remote-sensing', 'climate-tech'), research_area=None, research_featured=False, research_order=None),
    '2026-10-17-autonomous-wet-lab-verid-news.mdx': Taxonomy(category='robotics-embedded', subcategory='autonomous-wet-lab', content_type='research-report', tags=('frontier-candidate', 'lab-automation', 'ai-agents', 'digital-twin'), research_area=None, research_featured=False, research_order=None),
    '2026-10-17-magic-state-cultivation-news.mdx': Taxonomy(category='software-engineering-cs', subcategory='fault-tolerant-quantum-computing', content_type='paper-review', tags=('frontier-one', 'quantum-computing', 'error-correction', 'google-quantum-ai'), research_area=None, research_featured=False, research_order=None),
    '2026-10-17-perovskite-led-additive-pathways-news.mdx': Taxonomy(category='software-engineering-cs', subcategory='perovskite-led', content_type='paper-review', tags=('frontier-candidate', 'perovskite-led', 'materials-chemistry', 'optoelectronics'), research_area=None, research_featured=False, research_order=None),
    '2026-10-18-coral-extinction-risk-news.mdx': Taxonomy(category='research-methods-tools', subcategory='biodiversity-risk-assessment', content_type='research-report', tags=('frontier-candidate', 'coral-reefs', 'climate-risk', 'biodiversity'), research_area=None, research_featured=False, research_order=None),
    '2026-10-18-ferroptosis-self-organization-news.mdx': Taxonomy(category='health-lifestyle', subcategory='ferroptosis-spatial-biology', content_type='research-report', tags=('frontier-candidate', 'ferroptosis', 'spatial-biology', 'cell-death'), research_area=None, research_featured=False, research_order=None),
    '2026-10-18-zr-oxyhalide-solid-electrolyte-news.mdx': Taxonomy(category='finance-industry', subcategory='solid-state-batteries', content_type='paper-review', tags=('frontier-one', 'solid-state-battery', 'solid-electrolyte', 'energy-storage'), research_area=None, research_featured=False, research_order=None),
    '2026-10-19-clinical-llm-validation-framework-news.mdx': Taxonomy(category='ai-machine-learning', subcategory='clinical-ai', content_type='paper-review', tags=('frontier-one', 'clinical-ai', 'llm-evaluation', 'information-extraction'), research_area=None, research_featured=False, research_order=None),
    '2026-10-19-leash-agent-escalation-news.mdx': Taxonomy(category='ai-machine-learning', subcategory='agentic-ai', content_type='research-report', tags=('frontier-candidate', 'ai-agents', 'uncertainty', 'computer-use'), research_area=None, research_featured=False, research_order=None),
    '2026-10-19-oncology-consultation-ai-news.mdx': Taxonomy(category='ai-machine-learning', subcategory='clinical-ai', content_type='paper-review', tags=('frontier-candidate', 'clinical-ai', 'oncology', 'workflow-evaluation'), research_area=None, research_featured=False, research_order=None),
    '2026-10-20-airscope-wireless-cortex-imaging-news.mdx': Taxonomy(category='vision-perception-neuroscience', subcategory='neural-imaging', content_type='paper-review', tags=('frontier-candidate', 'neuroscience', 'wireless-imaging', 'animal-research'), research_area=None, research_featured=False, research_order=None),
    '2026-10-20-miopm-multi-immersion-light-sheet-news.mdx': Taxonomy(category='research-methods-tools', subcategory='light-sheet-microscopy', content_type='paper-review', tags=('frontier-one', 'light-sheet-microscopy', 'bioimaging', 'open-data'), research_area=None, research_featured=False, research_order=None),
    '2026-10-20-multi-ancestry-breast-cancer-gwas-news.mdx': Taxonomy(category='health-lifestyle', subcategory='cancer-genomics', content_type='paper-review', tags=('frontier-candidate', 'breast-cancer', 'genomics', 'multi-ancestry'), research_area=None, research_featured=False, research_order=None),
    '2026-10-21-analog-fft-sonos-news.mdx': Taxonomy(category='software-engineering-cs', subcategory='analog-in-memory-computing', content_type='paper-review', tags=('frontier-one', 'in-memory-computing', 'signal-processing', 'semiconductor'), research_area=None, research_featured=False, research_order=None),
    '2026-10-21-augmented-vision-sensor-news.mdx': Taxonomy(category='vision-perception-neuroscience', subcategory='event-driven-vision-sensors', content_type='research-report', tags=('frontier-candidate', 'vision-sensor', 'event-camera', 'edge-ai'), research_area=None, research_featured=False, research_order=None),
    '2026-10-21-sixppac-wireless-ml-engine-news.mdx': Taxonomy(category='robotics-embedded', subcategory='wireless-baseband-accelerator', content_type='research-report', tags=('frontier-candidate', 'wireless-baseband', 'ml-accelerator', 'semiconductor'), research_area=None, research_featured=False, research_order=None),
})


# Register the existing October 22–23 drafts without changing their content or visibility.
POST_TAXONOMY.update({
    '2026-10-22-directed-cathode-interlayer-solar-cell-news.mdx': Taxonomy(category='finance-industry', subcategory='organic-photovoltaics', content_type='paper-review', tags=('frontier-one', 'solar-cell', 'organic-photovoltaics', 'energy'), research_area=None, research_featured=False, research_order=None),
    '2026-10-22-doe-grid-resilience-funding-news.mdx': Taxonomy(category='finance-industry', subcategory='grid-investment', content_type='research-report', tags=('frontier-candidate', 'power-grid', 'grid-resilience', 'public-funding'), research_area=None, research_featured=False, research_order=None),
    '2026-10-22-low-chloride-zinc-iodine-battery-news.mdx': Taxonomy(category='finance-industry', subcategory='aqueous-batteries', content_type='paper-review', tags=('frontier-candidate', 'zinc-iodine-battery', 'energy-storage'), research_area=None, research_featured=False, research_order=None),
    '2026-10-23-spectral-swarm-arena-shape-news.mdx': Taxonomy(category='robotics-embedded', subcategory='swarm-robotics', content_type='paper-review', tags=('frontier-one', 'swarm-robotics', 'graph-laplacian', 'embodied-ai'), research_area=None, research_featured=False, research_order=None),
    '2026-10-23-structural-bias-swarm-sim2real-news.mdx': Taxonomy(category='robotics-embedded', subcategory='swarm-robotics', content_type='paper-review', tags=('frontier-candidate', 'swarm-robotics', 'reinforcement-learning'), research_area=None, research_featured=False, research_order=None),
    '2026-10-23-t-wla-vision-touch-news.mdx': Taxonomy(category='robotics-embedded', subcategory='robot-manipulation', content_type='research-report', tags=('frontier-one', 'robotics', 'tactile-sensing', 'vision-language-action'), research_area=None, research_featured=False, research_order=None),
})

# Register the incoming drafts without changing their text or publication state.
POST_TAXONOMY.update({
    '2026-10-24-flora-robotics-data-engine-news.mdx': Taxonomy(category='robotics-embedded', subcategory='robotics-data-engine', content_type='research-report', tags=('frontier-candidate', 'robotics', 'dataset-annotation', 'vision-language-model'), research_area=None, research_featured=False, research_order=None),
    '2026-10-24-nexus-ai-tb-screening-news.mdx': Taxonomy(category='health-lifestyle', subcategory='tuberculosis-screening', content_type='research-report', tags=('frontier-candidate', 'tuberculosis', 'medical-imaging', 'health-ai'), research_area=None, research_featured=False, research_order=None),
    '2026-10-24-sequential-diagnosis-benchmark-news.mdx': Taxonomy(category='ai-machine-learning', subcategory='clinical-ai', content_type='paper-review', tags=('frontier-one', 'clinical-ai', 'diagnostic-reasoning', 'ai-agents'), research_area=None, research_featured=False, research_order=None),
})


POST_TAXONOMY.update({
    '2026-10-25-chemistry-infused-bandit-electrocatalysis-news.mdx': Taxonomy(category='ai-machine-learning', subcategory='autonomous-laboratory', content_type='research-report', tags=('frontier-candidate', 'autonomous-lab', 'electrocatalysis', 'bandit-learning'), research_area=None, research_featured=False, research_order=None),
    '2026-10-25-circular-oligodisulfide-flow-battery-news.mdx': Taxonomy(category='finance-industry', subcategory='grid-energy-storage', content_type='paper-review', tags=('frontier-one', 'flow-battery', 'energy-storage', 'circular-chemistry'), research_area=None, research_featured=False, research_order=None),
    '2026-10-25-slow-light-silicon-modulator-news.mdx': Taxonomy(category='finance-industry', subcategory='silicon-photonics', content_type='research-report', tags=('frontier-candidate', 'silicon-photonics', 'optical-interconnect', 'semiconductors'), research_area=None, research_featured=False, research_order=None),
    '2026-10-26-active-learning-ood-uncertainty-news.mdx': Taxonomy(category='ai-machine-learning', subcategory='uncertainty-quantification', content_type='paper-review', tags=('frontier-one', 'active-learning', 'uncertainty-quantification', 'out-of-distribution'), research_area=None, research_featured=False, research_order=None),
    '2026-10-26-agentic-rl-interference-news.mdx': Taxonomy(category='ai-machine-learning', subcategory='agentic-reinforcement-learning', content_type='research-report', tags=('frontier-candidate', 'agentic-ai', 'reinforcement-learning', 'tool-use'), research_area=None, research_featured=False, research_order=None),
    '2026-10-26-traceweaver-web-agent-news.mdx': Taxonomy(category='ai-machine-learning', subcategory='web-agents', content_type='research-report', tags=('frontier-candidate', 'web-agents', 'episodic-memory', 'action-selection'), research_area=None, research_featured=False, research_order=None),
})

POST_TAXONOMY.update({
    '2026-10-27-late-mt-news.mdx': Taxonomy('health-lifestyle', 'stroke-thrombectomy', 'paper-review', ('frontier-one', 'stroke', 'thrombectomy', 'clinical-trial')),
    '2026-10-27-saffron-nsclc-news.mdx': Taxonomy('health-lifestyle', 'lung-cancer', 'research-report', ('frontier-candidate', 'lung-cancer', 'targeted-therapy', 'clinical-trial')),
    '2026-10-27-volga-bladder-cancer-news.mdx': Taxonomy('health-lifestyle', 'bladder-cancer', 'research-report', ('frontier-candidate', 'bladder-cancer', 'immunotherapy', 'clinical-trial')),
})

# Register the October 28–31 drafts from their existing canonical frontmatter.
POST_TAXONOMY.update({
    '2026-10-28-iii-nitride-in-sensor-computing-news.mdx': Taxonomy(category='software-engineering-cs', subcategory='in-sensor-computing', content_type='research-report', tags=('frontier-candidate', 'in-sensor-computing', 'semiconductor', 'neuromorphic-hardware'), research_area=None, research_featured=False, research_order=None),
    '2026-10-28-ultraviolet-lithium-tantalate-modulator-news.mdx': Taxonomy(category='software-engineering-cs', subcategory='ultraviolet-integrated-photonics', content_type='paper-review', tags=('frontier-one', 'integrated-photonics', 'semiconductor', 'quantum-hardware'), research_area=None, research_featured=False, research_order=None),
    '2026-10-28-vera-rubin-oci-availability-news.mdx': Taxonomy(category='finance-industry', subcategory='ai-compute-infrastructure', content_type='research-report', tags=('frontier-candidate', 'ai-infrastructure', 'semiconductor', 'cloud-computing'), research_area=None, research_featured=False, research_order=None),
    '2026-10-29-ai-guided-sam-perovskite-news.mdx': Taxonomy(category='finance-industry', subcategory='ai-guided-perovskite-interface', content_type='research-report', tags=('frontier-candidate', 'perovskite-photovoltaics', 'ai-for-materials', 'solar-energy'), research_area=None, research_featured=False, research_order=None),
    '2026-10-29-existing-grid-colocation-pnas-news.mdx': Taxonomy(category='finance-industry', subcategory='grid-interconnection-colocation', content_type='research-report', tags=('frontier-candidate', 'power-grid', 'renewable-energy', 'energy-storage'), research_area=None, research_featured=False, research_order=None),
    '2026-10-29-pseudo-direct-semiconductor-solar-energy-news.mdx': Taxonomy(category='finance-industry', subcategory='pseudo-direct-semiconductor', content_type='paper-review', tags=('frontier-one', 'solar-energy', 'semiconductor-physics', 'photovoltaics'), research_area=None, research_featured=False, research_order=None),
    '2026-10-30-just-action-models-news.mdx': Taxonomy(category='robotics-embedded', subcategory='robot-policy-foresight', content_type='research-report', tags=('frontier-candidate', 'vision-language-action', 'world-models', 'robot-learning'), research_area=None, research_featured=False, research_order=None),
    '2026-10-30-surgical-robot-adaptive-autonomy-news.mdx': Taxonomy(category='robotics-embedded', subcategory='surgical-robot-safety', content_type='paper-review', tags=('frontier-candidate', 'surgical-robotics', 'adaptive-autonomy', 'robot-safety'), research_area=None, research_featured=False, research_order=None),
    '2026-10-30-vla-stem-safety-layer-news.mdx': Taxonomy(category='robotics-embedded', subcategory='vla-safety-control', content_type='research-report', tags=('frontier-one', 'vision-language-action', 'robot-safety', 'reinforcement-learning'), research_area=None, research_featured=False, research_order=None),
    '2026-10-31-one-minute-grid-synchronization-news.mdx': Taxonomy(category='finance-industry', subcategory='cyber-physical-power-grid', content_type='paper-review', tags=('frontier-one', 'power-grid', 'cyber-physical-systems', 'grid-stability'), research_area=None, research_featured=False, research_order=None),
    '2026-10-31-self-reinforcing-co2-catalyst-news.mdx': Taxonomy(category='finance-industry', subcategory='reactive-carbon-capture', content_type='research-report', tags=('frontier-candidate', 'carbon-capture', 'electrocatalysis', 'molecular-catalyst'), research_area=None, research_featured=False, research_order=None),
    '2026-10-31-subvolt-hzo-dram-capacitor-news.mdx': Taxonomy(category='finance-industry', subcategory='ferroelectric-dram', content_type='research-report', tags=('frontier-candidate', 'semiconductor', 'ferroelectric-memory', 'dram'), research_area=None, research_featured=False, research_order=None),
    '2026-11-01-pbs-infrared-imager-news.mdx': Taxonomy(category='software-engineering-cs', subcategory='monolithic-infrared-imaging', content_type='research-report', tags=('frontier-candidate', 'infrared-imaging', 'semiconductor', 'cmos-integration'), research_area=None, research_featured=False, research_order=None),
    '2026-11-01-perinatal-neuron-selection-news.mdx': Taxonomy(category='health-lifestyle', subcategory='developmental-neurogenomics', content_type='research-report', tags=('frontier-candidate', 'neurodevelopment', 'single-cell-genomics', 'copy-number-variation'), research_area=None, research_featured=False, research_order=None),
    '2026-11-01-tenk10k-single-cell-eqtl-news.mdx': Taxonomy(category='health-lifestyle', subcategory='single-cell-genomics', content_type='paper-review', tags=('frontier-one', 'single-cell-genomics', 'human-genetics', 'immunology'), research_area=None, research_featured=False, research_order=None),
    '2026-11-02-ccq-linear-attention-news.mdx': Taxonomy(category='ai-machine-learning', subcategory='linear-attention', content_type='paper-review', tags=('frontier-one', 'linear-attention', 'long-context', 'efficient-llm'), research_area=None, research_featured=False, research_order=None),
    '2026-11-02-discotrace-answer-strategies-news.mdx': Taxonomy(category='ai-machine-learning', subcategory='discourse-analysis', content_type='research-report', tags=('frontier-candidate', 'llm-evaluation', 'discourse-analysis'), research_area=None, research_featured=False, research_order=None),
    '2026-11-02-skillharm-agent-skills-news.mdx': Taxonomy(category='ai-machine-learning', subcategory='agent-security', content_type='research-report', tags=('frontier-candidate', 'agent-security', 'llm-agents', 'benchmark'), research_area=None, research_featured=False, research_order=None),
})

# Register November 3 drafts without changing their existing taxonomy or draft status.
POST_TAXONOMY.update({
    "2026-11-03-povorcitinib-stop-v-vitiligo-news.mdx": Taxonomy("health-lifestyle", "vitiligo-treatment", "paper-review", ("frontier-one", "clinical-trials", "vitiligo", "jak1-inhibitor")),
    "2026-11-03-tribo-seq-active-trna-news.mdx": Taxonomy("research-methods-tools", "nanopore-trna-profiling", "paper-review", ("frontier-candidate", "nanopore-sequencing", "trna", "translation")),
    "2026-11-03-unicorn-colon-cancer-news.mdx": Taxonomy("health-lifestyle", "colorectal-cancer-immunotherapy", "paper-review", ("frontier-candidate", "clinical-oncology", "colon-cancer", "immunotherapy")),
})

# Register November 4 drafts using their existing frontmatter.
POST_TAXONOMY.update({
    '2026-11-04-alscn-igo-mfmis-fefet-news.mdx': Taxonomy('finance-industry', 'ferroelectric-memory', 'paper-review', ('frontier-one', 'ferroelectric-memory', 'oxide-semiconductors', 'neuromorphic-computing')),
    '2026-11-04-cryogenic-gaa-interconnect-news.mdx': Taxonomy('finance-industry', 'cryogenic-computing', 'paper-review', ('frontier-candidate', 'cryogenic-computing', 'gate-all-around', 'superconducting-interconnects')),
    '2026-11-04-millisecond-in-sensor-olfaction-news.mdx': Taxonomy('robotics-embedded', 'in-sensor-computing', 'paper-review', ('frontier-candidate', 'in-sensor-computing', 'gas-sensors', 'edge-ai')),
})

POST_TAXONOMY.update({
    "rl-robot-learning-ch02-control-mdp.mdx": Taxonomy("robotics-embedded", "robot-learning", "study-note", ("robot-learning", "reinforcement-learning", "robot-control", "mdp", "eth-zurich")),
    "rl-robot-learning-ch03-imitation-learning.mdx": Taxonomy("robotics-embedded", "robot-learning", "study-note", ("robot-learning", "imitation-learning", "behavioral-cloning", "dagger", "latent-plans")),
    "rl-robot-learning-ch05-policy-gradients.mdx": Taxonomy("robotics-embedded", "robot-learning", "study-note", ("robot-learning", "reinforcement-learning", "policy-gradients", "ppo", "sac")),
    "rl-robot-learning-ch06-generative-models.mdx": Taxonomy("robotics-embedded", "robot-learning", "study-note", ("robot-learning", "reinforcement-learning", "generative-models", "diffusion-policy", "flow-matching")),
    "2026-11-06-asynchronous-robot-policies-news.mdx": Taxonomy("robotics-embedded", "asynchronous-vla-control", "research-report", ("frontier-candidate", "vision-language-action", "real-time-control", "robot-manipulation")),
    "2026-11-07-autodna-autonomous-lab-news.mdx": Taxonomy("ai-machine-learning", "autonomous-laboratory", "paper-review", ("frontier-one", "autonomous-lab", "ai-for-science", "laboratory-robotics")),
    "2026-11-07-rybrevant-faspro-hnscc-news.mdx": Taxonomy("health-lifestyle", "head-neck-cancer-treatment", "research-report", ("frontier-candidate", "oncology", "accelerated-approval", "bispecific-antibody")),
    "2026-11-07-smartwatch-hypertension-screening-news.mdx": Taxonomy("health-lifestyle", "wearable-hypertension-screening", "research-report", ("frontier-candidate", "wearable-health", "hypertension", "clinical-ai")),
    "2026-11-06-curobov2-fast-motion-planning-news.mdx": Taxonomy("robotics-embedded", "gpu-motion-planning", "research-report", ("frontier-candidate", "motion-planning", "gpu-robotics", "robot-control")),
    "2026-11-06-halo-humanoid-sim2real-news.mdx": Taxonomy("robotics-embedded", "humanoid-sim-to-real", "paper-review", ("frontier-one", "humanoid-robotics", "sim-to-real", "embodied-ai")),
    "rl-robot-learning-ch09-generalist-policies.mdx": Taxonomy("robotics-embedded", "robot-learning", "study-note", ("robot-learning", "reinforcement-learning", "vision-language-action")),
    "rl-robot-learning-ch10-embodied-reasoning.mdx": Taxonomy("robotics-embedded", "robot-learning", "study-note", ("robot-learning", "reinforcement-learning", "vision-language-action")),
    "rl-robot-learning-ch11-frontiers-open-problems.mdx": Taxonomy("robotics-embedded", "robot-learning", "study-note", ("robot-learning", "reinforcement-learning", "vision-language-action")),
    "rl-robot-learning-ch08-world-models.mdx": Taxonomy("robotics-embedded", "robot-learning", "study-note", ("robot-learning", "reinforcement-learning", "world-models", "model-based-rl")),
    "rl-robot-learning-ch07-sequence-transformers.mdx": Taxonomy("robotics-embedded", "robot-learning", "study-note", ("robot-learning", "reinforcement-learning", "transformers", "sequence-modeling", "action-tokenization")),
    "rl-robot-learning-ch04-value-learning.mdx": Taxonomy("robotics-embedded", "robot-learning", "study-note", ("robot-learning", "reinforcement-learning", "q-learning", "dqn", "value-functions")),
    "rl-robot-learning-ch01-introduction.mdx": Taxonomy("robotics-embedded", "robot-learning", "study-note", ("robot-learning", "reinforcement-learning", "eth-zurich", "study")),
})

# Register November 5 drafts from their existing frontmatter; keep them private.
POST_TAXONOMY.update({
    "2026-11-05-anode-free-sodium-battery-news.mdx": Taxonomy("finance-industry", "anode-free-sodium-battery", "paper-review", ("frontier-candidate", "sodium-ion-battery", "anode-free-battery", "energy-storage")),
    "2026-11-05-conjugation-regulated-tandem-solar-news.mdx": Taxonomy("finance-industry", "tandem-solar-interface", "paper-review", ("frontier-one", "tandem-photovoltaics", "self-assembled-monolayer", "solar-energy")),
    "2026-11-05-metallomesogen-tandem-solar-news.mdx": Taxonomy("finance-industry", "perovskite-grain-boundary", "paper-review", ("frontier-candidate", "tandem-photovoltaics", "perovskite-stability", "grain-boundary-engineering")),
})

# Register existing November 7 drafts without changing article content.
POST_TAXONOMY.update({
    '2026-11-07-autodna-autonomous-lab-news.mdx': Taxonomy('ai-machine-learning', 'autonomous-laboratory', 'paper-review', ('frontier-one', 'autonomous-lab', 'ai-for-science', 'laboratory-robotics')),
    '2026-11-07-rybrevant-faspro-hnscc-news.mdx': Taxonomy('health-lifestyle', 'head-neck-cancer-treatment', 'research-report', ('frontier-candidate', 'oncology', 'accelerated-approval', 'bispecific-antibody')),
    '2026-11-07-smartwatch-hypertension-screening-news.mdx': Taxonomy('health-lifestyle', 'wearable-hypertension-screening', 'research-report', ('frontier-candidate', 'wearable-health', 'hypertension', 'clinical-ai')),
})

# Register the three existing November 8 private drafts; article bytes and visibility unchanged.
POST_TAXONOMY.update({
    '2026-11-08-angptl3-base-editing-news.mdx': Taxonomy('health-lifestyle', 'in-vivo-base-editing', 'research-report', ('frontier-candidate', 'crispr-base-editing', 'cardiovascular-disease', 'gene-therapy')),
    '2026-11-08-perovskite-led-1000nit-lifetime-news.mdx': Taxonomy('finance-industry', 'perovskite-led-stability', 'paper-review', ('frontier-one', 'perovskite-led', 'display-technology', 'device-stability')),
    '2026-11-08-tfln-optical-memristor-news.mdx': Taxonomy('finance-industry', 'photonic-memristor', 'research-report', ('frontier-candidate', 'photonic-computing', 'lithium-niobate', 'neuromorphic-hardware')),
})

# Register the November 9 posts using their existing frontmatter; retain draft flags.
POST_TAXONOMY.update({
    "2026-11-09-gait-foundation-model-news.mdx": Taxonomy("vision-perception-neuroscience", "gait-foundation-model", "paper-review", ("frontier-one", "gait-analysis", "foundation-model", "digital-biomarker")),
    "2026-11-09-multishap-cross-modal-news.mdx": Taxonomy("ai-machine-learning", "multimodal-interpretability", "paper-review", ("frontier-candidate", "multimodal-ai", "interpretability", "shapley-values")),
    "2026-11-09-redundancy-hopfield-memory-news.mdx": Taxonomy("ai-machine-learning", "associative-memory", "paper-review", ("frontier-candidate", "associative-memory", "information-theory", "hopfield-network")),
})

# Register November 10 drafts from their existing frontmatter; retain draft flags.
POST_TAXONOMY.update({
    "2026-11-10-left-bundle-pacing-av-block-news.mdx": Taxonomy("health-lifestyle", "conduction-system-pacing", "research-report", ("frontier-candidate", "cardiac-pacing", "atrioventricular-block", "randomized-trial")),
    "2026-11-10-retatrutide-knee-osteoarthritis-news.mdx": Taxonomy("health-lifestyle", "knee-osteoarthritis-obesity", "paper-review", ("frontier-one", "obesity", "osteoarthritis", "phase-3-trial")),
    "2026-11-10-semaglutide-hfpef-hemodynamics-news.mdx": Taxonomy("health-lifestyle", "hfpef-hemodynamics", "research-report", ("frontier-candidate", "hfpef", "semaglutide", "hemodynamics")),
})

# Register November 11 drafts using their existing frontmatter; keep draft status unchanged.
POST_TAXONOMY.update({
    "2026-11-11-fe-vofet-reservoir-readout-news.mdx": Taxonomy("finance-industry", "neuromorphic-vision-hardware", "paper-review", ("frontier-candidate", "semiconductor", "neuromorphic-vision", "ferroelectric-transistor")),
    "2026-11-11-pico-x-nanowatt-microcontroller-news.mdx": Taxonomy("finance-industry", "ultra-low-power-microcontroller", "paper-review", ("frontier-candidate", "semiconductor", "ultra-low-power", "fdsoi")),
    "2026-11-11-tsmc-40b-capital-approval-news.mdx": Taxonomy("finance-industry", "semiconductor-capacity-investment", "research-report", ("frontier-one", "semiconductor", "advanced-packaging", "foundry")),
})

POST_TAXONOMY.update({
    "2026-11-12-flexible-tidal-turbine-blades-news.mdx": Taxonomy("finance-industry", "tidal-turbine-load-control", "paper-review", ("frontier-one", "tidal-energy", "turbine-blades", "aeroelasticity")),
    "2026-11-12-four-electron-iodine-battery-news.mdx": Taxonomy("finance-industry", "aqueous-iodine-battery", "paper-review", ("frontier-candidate", "aqueous-battery", "iodine-chemistry", "energy-storage")),
    "2026-11-12-organic-photocatalyst-sheet-news.mdx": Taxonomy("finance-industry", "solar-water-splitting", "paper-review", ("frontier-candidate", "solar-hydrogen", "photocatalyst", "organic-semiconductor")),
})

# Register the existing November 14–16 drafts from their current frontmatter.
# This repairs manifest coverage without changing article bytes or visibility.
POST_TAXONOMY.update({
    "2026-11-14-aluminium-graphite-3v-battery-news.mdx": Taxonomy("finance-industry", "aluminium-graphite-battery", "paper-review", ("frontier-candidate", "energy-storage", "aluminium-battery", "electrolyte")),
    "2026-11-14-perovskite-molecular-anchor-transistor-news.mdx": Taxonomy("finance-industry", "perovskite-transistor", "paper-review", ("frontier-candidate", "semiconductor", "perovskite-transistor", "ion-migration")),
    "2026-11-14-single-crystal-dielectric-2d-cfet-news.mdx": Taxonomy("finance-industry", "two-dimensional-cfet", "paper-review", ("frontier-one", "semiconductor", "two-dimensional-materials", "low-power-logic")),
    "2026-11-15-cervical-pathology-self-supervised-ai-news.mdx": Taxonomy("ai-machine-learning", "pathology-ai", "paper-review", ("frontier-candidate", "medical-ai", "digital-pathology", "self-supervised-learning")),
    "2026-11-15-disordered-rocksalt-li-transport-news.mdx": Taxonomy("finance-industry", "battery-materials", "paper-review", ("frontier-candidate", "battery-materials", "lithium-transport", "machine-learning-potential")),
    "2026-11-15-split-rna-guided-scas9-news.mdx": Taxonomy("health-lifestyle", "molecular-diagnostics", "paper-review", ("frontier-one", "biotechnology", "crispr-diagnostics", "molecular-sensing")),
    "2026-11-16-cue-locality-temporal-shortcuts-news.mdx": Taxonomy("ai-machine-learning", "ai-robustness", "paper-review", ("frontier-one", "machine-learning", "shortcut-learning", "ood-generalization")),
    "2026-11-16-multi-topology-rl-critical-nodes-news.mdx": Taxonomy("ai-machine-learning", "graph-learning", "paper-review", ("frontier-candidate", "reinforcement-learning", "graph-neural-network", "network-science")),
    "2026-11-16-self-supervised-polishing-collision-news.mdx": Taxonomy("robotics-embedded", "robot-safety-ai", "paper-review", ("frontier-candidate", "self-supervised-learning", "industrial-robotics", "collision-detection")),
})

# Register the three NTU Self-Improving lecture installments.
POST_TAXONOMY.update({
    "self-improving-ai-01-overview.mdx": Taxonomy(
        "ai-machine-learning", "self-improving-ai", "study-note",
        ("self-improvement", "self-correction", "reinforcement-learning", "ntu", "study"),
    ),
    "self-improving-ai-02-learning-targets.mdx": Taxonomy(
        "ai-machine-learning", "self-improving-ai", "study-note",
        ("self-improvement", "knowledge-distillation", "self-training", "ntu", "study"),
    ),
    "self-improving-ai-03-self-correction-to-rl.mdx": Taxonomy(
        "ai-machine-learning", "self-improving-ai", "study-note",
        ("self-improvement", "self-correction", "reinforcement-learning", "fine-tuning", "ntu"),
    ),
})

# Register Self-Improving AI lessons 04–05.
POST_TAXONOMY.update({
    "self-improving-ai-04-sparse-rewards-and-shaping.mdx": Taxonomy("ai-machine-learning", "self-improving-ai", "study-note", ("self-improvement", "reinforcement-learning", "reward-shaping", "robotics", "ntu")),
    "self-improving-ai-05-reward-design-to-ai-feedback.mdx": Taxonomy("ai-machine-learning", "self-improving-ai", "study-note", ("self-improvement", "reinforcement-learning", "reward-shaping", "robotics", "ntu")),
})

# Register chapter 06 and repair coverage of existing November 17 drafts.
# Existing NEWS article bytes and draft flags are unchanged.
POST_TAXONOMY.update({
    "self-improving-ai-06-self-evaluation-and-entropy.mdx": Taxonomy("ai-machine-learning", "self-improving-ai", "study-note", ("self-improvement", "self-evaluation", "entropy-minimization", "test-time-adaptation", "ntu")),
    "2026-11-17-cd7-aav-immune-cell-engineering-news.mdx": Taxonomy("health-lifestyle", "cell-gene-therapy", "paper-review", ("frontier-candidate", "gene-delivery", "cell-therapy", "immunoengineering")),
    "2026-11-17-openscientist-biomedical-agentic-ai-news.mdx": Taxonomy("ai-machine-learning", "biomedical-ai", "paper-review", ("frontier-one", "agentic-ai", "biomedical-research", "scientific-discovery")),
    "2026-11-17-superb-seq-crispr-transcriptome-news.mdx": Taxonomy("health-lifestyle", "genome-editing-methods", "paper-review", ("frontier-candidate", "crispr", "single-cell", "functional-genomics")),
})

# Register the transcript-aligned Self-Improving AI chapter 07.
POST_TAXONOMY.update({
    "self-improving-ai-07-unsupervised-rlvr-and-test-time-training.mdx": Taxonomy("ai-machine-learning", "self-improving-ai", "study-note", ("self-improvement", "unsupervised-rlvr", "test-time-training", "perplexity", "ntu")),
})

# Register the transcript-aligned Self-Improving AI chapter 08.
POST_TAXONOMY.update({
    "self-improving-ai-08-entropy-estimation-and-gradients.mdx": Taxonomy("ai-machine-learning", "self-improving-ai", "study-note", ("self-improvement", "entropy-minimization", "policy-gradient", "test-time-adaptation", "ntu")),
    "self-improving-ai-09-entropy-paths-and-self-generated-inputs.mdx": Taxonomy("ai-machine-learning", "self-improving-ai", "study-note", ("self-improvement", "entropy-minimization", "policy-gradient", "synthetic-data", "ntu")),
    "self-improving-ai-10-self-play-and-external-feedback.mdx": Taxonomy("ai-machine-learning", "self-improving-ai", "study-note", ("self-improvement", "self-play", "reinforcement-learning", "synthetic-data", "ntu")),
    "self-improving-ai-11-automated-post-training.mdx": Taxonomy("ai-machine-learning", "self-improving-ai", "study-note", ("self-improvement", "post-training", "llm-agents", "fine-tuning", "ntu")),
    "self-improving-ai-12-weak-to-strong-generalization.mdx": Taxonomy("ai-machine-learning", "self-improving-ai", "study-note", ("self-improvement", "weak-to-strong", "alignment", "automated-research", "ntu")),
    "self-improving-ai-13-agent-harness-and-system-improvement.mdx": Taxonomy("ai-machine-learning", "self-improving-ai", "study-note", ("self-improvement", "ai-agents", "harness", "memory", "ntu")),
    "self-improving-ai-14-proposer-solver-verifier.mdx": Taxonomy("ai-machine-learning", "self-improving-ai", "study-note", ("self-improvement", "self-play", "reinforcement-learning", "verification", "ntu")),
    "self-improving-ai-15-harness-optimization-and-evaluation.mdx": Taxonomy("ai-machine-learning", "self-improving-ai", "study-note", ("self-improvement", "ai-agents", "harness", "evaluation", "ntu")),
    "self-improving-ai-16-prompt-memory-code-evolution.mdx": Taxonomy("ai-machine-learning", "self-improving-ai", "study-note", ("self-improvement", "prompt-optimization", "ai-agents", "memory", "ntu")),
    "self-improving-ai-17-archive-dspy-experience.mdx": Taxonomy("ai-machine-learning", "self-improving-ai", "study-note", ("self-improvement", "ai-agents", "dspy", "retrieval-augmented-generation", "ntu")),
    "self-improving-ai-18-better-together-and-evolving-goals.mdx": Taxonomy("ai-machine-learning", "self-improving-ai", "study-note", ("self-improvement", "ai-agents", "prompt-optimization", "fine-tuning", "ntu")),
    "self-improving-ai-19-test-time-training-and-forgetting.mdx": Taxonomy("ai-machine-learning", "self-improving-ai", "study-note", ("self-improvement", "test-time-training", "test-time-adaptation", "fine-tuning", "ntu")),
    "self-improving-ai-20-retaining-skills-and-improving-the-improver.mdx": Taxonomy("ai-machine-learning", "self-improving-ai", "study-note", ("self-improvement", "ai-agents", "prompt-optimization", "ntu")),
    "self-improving-ai-21-learning-to-improve-the-improver.mdx": Taxonomy("ai-machine-learning", "self-improving-ai", "study-note", ("self-improvement", "ai-agents", "prompt-optimization", "ntu")),
    "self-improving-ai-22-learning-the-parameter-update-rule.mdx": Taxonomy("ai-machine-learning", "self-improving-ai", "study-note", ("self-improvement", "ai-agents", "prompt-optimization", "ntu")),
    "self-improving-ai-23-self-edits-and-meta-learning.mdx": Taxonomy("ai-machine-learning", "self-improving-ai", "study-note", ("self-improvement", "ai-agents", "prompt-optimization", "ntu")),
    "self-improving-ai-24-learning-inside-the-hidden-state.mdx": Taxonomy("ai-machine-learning", "self-improving-ai", "study-note", ("self-improvement", "test-time-training", "memory", "ntu")),
    "self-improving-ai-25-memory-and-intrinsic-motivation.mdx": Taxonomy("ai-machine-learning", "self-improving-ai", "study-note", ("self-improvement", "reinforcement-learning", "memory", "ntu")),
    "self-improving-ai-26-when-the-score-and-the-goal-diverge.mdx": Taxonomy("ai-machine-learning", "self-improving-ai", "study-note", ("self-improvement", "reinforcement-learning", "alignment", "ntu")),
})

# Preserve the existing November 18 candidate's taxonomy and draft visibility.
POST_TAXONOMY.update({
    "2026-11-18-nvidia-fovi-dex-foveated-robot-learning-news.mdx": Taxonomy("robotics-embedded", "foveated-dexterous-manipulation", "research-report", ("frontier-candidate", "physical-ai", "dexterous-manipulation", "robot-learning")),
})

POST_TAXONOMY["ai-consciousness-deep-research-4.md"] = Taxonomy(
    "ai-machine-learning", "ai-consciousness", "research-report",
    ("consciousness", "philosophy-of-mind", "ai-governance", "knowledge-distillation", "ai-lectures-interviews"),
    "ai-consciousness-governance", True, 4,
)

# AI Benchmark series
POST_TAXONOMY.update({
    "ai-benchmark-01-overview.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "llm", "agent")),
    "ai-benchmark-02-metrics.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "statistics", "metrics")),
    "ai-benchmark-03-reliability-and-uncertainty.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "statistics", "reliability")),
    "ai-benchmark-04-evaluation-harness.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "agent", "testing")),
    "ai-benchmark-05-contamination-and-reward-hacking.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "ai-safety", "data-quality")),
    "ai-benchmark-06-composite-indices.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "llm", "metrics")),
    "ai-benchmark-07-mmlu-mmlu-pro-gpqa.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "llm", "metrics")),
    "ai-benchmark-08-math-answer-grading.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "mathematics", "metrics")),
    "ai-benchmark-09-hle-and-hle-diamond.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "reasoning", "metrics")),
    "ai-benchmark-10-arc-agi-rule-induction.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "reasoning", "metrics")),
    "ai-benchmark-11-scientific-reasoning.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "reasoning", "metrics")),
    "ai-benchmark-12-factuality-and-abstention.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "uncertainty", "metrics")),
    "ai-benchmark-13-instruction-following.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "llm", "metrics")),
    "ai-benchmark-14-code-generation.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "agent", "testing")),
    "ai-benchmark-15-swe-bench.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "agent", "testing")),
    "ai-benchmark-16-coding-agent-controls.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "agent", "testing")),
    "ai-benchmark-17-terminal-bench.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "agent", "testing")),
    "ai-benchmark-18-long-running-coding.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "agent", "testing")),
    "ai-benchmark-19-repository-migration.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "agent", "testing")),
    "ai-benchmark-20-gpu-kernel-evaluation.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "agent", "testing")),
    "ai-benchmark-21-autonomous-research.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "agent", "testing")),
    "ai-benchmark-22-search-evidence.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "ai-agents", "metrics")),
    "ai-benchmark-23-tool-calls.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "ai-agents", "metrics")),
    "ai-benchmark-24-stateful-agents.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "ai-agents", "metrics")),
    "ai-benchmark-25-computer-use.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "ai-agents", "metrics")),
    "ai-benchmark-26-professional-work.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "ai-agents", "metrics")),
    "ai-benchmark-27-financial-reasoning.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "ai-agents", "metrics")),
    "ai-benchmark-28-automation-cost.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "ai-agents", "metrics")),
    "ai-benchmark-29-time-horizon.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "ai-agents", "metrics")),
    "ai-benchmark-30-visual-reasoning.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "multimodal", "metrics")),
    "ai-benchmark-31-document-understanding.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "document-ai", "metrics")),
    "ai-benchmark-32-chart-evidence.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "data-visualization", "metrics")),
    "ai-benchmark-33-screen-grounding.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "computer-use", "metrics")),
    "ai-benchmark-34-video-reasoning.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "video-understanding", "metrics")),
    "ai-benchmark-35-long-context.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "long-context", "metrics")),
    "ai-benchmark-36-long-term-memory.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "memory", "metrics")),
    "ai-benchmark-37-cad-and-robotics.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "robotics", "metrics")),
    "ai-benchmark-38-safety-and-refusal.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "agent", "metrics")),
    "ai-benchmark-39-authority-and-utility.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "agent", "metrics")),
    "ai-benchmark-40-personal-harness.mdx": Taxonomy("ai-machine-learning", "ai-benchmark", "study-note", ("ai-benchmark", "model-evaluation", "agent", "metrics")),
})

POST_TAXONOMY["communication-001-internet-and-protocols.mdx"] = Taxonomy(
    "software-engineering-cs", "computer-networks", "study-note",
    ("computer-networks", "internet", "protocols", "robotics"),
)

POST_TAXONOMY["communication-002-network-edge-and-access.mdx"] = Taxonomy(
    "software-engineering-cs", "computer-networks", "study-note",
    ("computer-networks", "internet", "robotics"),
)

POST_TAXONOMY["communication-003-cable-fdm-and-dsl.mdx"] = Taxonomy(
    "software-engineering-cs", "computer-networks", "study-note",
    ("computer-networks", "internet", "robotics"),
)

POST_TAXONOMY["communication-004-access-networks.mdx"] = Taxonomy(
    "software-engineering-cs", "computer-networks", "study-note",
    ("computer-networks", "internet", "robotics"),
)
POST_TAXONOMY["communication-005-packet-transmission-delay.mdx"] = Taxonomy(
    "software-engineering-cs", "computer-networks", "study-note",
    ("computer-networks", "internet", "robotics"),
)

POST_TAXONOMY["communication-006-physical-media-and-packet-switching.mdx"] = Taxonomy(
    "software-engineering-cs", "computer-networks", "study-note",
    ("computer-networks", "internet", "robotics"),
)

POST_TAXONOMY["communication-007-circuit-switching-and-internet-structure.mdx"] = Taxonomy(
    "software-engineering-cs", "computer-networks", "study-note",
    ("computer-networks", "internet", "robotics"),
)

POST_TAXONOMY["communication-008-network-performance.mdx"] = Taxonomy(
    "software-engineering-cs", "computer-networks", "study-note",
    ("computer-networks", "internet", "robotics"),
)

POST_TAXONOMY["communication-009-network-security.mdx"] = Taxonomy(
    "software-engineering-cs", "computer-networks", "study-note",
    ("computer-networks", "internet", "robotics"),
)

POST_TAXONOMY["communication-010-protocol-layering-and-encapsulation.mdx"] = Taxonomy(
    "software-engineering-cs", "computer-networks", "study-note",
    ("computer-networks", "internet", "robotics"),
)
POST_TAXONOMY["communication-011-internet-history-and-observation.mdx"] = Taxonomy(
    "software-engineering-cs", "computer-networks", "study-note",
    ("computer-networks", "internet", "robotics"),
)

# Register the first Stanford CS224W graph-learning installment.
POST_TAXONOMY["graph-neural-networks-01-why-graphs.mdx"] = Taxonomy(
    "ai-machine-learning", "graph-neural-networks", "study-note",
    ("graph-neural-networks", "graph-representation", "stanford", "study"),
)

POST_TAXONOMY["graph-neural-networks-02-graph-representation.mdx"] = Taxonomy(
    "ai-machine-learning", "graph-neural-networks", "study-note",
    ("graph-neural-networks", "graph-representation", "stanford", "study"),
)

POST_TAXONOMY["information-theory-001-why-information-is-logarithmic.mdx"] = Taxonomy(
    "ai-machine-learning", "information-theory", "study-note",
    ("information-theory", "probability", "entropy", "robotics"),
)


POST_TAXONOMY["information-theory-000-what-is-information-theory.mdx"] = POST_TAXONOMY["information-theory-001-why-information-is-logarithmic.mdx"]
POST_TAXONOMY["information-theory-002-entropy-from-axioms-to-average.mdx"] = Taxonomy(
    "ai-machine-learning", "information-theory", "study-note",
    ("information-theory", "entropy", "probability", "source-coding", "robotics"),
)

POST_TAXONOMY["information-theory-003-joint-and-conditional-entropy.mdx"] = Taxonomy(
    "ai-machine-learning", "information-theory", "study-note",
    ("information-theory", "entropy", "probability", "conditional-entropy", "robotics"),
)

POST_TAXONOMY["information-theory-004-chain-rule-and-mutual-information.mdx"] = Taxonomy(
    "ai-machine-learning", "information-theory", "study-note",
    ("information-theory", "entropy", "mutual-information", "chain-rule", "robotics"),
)

POST_TAXONOMY["information-theory-005-conditional-mutual-information-and-kl.mdx"] = Taxonomy(
    "ai-machine-learning", "information-theory", "study-note",
    ("information-theory", "entropy", "mutual-information", "conditional-mutual-information", "robotics"),
)

POST_TAXONOMY["information-theory-006-cross-entropy-kl-chain-rule.mdx"] = Taxonomy(
    "ai-machine-learning", "information-theory", "study-note",
    ("information-theory", "entropy", "cross-entropy", "kl-divergence", "chain-rule"),
)

POST_TAXONOMY["information-theory-007-jensen-log-sum-data-processing.mdx"] = Taxonomy(
    "ai-machine-learning", "information-theory", "study-note",
    ("information-theory", "jensen-inequality", "log-sum-inequality", "kl-divergence", "data-processing"),
)

POST_TAXONOMY["information-theory-008-fano-sufficient-statistics.mdx"] = Taxonomy(
    "ai-machine-learning", "information-theory", "study-note",
    ("information-theory", "data-processing", "fano-inequality", "sufficient-statistics", "entropy"),
)


POST_TAXONOMY["information-theory-009-aep-typical-sets-source-coding.mdx"] = Taxonomy(
    "ai-machine-learning", "information-theory", "study-note",
    ("information-theory", "asymptotic-equipartition", "typical-set", "method-of-types", "source-coding"),
)


POST_TAXONOMY["ontology-004-taxonomies-thesauri-schemas-and-ontologies.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "semantic-web", "knowledge-representation"),
)

POST_TAXONOMY["ontology-005-knowledge-representation-and-databases.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "knowledge-representation", "database"),
)

POST_TAXONOMY["ontology-006-rdf-graphs-and-triples.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "rdf", "semantic-web"),
)

POST_TAXONOMY["ontology-007-iris-literals-and-blank-nodes.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "rdf", "semantic-web"),
)

POST_TAXONOMY["ontology-008-turtle-and-json-ld.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "rdf", "semantic-web"),
)

POST_TAXONOMY["ontology-009-rdfs-classes-properties-and-entailment.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "rdf", "semantic-web"),
)

POST_TAXONOMY["ontology-010-sparql-queries-and-graph-patterns.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "rdf", "semantic-web", "sparql"),
)

POST_TAXONOMY["ontology-011-propositional-and-first-order-logic.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "formal-logic", "knowledge-representation", "datalog"),
)

POST_TAXONOMY["ontology-012-interpretations-models-and-satisfiability.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "formal-logic", "model-theory", "reasoning"),
)

POST_TAXONOMY["ontology-013-description-logic-syntax-and-semantics.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "description-logic", "owl", "formal-logic"),
)

POST_TAXONOMY["ontology-014-open-world-names-and-identity.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "description-logic", "open-world", "owl"),
)

POST_TAXONOMY["ontology-015-tbox-abox-rbox-and-entailment.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "description-logic", "owl", "reasoning"),
)

POST_TAXONOMY["ontology-016-owl2-class-expressions.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "owl", "description-logic", "reasoning"),
)

POST_TAXONOMY["ontology-017-object-and-data-properties.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "owl", "rdf", "data-modeling"),
)

POST_TAXONOMY["ontology-018-equivalence-disjointness-and-cardinality.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "owl", "description-logic", "cardinality"),
)

POST_TAXONOMY["ontology-019-reasoners-consistency-and-classification.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "owl", "description-logic", "reasoning"),
)

POST_TAXONOMY["ontology-020-tableaux-and-owl2-profiles.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "owl", "description-logic", "reasoning"),
)

POST_TAXONOMY["ontology-021-scope-and-competency-questions.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "ontology-engineering", "sparql"),
)

POST_TAXONOMY["ontology-022-protege-and-ontology-reuse.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "ontology-engineering", "protege"),
)

POST_TAXONOMY["ontology-023-bfo-and-upper-ontologies.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "ontology-engineering", "bfo"),
)

POST_TAXONOMY["ontology-024-shacl-data-validation.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "ontology-engineering", "shacl", "rdf"),
)

POST_TAXONOMY["ontology-025-modularization-alignment-and-versions.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "ontology-engineering", "versioning", "owl"),
)

POST_TAXONOMY["ontology-026-evaluation-and-failure-cases.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "ontology-engineering", "evaluation"),
)

POST_TAXONOMY["ontology-027-relational-data-to-rdf.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "relational-data", "rdf", "r2rml"),
)

POST_TAXONOMY["ontology-028-entity-resolution-and-identity.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "entity-resolution", "data-integration"),
)

POST_TAXONOMY["ontology-029-extracting-knowledge-from-text-and-images.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "information-extraction", "scene-graph"),
)

POST_TAXONOMY["ontology-030-triple-stores-and-property-graphs.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "rdf", "property-graph"),
)

POST_TAXONOMY["ontology-031-provenance-time-and-uncertainty.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "provenance", "temporal-data"),
)

POST_TAXONOMY["ontology-032-incremental-updates-and-query-performance.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "incremental-processing", "sparql"),
)

POST_TAXONOMY["ontology-033-knowledge-graph-embeddings-and-link-prediction.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "embeddings", "link-prediction"),
)

POST_TAXONOMY["ontology-034-llm-structured-extraction.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "llm", "json-schema", "information-extraction"),
)

POST_TAXONOMY["ontology-035-ontology-grounded-knowledge-graphs.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "shacl", "data-integration", "llm"),
)

POST_TAXONOMY["ontology-036-graphrag-and-retrieval-pipelines.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "graphrag", "information-retrieval"),
)

POST_TAXONOMY["ontology-037-neuro-symbolic-reasoning.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "reasoning", "neuro-symbolic"),
)

POST_TAXONOMY["ontology-038-evaluating-knowledge-graph-rag.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "evaluation", "graphrag"),
)

POST_TAXONOMY["ontology-039-objects-actions-and-goals.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "ai-agents", "planning"),
)

POST_TAXONOMY["ontology-040-tool-schemas-and-action-contracts.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "ai-agents", "mcp", "json-schema"),
)

POST_TAXONOMY["ontology-041-planning-preconditions-and-effects.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "ai-agents", "planning"),
)

POST_TAXONOMY["ontology-042-authorization-validation-and-failures.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "ai-agents", "authorization"),
)

POST_TAXONOMY["ontology-043-agent-workflows-and-traces.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "ai-agents", "observability", "open-telemetry"),
)

POST_TAXONOMY["ontology-044-palantir-operational-ontology.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "operational-ontology", "palantir"),
)

POST_TAXONOMY["ontology-045-digital-twins-and-smart-manufacturing.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "digital-twin", "manufacturing"),
)

POST_TAXONOMY["ontology-046-scene-graphs-and-object-detection.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "scene-graph", "computer-vision"),
)

POST_TAXONOMY["ontology-047-sensor-observations-and-temporal-knowledge.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "sensors", "sosa", "temporal-data"),
)

POST_TAXONOMY["ontology-048-human-robot-interaction-safety-boundaries.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "robotics", "human-robot-interaction", "safety"),
)

POST_TAXONOMY["ontology-049-capstone-requirements-and-competency-questions.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "capstone", "open-source", "github"),
)

POST_TAXONOMY["ontology-050-capstone-graph-and-reasoning.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "capstone", "rdflib", "reasoning"),
)

POST_TAXONOMY["ontology-051-capstone-agent-validation-and-evaluation.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "capstone", "ai-agents", "validation"),
)

POST_TAXONOMY["ontology-052-capstone-reproducible-experiments-and-future-research.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "capstone", "reproducibility", "evaluation"),
)

POST_TAXONOMY["ontology-003-properties-and-relations.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "semantic-web", "knowledge-representation", "robotics"),
)

POST_TAXONOMY["ontology-002-classes-and-individuals.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "semantic-web", "knowledge-representation", "robotics"),
)

POST_TAXONOMY["ontology-001-what-is-ontology.mdx"] = Taxonomy(
    "ai-machine-learning", "ontology", "study-note",
    ("ontology", "knowledge-graph", "semantic-web", "knowledge-representation", "robotics"),
)

POST_TAXONOMY["information-theory-010-markov-sources-entropy-rate.mdx"] = Taxonomy(
    "ai-machine-learning", "information-theory", "study-note",
    ("information-theory", "markov-chain", "entropy-rate", "stationary-process", "source-coding"),
)


POST_TAXONOMY["information-theory-011-hidden-markov-stationary-ergodic-aep.mdx"] = Taxonomy(
    "ai-machine-learning", "information-theory", "study-note",
    ("information-theory", "hidden-markov-process", "stationary-ergodic", "asymptotic-equipartition", "lossless-compression"),
)


POST_TAXONOMY["information-theory-012-kraft-mcmillan-and-optimal-codes.mdx"] = Taxonomy(
    "ai-machine-learning", "information-theory", "study-note",
    ("information-theory", "lossless-compression", "prefix-codes", "kraft-mcmillan", "shannon-coding"),
)
POST_TAXONOMY["communication-012-sockets.mdx"] = POST_TAXONOMY["communication-011-internet-history-and-observation.mdx"]
POST_TAXONOMY["graph-neural-networks-03-prediction.mdx"] = POST_TAXONOMY["graph-neural-networks-02-graph-representation.mdx"]
POST_TAXONOMY["soc-01-fifo.mdx"] = POST_TAXONOMY["2026-09-28-soc-00-system-map.mdx"]
POST_TAXONOMY["information-theory-013-huffman.mdx"] = Taxonomy(
    "ai-machine-learning", "information-theory", "study-note",
    ("information-theory", "lossless-compression", "prefix-codes", "shannon-coding"),
)
POST_TAXONOMY["communication-013-http.mdx"] = POST_TAXONOMY["communication-012-sockets.mdx"]
POST_TAXONOMY["communication-014-cookies.mdx"] = POST_TAXONOMY["communication-013-http.mdx"]
POST_TAXONOMY["communication-015-cache.mdx"] = POST_TAXONOMY["communication-013-http.mdx"]
POST_TAXONOMY["communication-016-http-versions.mdx"] = POST_TAXONOMY["communication-013-http.mdx"]
POST_TAXONOMY["communication-017-email.mdx"] = POST_TAXONOMY["communication-013-http.mdx"]
POST_TAXONOMY["information-theory-014-ary-huffman.mdx"] = POST_TAXONOMY["information-theory-013-huffman.mdx"]
POST_TAXONOMY["information-theory-015-sfe.mdx"] = POST_TAXONOMY["information-theory-014-ary-huffman.mdx"]
POST_TAXONOMY["graph-neural-networks-04-graph-structure.mdx"] = POST_TAXONOMY["graph-neural-networks-03-prediction.mdx"]
POST_TAXONOMY["soc-02-ring-buffer.mdx"] = POST_TAXONOMY["soc-01-fifo.mdx"]
POST_TAXONOMY["soc-03-clock-edge.mdx"] = POST_TAXONOMY["soc-02-ring-buffer.mdx"]
POST_TAXONOMY["graph-neural-networks-05-walks-and-embeddings.mdx"] = POST_TAXONOMY["graph-neural-networks-04-graph-structure.mdx"]
POST_TAXONOMY["communication-018-dns-hierarchy.mdx"] = POST_TAXONOMY["communication-013-http.mdx"]
POST_TAXONOMY["communication-019-dns-records.mdx"] = POST_TAXONOMY["communication-013-http.mdx"]
POST_TAXONOMY["communication-020-streaming.mdx"] = POST_TAXONOMY["communication-013-http.mdx"]
POST_TAXONOMY["communication-021-udp-tcp.mdx"] = POST_TAXONOMY["communication-013-http.mdx"]
POST_TAXONOMY["communication-022-timeout.mdx"] = POST_TAXONOMY["communication-013-http.mdx"]
POST_TAXONOMY["information-theory-016-arithmetic.mdx"] = POST_TAXONOMY["information-theory-015-sfe.mdx"]
POST_TAXONOMY["information-theory-017-ans.mdx"] = POST_TAXONOMY["information-theory-015-sfe.mdx"]
POST_TAXONOMY["graph-neural-networks-06-linear-algebra.mdx"] = POST_TAXONOMY["graph-neural-networks-05-walks-and-embeddings.mdx"]
POST_TAXONOMY["soc-04-irq.mdx"] = POST_TAXONOMY["soc-03-clock-edge.mdx"]
POST_TAXONOMY["communication-023-transport.mdx"] = POST_TAXONOMY["communication-022-timeout.mdx"]
POST_TAXONOMY["information-theory-018-tunstall.mdx"] = POST_TAXONOMY["information-theory-017-ans.mdx"]
POST_TAXONOMY["information-theory-019-elias.mdx"] = POST_TAXONOMY["information-theory-017-ans.mdx"]
POST_TAXONOMY["information-theory-020-recency.mdx"] = POST_TAXONOMY["information-theory-017-ans.mdx"]
POST_TAXONOMY["information-theory-021-blocks.mdx"] = POST_TAXONOMY["information-theory-017-ans.mdx"]
POST_TAXONOMY["information-theory-022-budget.mdx"] = POST_TAXONOMY["information-theory-017-ans.mdx"]
POST_TAXONOMY["information-theory-023-gzip.mdx"] = POST_TAXONOMY["information-theory-017-ans.mdx"]
POST_TAXONOMY["information-theory-029-context-tree-weighting.mdx"] = POST_TAXONOMY["information-theory-017-ans.mdx"]
POST_TAXONOMY["information-theory-030-individual-sequences.mdx"] = POST_TAXONOMY["information-theory-017-ans.mdx"]
POST_TAXONOMY["information-theory-031-compression-distance.mdx"] = POST_TAXONOMY["information-theory-017-ans.mdx"]
POST_TAXONOMY["information-theory-032-log-loss-kelly.mdx"] = POST_TAXONOMY["information-theory-017-ans.mdx"]
POST_TAXONOMY["information-theory-033-channel-code.mdx"] = Taxonomy(
    "ai-machine-learning",
    "information-theory",
    "study-note",
    ("information-theory", "channel-coding", "channel-capacity", "error-probability"),
)
POST_TAXONOMY["information-theory-034-capacity.mdx"] = POST_TAXONOMY["information-theory-033-channel-code.mdx"]
POST_TAXONOMY["information-theory-035-random-coding.mdx"] = POST_TAXONOMY["information-theory-033-channel-code.mdx"]
POST_TAXONOMY["information-theory-036-converse.mdx"] = POST_TAXONOMY["information-theory-033-channel-code.mdx"]
POST_TAXONOMY["information-theory-037-information-density.mdx"] = POST_TAXONOMY["information-theory-033-channel-code.mdx"]
POST_TAXONOMY["information-theory-038-finite-blocklength.mdx"] = POST_TAXONOMY["information-theory-033-channel-code.mdx"]
POST_TAXONOMY["information-theory-039-feedback.mdx"] = POST_TAXONOMY["information-theory-033-channel-code.mdx"]
POST_TAXONOMY["information-theory-040-zero-error.mdx"] = POST_TAXONOMY["information-theory-033-channel-code.mdx"]
POST_TAXONOMY["information-theory-041-mismatched-channel.mdx"] = POST_TAXONOMY["information-theory-033-channel-code.mdx"]
POST_TAXONOMY["information-theory-042-source-channel-separation.mdx"] = POST_TAXONOMY["information-theory-033-channel-code.mdx"]
POST_TAXONOMY["information-theory-043-error-exponent-urllc.mdx"] = POST_TAXONOMY["information-theory-033-channel-code.mdx"]
POST_TAXONOMY["information-theory-044-hamming-distance.mdx"] = Taxonomy(
    "ai-machine-learning",
    "information-theory",
    "study-note",
    ("information-theory", "channel-coding", "error-correction", "error-probability"),
)
POST_TAXONOMY["information-theory-045-hamming-code.mdx"] = POST_TAXONOMY["information-theory-044-hamming-distance.mdx"]
POST_TAXONOMY["information-theory-046-reed-solomon.mdx"] = POST_TAXONOMY["information-theory-044-hamming-distance.mdx"]
POST_TAXONOMY["information-theory-047-viterbi.mdx"] = POST_TAXONOMY["information-theory-044-hamming-distance.mdx"]
POST_TAXONOMY["information-theory-048-bcjr.mdx"] = POST_TAXONOMY["information-theory-044-hamming-distance.mdx"]
POST_TAXONOMY["information-theory-049-turbo-code.mdx"] = POST_TAXONOMY["information-theory-044-hamming-distance.mdx"]
POST_TAXONOMY["information-theory-050-ldpc.mdx"] = POST_TAXONOMY["information-theory-044-hamming-distance.mdx"]
POST_TAXONOMY["information-theory-051-polar-code.mdx"] = POST_TAXONOMY["information-theory-044-hamming-distance.mdx"]
POST_TAXONOMY["information-theory-052-spatial-coupling.mdx"] = POST_TAXONOMY["information-theory-044-hamming-distance.mdx"]
POST_TAXONOMY["information-theory-053-concatenation-list-local.mdx"] = POST_TAXONOMY["information-theory-044-hamming-distance.mdx"]
POST_TAXONOMY["information-theory-054-crc-arq-fec.mdx"] = POST_TAXONOMY["information-theory-044-hamming-distance.mdx"]
POST_TAXONOMY["information-theory-055-gaussian-channel.mdx"] = Taxonomy(
    "ai-machine-learning",
    "information-theory",
    "study-note",
    ("information-theory", "channel-capacity", "gaussian-channel"),
)
POST_TAXONOMY["information-theory-056-real-complex-capacity.mdx"] = POST_TAXONOMY["information-theory-055-gaussian-channel.mdx"]
POST_TAXONOMY["information-theory-057-bandwidth-sampling.mdx"] = POST_TAXONOMY["information-theory-055-gaussian-channel.mdx"]
POST_TAXONOMY["information-theory-058-water-filling.mdx"] = POST_TAXONOMY["information-theory-055-gaussian-channel.mdx"]
POST_TAXONOMY["information-theory-059-isi-ofdm.mdx"] = POST_TAXONOMY["information-theory-055-gaussian-channel.mdx"]
POST_TAXONOMY["information-theory-060-mimo.mdx"] = POST_TAXONOMY["information-theory-055-gaussian-channel.mdx"]
POST_TAXONOMY["information-theory-061-fading-csi.mdx"] = POST_TAXONOMY["information-theory-055-gaussian-channel.mdx"]
POST_TAXONOMY["information-theory-062-outage-capacity.mdx"] = POST_TAXONOMY["information-theory-055-gaussian-channel.mdx"]
POST_TAXONOMY["information-theory-063-peak-power.mdx"] = POST_TAXONOMY["information-theory-055-gaussian-channel.mdx"]
POST_TAXONOMY["information-theory-064-energy-per-bit.mdx"] = POST_TAXONOMY["information-theory-055-gaussian-channel.mdx"]
POST_TAXONOMY["information-theory-065-interference.mdx"] = POST_TAXONOMY["information-theory-055-gaussian-channel.mdx"]
POST_TAXONOMY["information-theory-066-rate-distortion.mdx"] = Taxonomy(
    "ai-machine-learning",
    "information-theory",
    "study-note",
    ("information-theory", "source-coding", "rate-distortion", "quantization"),
)
POST_TAXONOMY["information-theory-067-rd-convexity-lagrangian.mdx"] = POST_TAXONOMY["information-theory-066-rate-distortion.mdx"]
POST_TAXONOMY["information-theory-068-binary-rate-distortion.mdx"] = POST_TAXONOMY["information-theory-066-rate-distortion.mdx"]
POST_TAXONOMY["information-theory-069-gaussian-rate-distortion.mdx"] = POST_TAXONOMY["information-theory-066-rate-distortion.mdx"]
POST_TAXONOMY["information-theory-070-rate-distortion-theorem.mdx"] = POST_TAXONOMY["information-theory-066-rate-distortion.mdx"]
POST_TAXONOMY["information-theory-071-blahut-arimoto-rd.mdx"] = POST_TAXONOMY["information-theory-066-rate-distortion.mdx"]
POST_TAXONOMY["information-theory-072-lloyd-max-quantizer.mdx"] = POST_TAXONOMY["information-theory-066-rate-distortion.mdx"]
POST_TAXONOMY["information-theory-073-six-db-per-bit.mdx"] = POST_TAXONOMY["information-theory-066-rate-distortion.mdx"]
POST_TAXONOMY["information-theory-074-dither.mdx"] = POST_TAXONOMY["information-theory-066-rate-distortion.mdx"]
POST_TAXONOMY["information-theory-075-vector-lattice-quantization.mdx"] = POST_TAXONOMY["information-theory-066-rate-distortion.mdx"]
POST_TAXONOMY["information-theory-076-reverse-water-filling.mdx"] = POST_TAXONOMY["information-theory-066-rate-distortion.mdx"]
POST_TAXONOMY["information-theory-077-successive-refinement-multiple-descriptions.mdx"] = POST_TAXONOMY["information-theory-066-rate-distortion.mdx"]
POST_TAXONOMY["information-theory-078-finite-length-lossy.mdx"] = POST_TAXONOMY["information-theory-066-rate-distortion.mdx"]
POST_TAXONOMY["information-theory-079-joint-source-channel-task.mdx"] = POST_TAXONOMY["information-theory-066-rate-distortion.mdx"]
POST_TAXONOMY["information-theory-080-slepian-wolf.mdx"] = Taxonomy(
    "ai-machine-learning",
    "information-theory",
    "study-note",
    ("information-theory", "network-information-theory"),
)
POST_TAXONOMY["information-theory-081-wyner-ziv.mdx"] = POST_TAXONOMY["information-theory-080-slepian-wolf.mdx"]
POST_TAXONOMY["information-theory-082-helper-common-information.mdx"] = POST_TAXONOMY["information-theory-080-slepian-wolf.mdx"]
POST_TAXONOMY["information-theory-083-multiple-access.mdx"] = POST_TAXONOMY["information-theory-080-slepian-wolf.mdx"]
POST_TAXONOMY["information-theory-084-broadcast-superposition.mdx"] = POST_TAXONOMY["information-theory-080-slepian-wolf.mdx"]
POST_TAXONOMY["information-theory-085-interference-han-kobayashi.mdx"] = POST_TAXONOMY["information-theory-080-slepian-wolf.mdx"]
POST_TAXONOMY["information-theory-086-relay-cut-set.mdx"] = POST_TAXONOMY["information-theory-080-slepian-wolf.mdx"]
POST_TAXONOMY["information-theory-087-dirty-paper.mdx"] = POST_TAXONOMY["information-theory-080-slepian-wolf.mdx"]
POST_TAXONOMY["information-theory-088-network-coding.mdx"] = POST_TAXONOMY["information-theory-080-slepian-wolf.mdx"]
POST_TAXONOMY["information-theory-089-ceo-problem.mdx"] = POST_TAXONOMY["information-theory-080-slepian-wolf.mdx"]
POST_TAXONOMY["information-theory-090-separation-limits.mdx"] = POST_TAXONOMY["information-theory-080-slepian-wolf.mdx"]
POST_TAXONOMY["information-theory-091-distributed-hypothesis-testing.mdx"] = POST_TAXONOMY["information-theory-080-slepian-wolf.mdx"]
POST_TAXONOMY["information-theory-092-unsourced-random-access.mdx"] = POST_TAXONOMY["information-theory-080-slepian-wolf.mdx"]
POST_TAXONOMY["information-theory-093-one-time-pad.mdx"] = Taxonomy(
    "ai-machine-learning",
    "information-theory",
    "study-note",
    ("information-theory", "privacy-secrecy"),
)
POST_TAXONOMY["information-theory-094-secrecy-definitions.mdx"] = POST_TAXONOMY["information-theory-093-one-time-pad.mdx"]
POST_TAXONOMY["information-theory-095-wiretap-soft-covering.mdx"] = POST_TAXONOMY["information-theory-093-one-time-pad.mdx"]
POST_TAXONOMY["information-theory-096-secret-key-agreement.mdx"] = POST_TAXONOMY["information-theory-093-one-time-pad.mdx"]
POST_TAXONOMY["information-theory-097-min-entropy-guessing.mdx"] = POST_TAXONOMY["information-theory-093-one-time-pad.mdx"]
POST_TAXONOMY["information-theory-098-randomness-extractor.mdx"] = POST_TAXONOMY["information-theory-093-one-time-pad.mdx"]
POST_TAXONOMY["information-theory-099-computational-entropy.mdx"] = POST_TAXONOMY["information-theory-093-one-time-pad.mdx"]
POST_TAXONOMY["information-theory-100-differential-privacy.mdx"] = POST_TAXONOMY["information-theory-093-one-time-pad.mdx"]
POST_TAXONOMY["information-theory-101-local-differential-privacy.mdx"] = POST_TAXONOMY["information-theory-093-one-time-pad.mdx"]
POST_TAXONOMY["information-theory-102-renyi-differential-privacy.mdx"] = POST_TAXONOMY["information-theory-093-one-time-pad.mdx"]
POST_TAXONOMY["information-theory-103-membership-inference-leakage.mdx"] = POST_TAXONOMY["information-theory-093-one-time-pad.mdx"]
POST_TAXONOMY["information-theory-104-privacy-funnel.mdx"] = POST_TAXONOMY["information-theory-093-one-time-pad.mdx"]
POST_TAXONOMY["information-theory-105-hypothesis-testing-roc.mdx"] = Taxonomy(
    "ai-machine-learning",
    "information-theory",
    "study-note",
    ("information-theory", "statistical-decision"),
)
POST_TAXONOMY["information-theory-106-stein-chernoff-exponents.mdx"] = POST_TAXONOMY["information-theory-105-hypothesis-testing-roc.mdx"]
POST_TAXONOMY["information-theory-107-sequential-probability-ratio-test.mdx"] = POST_TAXONOMY["information-theory-105-hypothesis-testing-roc.mdx"]
POST_TAXONOMY["information-theory-108-sufficiency-blackwell.mdx"] = POST_TAXONOMY["information-theory-105-hypothesis-testing-roc.mdx"]
POST_TAXONOMY["information-theory-109-bayes-minimax-risk.mdx"] = POST_TAXONOMY["information-theory-105-hypothesis-testing-roc.mdx"]
POST_TAXONOMY["information-theory-110-le-cam-assouad.mdx"] = POST_TAXONOMY["information-theory-105-hypothesis-testing-roc.mdx"]
POST_TAXONOMY["information-theory-111-fano-packing-metric-entropy.mdx"] = POST_TAXONOMY["information-theory-105-hypothesis-testing-roc.mdx"]
POST_TAXONOMY["information-theory-112-cramer-rao-van-trees.mdx"] = POST_TAXONOMY["information-theory-105-hypothesis-testing-roc.mdx"]
POST_TAXONOMY["information-theory-113-high-dimensional-nonparametric-rates.mdx"] = POST_TAXONOMY["information-theory-105-hypothesis-testing-roc.mdx"]
POST_TAXONOMY["information-theory-114-distributed-estimation-communication.mdx"] = POST_TAXONOMY["information-theory-105-hypothesis-testing-roc.mdx"]
POST_TAXONOMY["information-theory-115-proper-scoring-rules.mdx"] = POST_TAXONOMY["information-theory-105-hypothesis-testing-roc.mdx"]
POST_TAXONOMY["information-theory-116-calibration-refinement.mdx"] = POST_TAXONOMY["information-theory-105-hypothesis-testing-roc.mdx"]
POST_TAXONOMY["information-theory-117-robust-testing-misspecification.mdx"] = POST_TAXONOMY["information-theory-105-hypothesis-testing-roc.mdx"]
POST_TAXONOMY["information-theory-118-erm-generalization-gap.mdx"] = Taxonomy(
    "ai-machine-learning",
    "information-theory",
    "study-note",
    ("information-theory", "learning-theory"),
)
POST_TAXONOMY["information-theory-119-mutual-information-generalization.mdx"] = POST_TAXONOMY["information-theory-118-erm-generalization-gap.mdx"]
POST_TAXONOMY["information-theory-120-conditional-mutual-information-cmi.mdx"] = POST_TAXONOMY["information-theory-118-erm-generalization-gap.mdx"]
POST_TAXONOMY["information-theory-121-pac-bayes.mdx"] = POST_TAXONOMY["information-theory-118-erm-generalization-gap.mdx"]
POST_TAXONOMY["information-theory-122-unbounded-loss-subgaussian.mdx"] = POST_TAXONOMY["information-theory-118-erm-generalization-gap.mdx"]
POST_TAXONOMY["information-theory-123-algorithmic-stability.mdx"] = POST_TAXONOMY["information-theory-118-erm-generalization-gap.mdx"]
POST_TAXONOMY["information-theory-124-adaptive-data-analysis-holdout.mdx"] = POST_TAXONOMY["information-theory-118-erm-generalization-gap.mdx"]
POST_TAXONOMY["information-theory-125-online-learning-multiplicative-weights.mdx"] = POST_TAXONOMY["information-theory-118-erm-generalization-gap.mdx"]
POST_TAXONOMY["information-theory-126-information-ratio-bandits.mdx"] = POST_TAXONOMY["information-theory-118-erm-generalization-gap.mdx"]
POST_TAXONOMY["information-theory-127-compression-generalization.mdx"] = POST_TAXONOMY["information-theory-118-erm-generalization-gap.mdx"]
POST_TAXONOMY["information-theory-128-distribution-shift-dro.mdx"] = POST_TAXONOMY["information-theory-118-erm-generalization-gap.mdx"]
POST_TAXONOMY["information-theory-129-vacuous-bounds.mdx"] = POST_TAXONOMY["information-theory-118-erm-generalization-gap.mdx"]
POST_TAXONOMY["information-theory-130-information-bottleneck.mdx"] = Taxonomy(
    "ai-machine-learning",
    "information-theory",
    "study-note",
    ("information-theory", "representation-learning"),
)
POST_TAXONOMY["information-theory-131-gaussian-information-bottleneck.mdx"] = POST_TAXONOMY["information-theory-130-information-bottleneck.mdx"]
POST_TAXONOMY["information-theory-132-variational-bottleneck-estimation.mdx"] = POST_TAXONOMY["information-theory-130-information-bottleneck.mdx"]
POST_TAXONOMY["information-theory-133-elbo-variational-inference.mdx"] = POST_TAXONOMY["information-theory-130-information-bottleneck.mdx"]
POST_TAXONOMY["information-theory-134-vae-bits-back.mdx"] = POST_TAXONOMY["information-theory-130-information-bottleneck.mdx"]
POST_TAXONOMY["information-theory-135-infonce.mdx"] = POST_TAXONOMY["information-theory-130-information-bottleneck.mdx"]
POST_TAXONOMY["information-theory-136-contrastive-negatives-batch-limits.mdx"] = POST_TAXONOMY["information-theory-130-information-bottleneck.mdx"]
POST_TAXONOMY["information-theory-137-f-divergence-gan.mdx"] = POST_TAXONOMY["information-theory-130-information-bottleneck.mdx"]
POST_TAXONOMY["information-theory-138-normalizing-flows.mdx"] = POST_TAXONOMY["information-theory-130-information-bottleneck.mdx"]
POST_TAXONOMY["information-theory-139-diffusion-i-mmse.mdx"] = POST_TAXONOMY["information-theory-130-information-bottleneck.mdx"]
POST_TAXONOMY["information-theory-140-representation-geometry-usable-information.mdx"] = POST_TAXONOMY["information-theory-130-information-bottleneck.mdx"]
POST_TAXONOMY["information-theory-141-graph-multimodal-information.mdx"] = POST_TAXONOMY["information-theory-130-information-bottleneck.mdx"]
POST_TAXONOMY["information-theory-142-autoregressive-cross-entropy.mdx"] = Taxonomy(
    "ai-machine-learning",
    "information-theory",
    "study-note",
    ("information-theory", "llm"),
)
POST_TAXONOMY["information-theory-143-perplexity-bits-per-byte.mdx"] = POST_TAXONOMY["information-theory-142-autoregressive-cross-entropy.mdx"]
POST_TAXONOMY["information-theory-144-language-model-compression.mdx"] = POST_TAXONOMY["information-theory-142-autoregressive-cross-entropy.mdx"]
POST_TAXONOMY["information-theory-145-bpe-unigram-byte-tokenization.mdx"] = POST_TAXONOMY["information-theory-142-autoregressive-cross-entropy.mdx"]
POST_TAXONOMY["information-theory-146-context-length-compression.mdx"] = POST_TAXONOMY["information-theory-142-autoregressive-cross-entropy.mdx"]
POST_TAXONOMY["information-theory-147-text-and-signal-tokenization.mdx"] = POST_TAXONOMY["information-theory-142-autoregressive-cross-entropy.mdx"]
POST_TAXONOMY["information-theory-148-vq-vae-straight-through.mdx"] = POST_TAXONOMY["information-theory-142-autoregressive-cross-entropy.mdx"]
POST_TAXONOMY["information-theory-149-fsq-codebook-collapse.mdx"] = POST_TAXONOMY["information-theory-142-autoregressive-cross-entropy.mdx"]
POST_TAXONOMY["information-theory-150-hessian-weighted-quantization.mdx"] = POST_TAXONOMY["information-theory-142-autoregressive-cross-entropy.mdx"]
POST_TAXONOMY["information-theory-151-gptq-ldlq-rotation.mdx"] = POST_TAXONOMY["information-theory-142-autoregressive-cross-entropy.mdx"]
POST_TAXONOMY["information-theory-152-quantized-matrix-multiplication.mdx"] = POST_TAXONOMY["information-theory-142-autoregressive-cross-entropy.mdx"]
POST_TAXONOMY["information-theory-153-fp4-mxfp4-block-scaling.mdx"] = POST_TAXONOMY["information-theory-142-autoregressive-cross-entropy.mdx"]
POST_TAXONOMY["information-theory-154-kv-cache-quantization.mdx"] = POST_TAXONOMY["information-theory-142-autoregressive-cross-entropy.mdx"]
POST_TAXONOMY["information-theory-155-low-bit-theory-check.mdx"] = POST_TAXONOMY["information-theory-142-autoregressive-cross-entropy.mdx"]
POST_TAXONOMY["information-theory-156-transform-coding.mdx"] = Taxonomy(
    "ai-machine-learning",
    "information-theory",
    "study-note",
    ("information-theory", "source-coding", "rate-distortion"),
)
POST_TAXONOMY["information-theory-157-predictive-motion-compensation.mdx"] = POST_TAXONOMY["information-theory-156-transform-coding.mdx"]
POST_TAXONOMY["information-theory-158-hyperprior-context-entropy-model.mdx"] = POST_TAXONOMY["information-theory-156-transform-coding.mdx"]
POST_TAXONOMY["information-theory-159-learned-compression-rate-distortion.mdx"] = POST_TAXONOMY["information-theory-156-transform-coding.mdx"]
POST_TAXONOMY["information-theory-160-neural-audio-video-codec-latency.mdx"] = POST_TAXONOMY["information-theory-156-transform-coding.mdx"]
POST_TAXONOMY["information-theory-161-rate-distortion-perception.mdx"] = POST_TAXONOMY["information-theory-156-transform-coding.mdx"]
POST_TAXONOMY["information-theory-162-task-aware-semantic-compression.mdx"] = POST_TAXONOMY["information-theory-156-transform-coding.mdx"]
POST_TAXONOMY["information-theory-163-mutual-information-image-registration.mdx"] = Taxonomy(
    "ai-machine-learning",
    "information-theory",
    "study-note",
    ("information-theory", "computer-vision"),
)
POST_TAXONOMY["information-theory-164-mutual-information-sampling-interpolation.mdx"] = POST_TAXONOMY["information-theory-163-mutual-information-image-registration.mdx"]
POST_TAXONOMY["information-theory-165-feature-compression-split-inference.mdx"] = POST_TAXONOMY["information-theory-156-transform-coding.mdx"]
POST_TAXONOMY["information-theory-166-video-bitstream-loss-gop.mdx"] = POST_TAXONOMY["information-theory-156-transform-coding.mdx"]
POST_TAXONOMY["information-theory-167-compression-benchmark-bd-rate.mdx"] = POST_TAXONOMY["information-theory-156-transform-coding.mdx"]
POST_TAXONOMY["information-theory-168-gaussian-fusion-information-filter.mdx"] = Taxonomy(
    "ai-machine-learning",
    "information-theory",
    "study-note",
    ("information-theory", "robotics", "uncertainty"),
)
POST_TAXONOMY["information-theory-169-correlated-sensors-covariance-intersection.mdx"] = POST_TAXONOMY["information-theory-168-gaussian-fusion-information-filter.mdx"]
POST_TAXONOMY["information-theory-170-expected-information-gain-bayesian-design.mdx"] = POST_TAXONOMY["information-theory-168-gaussian-fusion-information-filter.mdx"]
POST_TAXONOMY["information-theory-171-d-a-e-optimal-design.mdx"] = POST_TAXONOMY["information-theory-168-gaussian-fusion-information-filter.mdx"]
POST_TAXONOMY["information-theory-024-universal.mdx"] = POST_TAXONOMY["information-theory-017-ans.mdx"]
POST_TAXONOMY["information-theory-025-kt.mdx"] = POST_TAXONOMY["information-theory-017-ans.mdx"]
POST_TAXONOMY["information-theory-026-nml.mdx"] = POST_TAXONOMY["information-theory-017-ans.mdx"]
POST_TAXONOMY["information-theory-027-mdl.mdx"] = POST_TAXONOMY["information-theory-017-ans.mdx"]
POST_TAXONOMY["information-theory-028-lempel-ziv.mdx"] = POST_TAXONOMY["information-theory-017-ans.mdx"]
POST_TAXONOMY["graph-neural-networks-07-laplacian.mdx"] = POST_TAXONOMY["graph-neural-networks-06-linear-algebra.mdx"]
for graph_lesson in (
    "graph-neural-networks-08-graph-fourier.mdx",
    "graph-neural-networks-09-spectral-filtering.mdx",
    "graph-neural-networks-10-polynomial-locality.mdx",
    "graph-neural-networks-11-stability-transfer.mdx",
    "graph-neural-networks-12-early-to-spectral.mdx",
    "graph-neural-networks-13-chebnet.mdx",
    "graph-neural-networks-14-gcn-derivation.mdx",
    "graph-neural-networks-15-gcn-normalization.mdx",
    "graph-neural-networks-16-gcn-training.mdx",
    "graph-neural-networks-17-gcn-implementation.mdx",
    "graph-neural-networks-18-message-passing.mdx",
    "graph-neural-networks-19-graphsage.mdx",
    "graph-neural-networks-20-gat.mdx",
    "graph-neural-networks-21-gin.mdx",
    "graph-neural-networks-22-edges-direction-global.mdx",
    "graph-neural-networks-23-graph-pooling.mdx",
    "graph-neural-networks-24-wl-test.mdx",
    "graph-neural-networks-25-position-subgraph-higher-order.mdx",
    "graph-neural-networks-26-oversmoothing.mdx",
    "graph-neural-networks-27-oversquashing-rewiring.mdx",
    "graph-neural-networks-28-homophily-heterophily.mdx",
    "graph-neural-networks-29-fair-comparison.mdx",
    "graph-neural-networks-30-symmetry-equivariance.mdx",
    "graph-neural-networks-31-egnn.mdx",
    "graph-neural-networks-32-st-gcn.mdx",
    "graph-neural-networks-33-neural-relational-inference.mdx",
    "graph-neural-networks-34-physics-simulation.mdx",
    "graph-neural-networks-35-missing-noise-shift.mdx",
    "graph-neural-networks-36-graph-transformer.mdx",
    "graph-neural-networks-37-graphormer-san.mdx",
    "graph-neural-networks-38-sat-tokengt.mdx",
    "graph-neural-networks-39-graphgps.mdx",
    "graph-neural-networks-40-long-range-scalability.mdx",
    "graph-neural-networks-41-heterogeneous-rgcn.mdx",
    "graph-neural-networks-42-knowledge-graph-completion.mdx",
    "graph-neural-networks-43-recommendation-lightgcn.mdx",
    "graph-neural-networks-44-graph-self-supervision.mdx",
    "graph-neural-networks-45-graph-generation-diffusion.mdx",
    "graph-neural-networks-46-graph-foundation-models.mdx",
    "graph-neural-networks-47-prodigy-in-context.mdx",
    "graph-neural-networks-48-relational-deep-learning.mdx",
    "graph-neural-networks-49-graphrag.mdx",
    "graph-neural-networks-50-reproducible-graph-research.mdx",
):
    POST_TAXONOMY[graph_lesson] = Taxonomy(
        "ai-machine-learning", "graph-neural-networks", "study-note",
        ("graph-neural-networks", "graph-representation", "graph-signal-processing", "study"),
    )
POST_TAXONOMY["soc-05-acknowledge.mdx"] = POST_TAXONOMY["soc-04-irq.mdx"]
POST_TAXONOMY["soc-06-synthesis.mdx"] = POST_TAXONOMY["soc-04-irq.mdx"]
POST_TAXONOMY["soc-07-bringup.mdx"] = POST_TAXONOMY["soc-04-irq.mdx"]
POST_TAXONOMY["soc-08-regression.mdx"] = POST_TAXONOMY["soc-04-irq.mdx"]



POST_TAXONOMY["antigravity-robotics-00-suite-overview-and-rules.mdx"] = Taxonomy(
    "robotics-embedded",
    "antigravity-robotics",
    "study-note",
    ("antigravity", "robotics", "mujoco", "agent-skills", "robot-safety"),
)


POST_TAXONOMY["antigravity-robotics-01-so101-bringup.mdx"] = Taxonomy(
    "robotics-embedded",
    "antigravity-robotics",
    "study-note",
    ("antigravity", "robotics", "so101", "lerobot", "feetech"),
)


POST_TAXONOMY["antigravity-robotics-02-xlerobot-bringup.mdx"] = Taxonomy(
    "robotics-embedded",
    "antigravity-robotics",
    "study-note",
    ("antigravity", "robotics", "xlerobot", "lerobot", "feetech"),
)

POST_TAXONOMY["antigravity-robotics-03-i2rt-yam-bringup-and-ik.mdx"] = Taxonomy(
    "robotics-embedded",
    "antigravity-robotics",
    "study-note",
    ("antigravity", "robotics", "i2rt-yam", "mink", "inverse-kinematics"),
)

POST_TAXONOMY["antigravity-robotics-04-fr3-duo-control-core.mdx"] = Taxonomy(
    "robotics-embedded",
    "antigravity-robotics",
    "study-note",
    ("antigravity", "robotics", "franka-fr3", "robot-safety", "mujoco"),
)

POST_TAXONOMY["antigravity-robotics-05-fr3-duo-control-runtime.mdx"] = Taxonomy(
    "robotics-embedded",
    "antigravity-robotics",
    "study-note",
    ("antigravity", "robotics", "franka-fr3", "vqa", "robot-repl"),
)


POST_TAXONOMY["antigravity-robotics-06-charuco-calibration-core.mdx"] = Taxonomy(
    "robotics-embedded",
    "antigravity-robotics",
    "study-note",
    ("antigravity", "robotics", "charuco", "calibration", "computer-vision"),
)

POST_TAXONOMY["antigravity-robotics-07-charuco-calibration-runners.mdx"] = Taxonomy(
    "robotics-embedded",
    "antigravity-robotics",
    "study-note",
    ("antigravity", "robotics", "charuco", "calibration", "dashboard"),
)

POST_TAXONOMY["antigravity-robotics-08-perception-and-servoing.mdx"] = Taxonomy(
    "robotics-embedded",
    "antigravity-robotics",
    "study-note",
    ("antigravity", "robotics", "visual-servoing", "localization", "calibration"),
)

POST_TAXONOMY["antigravity-robotics-09-motion-planning.mdx"] = Taxonomy(
    "robotics-embedded",
    "antigravity-robotics",
    "study-note",
    ("antigravity", "robotics", "motion-planning", "collision-avoidance", "manipulation"),
)

POST_TAXONOMY["antigravity-robotics-10-pick-place-repl-iteration.mdx"] = Taxonomy(
    "robotics-embedded",
    "antigravity-robotics",
    "study-note",
    ("antigravity", "robotics", "pick-and-place", "robot-repl", "manipulation"),
)


POST_TAXONOMY["antigravity-robotics-11-mujoco-studio-sidecar.mdx"] = Taxonomy(
    "robotics-embedded",
    "antigravity-robotics",
    "study-note",
    ("antigravity", "robotics", "mujoco", "mujoco-studio", "sidecar"),
)

POST_TAXONOMY["antigravity-robotics-12-mujoco-api-skills-core.mdx"] = Taxonomy(
    "robotics-embedded",
    "antigravity-robotics",
    "study-note",
    ("antigravity", "robotics", "mujoco", "mjspec", "agent-skills"),
)

POST_TAXONOMY["antigravity-robotics-13-mujoco-api-skills-advanced.mdx"] = Taxonomy(
    "robotics-embedded",
    "antigravity-robotics",
    "study-note",
    ("antigravity", "robotics", "mujoco", "mujoco-warp", "deformables"),
)

POST_TAXONOMY["antigravity-robotics-14-blender-audit-showcase.mdx"] = Taxonomy(
    "robotics-embedded",
    "antigravity-robotics",
    "study-note",
    ("antigravity", "robotics", "mujoco", "blender", "physics-audit"),
)

POST_TAXONOMY["antigravity-robotics-15-task-studio.mdx"] = Taxonomy(
    "robotics-embedded",
    "antigravity-robotics",
    "study-note",
    ("antigravity", "robotics", "mujoco", "task-studio", "simulation"),
)

POST_TAXONOMY["antigravity-robotics-16-sysid-excitation.mdx"] = Taxonomy(
    "robotics-embedded",
    "antigravity-robotics",
    "study-note",
    ("antigravity", "robotics", "mujoco", "system-identification", "dynamics"),
)


POST_TAXONOMY["antigravity-robotics-17-mujoco-playground-rl.mdx"] = Taxonomy(
    "robotics-embedded",
    "antigravity-robotics",
    "study-note",
    ("antigravity", "robotics", "mujoco-playground", "reinforcement-learning", "sim-to-real"),
)

POST_TAXONOMY["antigravity-robotics-18-sim2real-gauntlet.mdx"] = Taxonomy(
    "robotics-embedded",
    "antigravity-robotics",
    "study-note",
    ("antigravity", "robotics", "sim-to-real", "mujoco", "mcap"),
)

POST_TAXONOMY["antigravity-robotics-19-sim2real-iteration.mdx"] = Taxonomy(
    "robotics-embedded",
    "antigravity-robotics",
    "study-note",
    ("antigravity", "robotics", "sim-to-real", "evaluation", "agent-skills"),
)


POST_TAXONOMY["antigravity-robotics-20-hri-gesture-refinement.mdx"] = Taxonomy(
    "robotics-embedded",
    "antigravity-robotics",
    "study-note",
    ("antigravity", "robotics", "hri", "mujoco", "gemini"),
)

POST_TAXONOMY["antigravity-robotics-21-hardware-design-print-mujoco.mdx"] = Taxonomy(
    "robotics-embedded",
    "antigravity-robotics",
    "study-note",
    ("antigravity", "robotics", "hardware-design", "3d-printing", "mujoco"),
)

POST_TAXONOMY["antigravity-robotics-22-hardware-skill-codesign.mdx"] = Taxonomy(
    "robotics-embedded",
    "antigravity-robotics",
    "study-note",
    ("antigravity", "robotics", "hardware-design", "codesign", "mujoco"),
)

POST_TAXONOMY["antigravity-robotics-23-cad-companion-guide.mdx"] = Taxonomy(
    "robotics-embedded",
    "antigravity-robotics",
    "study-note",
    ("antigravity", "robotics", "cad", "hardware-design", "simulation"),
)


if __name__ == "__main__":
    raise SystemExit(main())
