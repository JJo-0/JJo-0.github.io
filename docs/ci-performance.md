# Blog CI build reuse and complete browser coverage

## Why this changed

On 2026-12-02, PR #250's `6fbc990` revision triggered 17 separate site builds.
The jobs spent 118 minutes 20 seconds in build steps and 185 minutes 16 seconds
in total runner time. The longest workflow took 25 minutes 52 seconds.
Queueing was only 2–24 seconds. Repeated builds and sequential browser checks
were the dominant costs.

The production build in run 46834830768 spent approximately 296.5 of its 381
seconds regenerating lossless lecture previews. English verification visited
all 248 translation pairs at two widths and two themes in one process.
These observations are the baseline, not a promise of a particular new duration.

## Automatic pipelines

`Blog CI` builds once per run. The artifact contains `dist`, a build log, and a
receipt binding it to the exact checked-out SHA, dependency lock and tar hash.
Every consumer verifies the receipt before restoring a clean `dist` directory.
Artifacts are shared only within that workflow run; they are not a persistent
cache of rendered pages.

| Job | Checks |
| --- | --- |
| `source-checks` | Existing lint, types, SEO, publishing and Chrome harness checks; cache/sharding/runner regressions |
| `content` | Complete content integrity and static citation evidence |
| `smoke` × 5 | All eleven existing audit areas as twelve execution phases; trusted navigation is divided by route |
| `english` × 4 | Every translation pair, both widths and themes, both language directions; core navigation/search checks once |
| `reading` × 4 | All 16 article suites, including original source checks, rendered checks and failure evidence |
| `browser-regressions` | Citation lifecycle, series/table layout, NEWS citations and source disclosure |
| `mobile` | Mobile, lazy search, formula CSS and preview Lighthouse |
| `self-improving` | Chapter numerical checks and complete figure/math/navigation audit |
| `quality` | Every dependency must succeed; case and suite receipts must be complete and match this run/SHA |

The reading plan is `spaceship-ui/scripts/ci-reading-plan.json`. It preserves
17 source commands, 32 rendered commands and 15 always-run evidence commands.
Source checks run before the artifact is restored. Source failures are recorded,
rendered checks for the failed suite are skipped, its evidence still runs, and
independent suites continue. Any failure remains a failure in the final gate.
Per-step deadlines, isolated command environments, process-group cleanup and
required artifact checks are preserved.

The old article workflows remain available through `workflow_dispatch` for
focused manual diagnosis. Their automatic triggers moved into `Blog CI`.
When changing an article suite, update its automatic reading plan and its manual
workflow together. English and mobile preview checks also moved into `Blog CI`;
deployed mobile and self-improving checks retain their existing release triggers.

## Image cache correctness

Only deterministic lecture image derivatives are cached in
`spaceship-ui/.cache/lecture-previews`. Cache identity includes the original
image hash, complete transformation policy, implementation hash, Sharp/native
dependency versions and platform. Each restored derivative is checked against
its bytes, hash, format and dimensions. Missing, corrupt or unwritable storage
falls back to normal generation. Public filenames and manifest bytes are
unchanged by cache hits. The Actions restore/save steps publish a new cache
generation only when entries were added or repaired. Newly published scheduled
posts can therefore extend the cache even when source files did not change.

Warm builds still validate originals, dimensions, links, captions, HTML image
order and the rendered Markdown audit. There is no sampling, image-quality
reduction or Jekyll/Astro incremental-render shortcut.

`JJO_LECTURE_CACHE_DISABLE=1` disables the optimization for diagnosis.
`JJO_LECTURE_CACHE_DIR` selects a different cache location. Logs include a
`lecture-image-cache:` statistics record without changing public output.

## Shard evidence and retries

Set `JJO_CI_SHARD_INDEX` (zero based), `JJO_CI_SHARD_TOTAL`, and
`JJO_CI_SHARD_RECEIPT` to run a shard. With no shard settings the original
full sequential commands remain available.

```bash
JJO_CI_SHARD_INDEX=0 JJO_CI_SHARD_TOTAL=6 \
JJO_CI_SHARD_RECEIPT=english-receipts/english-0.json \
node scripts/browser-english-edition.mjs

node scripts/ci-shard-aggregate.mjs --suite english --total 6 --receipts english-receipts
node scripts/ci-shard-aggregate.mjs --suite smoke --total 5 --receipts smoke-receipts
node scripts/ci-reading-runner.mjs --verify reading-receipts
```

English shard 0 also runs the checks that belong to no article (homes, archives,
search, 404). They take about as long as 50 translation pairs, so
`englishPairShards` gives shard 0 that many pairs fewer. The deadline of a shard
grows with the same count of work.

Aggregation derives expected cases from the checked-out translation manifest
and smoke phase inventory (including the reading-study and reading-preferences checks merged on December 2). Missing, duplicated, failed, incomplete or mismatched
receipts fail the gate. Partial smoke runs cannot emit the full-matrix success
marker. Receipts are stable per run and shard with overwrite enabled; detailed
evidence includes the attempt number. A failed-job retry may reuse successful
receipts from an earlier attempt of the same run and SHA.

## Production and live verification

Production retains its own build with the existing `PUBLIC_*` variables and
GA4 popular-post refresh. PR artifacts are never promoted to production. A
main source change therefore creates two environment-specific builds: preview
verification and production deployment. Both can reuse verified image previews.

After deployment, route/release probes run first. The same five complete smoke
shards and four independent live article groups then run in parallel. The
`pages/live-smoke` status is published only after their evidence uploads and
complete coverage aggregation. Its result includes all live groups.

Unrelated root documentation changes no longer trigger a Pages deployment.
The daily 08:30 Asia/Seoul schedule and manual release trigger remain available.
Documentation used by validation scripts remains included in CI path filters.

## Validation and measurement

Use the pinned package manager (`pnpm@10.19.0`) and Node 22 used by Actions.
The change includes executable cache corruption, byte parity, artifact mismatch,
timeout, failure propagation, missing-evidence and complete-shard tests.
Run `node --test scripts/lecture-preview-cache.test.mjs scripts/ci-build-artifact.test.mjs scripts/ci-shard-contract.test.mjs scripts/ci-reading-runner.test.mjs`.

Measure first-run and warm-cache behavior separately. Include dependency/font
setup, artifact transfer/restore, the longest shard, final aggregation and Pages
deployment in elapsed time. The shared site is large, so artifact download time
must be counted when comparing total runner consumption. Only observed Actions
results should be described as achieved CI speedups.

### Local full-site measurements (2026-12-02)

Measured on the same environment and the original `8a60945` content snapshot,
before the concurrent `eae0cc0` reader-style change was integrated:

| Build | Elapsed | Image cache |
| --- | ---: | --- |
| Original implementation | 480.946 s | none |
| New cold cache | 485.876 s | 342 entries generated |
| New warm cache | 140.666 s | 342 hits, 0 encodes, 0 writes |

Warm elapsed time decreased by 70.75% versus the original full build. The cold
cache adds no speed claim: it must generate the same previews once. All three
full `dist` outputs contain the same 5,078 files and 1,015,698,664 bytes, with
identical SHA-256 for every file, including 343 originals, 1,163 previews and
72 optimized HTML pages. These are local build measurements, not end-to-end
GitHub Actions timings. The final CI also includes the subsequently merged
reading-study and reading-preferences checks. Its eleven audit areas run as
twelve execution phases after trusted navigation is divided by route. The
original dynamic link inventories, archive HEAD checks and the global minimum
click count remain mandatory in the aggregate gate.

### First Actions run

[Run 46844473699](https://github.com/JJo-0/JJo-0.github.io/actions/runs/46844473699)
passed all 20 jobs in **14m47s** with a cold image cache and concurrent legacy
workflows occupying runners. Total measured job time was **75m58s**, including
artifact transfers. The build command took 300s and the four English browser
shards took 209s, 132s, 134s and 133s. Artifact downloads took 10–70s per consumer.

That run revealed a remaining 460s trusted-navigation phase: Home used 211s
and Research 218s. The final configuration assigns Home/About to the analytics
shard and Research/archive/controls to the otherwise short Acts shard. It keeps
five smoke workers and verifies the original route/auxiliary inventories and
combined click threshold. Final warm-run results belong in the PR evidence.
