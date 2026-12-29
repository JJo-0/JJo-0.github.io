import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const config = JSON.parse(fs.readFileSync(path.join(here, 'deep-post.config.json'), 'utf8'));

const LABELS = ['fact', 'experiment', 'opinion', 'disputed', 'false', 'unverified'];
const ORIGINS = ['source-figure', 'code', 'experiment', 'original'];
const text = (value) => typeof value === 'string' && value.trim().length > 0;
const list = (value) => (Array.isArray(value) ? value : []);
const filled = (value) => list(value).length > 0;

function uniqueIds(items, label, issues) {
  const ids = list(items).map((item) => item?.id);
  if (ids.some((id) => !text(id))) issues.push(`${label}: every item needs an id`);
  if (new Set(ids).size !== ids.length) issues.push(`${label}: ids must be unique`);
  return new Set(ids);
}

/** 1. Outline: reader, sections, visualization plan, literature search strategy. */
export function checkOutline(job) {
  const issues = [];
  for (const key of ['contentId', 'topic']) if (!text(job[key])) issues.push(`${key} is required`);
  for (const key of ['question', 'promise', 'prerequisite'])
    if (!text(job.reader?.[key])) issues.push(`reader.${key} is required`);
  if (!filled(job.sections)) issues.push('sections must not be empty');
  const sections = uniqueIds(job.sections, 'sections', issues);
  for (const section of list(job.sections)) {
    if (!text(section.question)) issues.push(`section ${section.id}: question is required`);
    if (!config.depthLayers.includes(section.depth))
      issues.push(`section ${section.id}: depth must be one of ${config.depthLayers.join(', ')}`);
  }
  if (!filled(job.visualizationPlan)) issues.push('visualizationPlan must not be empty');
  uniqueIds(job.visualizationPlan, 'visualizationPlan', issues);
  for (const visual of list(job.visualizationPlan)) {
    for (const key of ['graphType', 'dataSource', 'purpose'])
      if (!text(visual[key])) issues.push(`visual ${visual.id}: ${key} is required`);
    if (!/^\d+(\.\d+)?:\d+(\.\d+)?$/.test(visual.aspectRatio ?? ''))
      issues.push(`visual ${visual.id}: aspectRatio must look like 16:9`);
    if (!sections.has(visual.section)) issues.push(`visual ${visual.id}: unknown section`);
    if (!ORIGINS.includes(visual.origin))
      issues.push(`visual ${visual.id}: origin must be one of ${ORIGINS.join(', ')}`);
  }
  const search = job.literatureSearchStrategy;
  if (!filled(search?.macro)) issues.push('literatureSearchStrategy.macro must not be empty');
  if (!filled(search?.micro)) issues.push('literatureSearchStrategy.micro must not be empty');
  for (const [index, item] of list(search?.macro).entries())
    if (!text(item.question) || !filled(item.queries))
      issues.push(`macro[${index}]: question and queries are required`);
  for (const [index, item] of list(search?.micro).entries())
    if (!text(item.cluster) || !filled(item.queries) || !text(item.stopWhen))
      issues.push(`micro[${index}]: cluster, queries and stopWhen are required`);
  return issues;
}

/** Tracks this post really needs. Leaving one out takes a written reason. */
export function neededTracks(job) {
  return config.research.tracks.filter((track) => !text(job.skipTracks?.[track]));
}

/** A loop is settled when its last round found nothing new and left no question. */
function settled(job, track) {
  const last = list(job.research?.[track]).at(-1);
  if (!last) return false;
  if (!filled(last.newSources) && !filled(last.openQuestions)) return true;
  return (
    list(job.research[track]).length >= config.research.maxRounds &&
    text(job.research[`${track}StopReason`])
  );
}

/** 2. Research: each needed track loops until a round changes nothing, or the cap. */
export function checkResearch(job) {
  const issues = [];
  const sources = uniqueIds(job.sources, 'sources', issues);
  for (const source of list(job.sources)) {
    if (!/^https:\/\//.test(source.url ?? ''))
      issues.push(`source ${source.id}: url must use https`);
    for (const key of ['title', 'kind', 'readRange', 'checkedAt', 'rights'])
      if (!text(source[key])) issues.push(`source ${source.id}: ${key} is required`);
  }
  for (const track of neededTracks(job)) {
    const rounds = list(job.research?.[track]);
    if (rounds.length > config.research.maxRounds) issues.push(`research.${track}: over the cap`);
    for (const [index, round] of rounds.entries()) {
      if (!filled(round.queries)) issues.push(`research.${track}[${index}]: queries are required`);
      for (const id of list(round.newSources))
        if (!sources.has(id)) issues.push(`research.${track}[${index}]: unknown source ${id}`);
    }
    if (!settled(job, track))
      issues.push(
        `research.${track}: not settled; run another round or write ${track}StopReason at the cap`
      );
  }
  return issues;
}

/** 3. Synthesis: labelled claims, located evidence, hierarchy, peers and order. */
export function checkSynthesis(job) {
  const issues = [];
  if (!filled(job.claims)) issues.push('claims must not be empty');
  const claims = uniqueIds(job.claims, 'claims', issues);
  const sources = new Set(list(job.sources).map((source) => source.id));
  for (const claim of list(job.claims)) {
    if (!text(claim.text)) issues.push(`claim ${claim.id}: text is required`);
    if (!LABELS.includes(claim.label))
      issues.push(`claim ${claim.id}: label must be one of ${LABELS.join(', ')}`);
    const evidence = list(claim.evidence);
    if (['fact', 'disputed', 'false', 'opinion'].includes(claim.label) && evidence.length === 0)
      issues.push(`claim ${claim.id}: a ${claim.label} needs evidence`);
    if (claim.label === 'disputed' && new Set(evidence.map((item) => item.source)).size < 2)
      issues.push(`claim ${claim.id}: a disputed claim needs both sides`);
    if (claim.label === 'opinion' && !text(claim.holder))
      issues.push(`claim ${claim.id}: say whose opinion it is`);
    if (claim.label === 'experiment' && (!text(claim.run) || !text(claim.output)))
      issues.push(`claim ${claim.id}: an experiment needs run and output`);
    for (const item of evidence)
      if (!sources.has(item.source) || !text(item.locator))
        issues.push(`claim ${claim.id}: evidence needs a known source and a locator`);
    for (const id of [claim.parent, ...list(claim.after), ...list(claim.peers)])
      if (id !== undefined && !claims.has(id))
        issues.push(`claim ${claim.id}: unknown claim ${id}`);
  }
  const next = new Map(list(job.claims).map((claim) => [claim.id, list(claim.after)]));
  const state = new Map();
  const cyclic = (id) => {
    if (state.get(id) === 'open') return true;
    if (state.get(id) === 'done') return false;
    state.set(id, 'open');
    const found = (next.get(id) ?? []).some(cyclic);
    state.set(id, 'done');
    return found;
  };
  if ([...next.keys()].some(cyclic)) issues.push('claims: `after` must not form a cycle');
  return issues;
}

/** 4. Design: what each section explains, how deep, and with which figure. */
export function checkDesign(job) {
  const issues = [];
  const claims = new Map(list(job.claims).map((claim) => [claim.id, claim]));
  const visuals = new Map(list(job.visualizationPlan).map((visual) => [visual.id, visual]));
  const sources = new Map(list(job.sources).map((source) => [source.id, source]));
  const used = new Set();
  const planned = new Set(list(job.design).map((item) => item.section));
  for (const section of list(job.sections))
    if (!planned.has(section.id)) issues.push(`design: section ${section.id} is not designed`);
  for (const item of list(job.design)) {
    if (!text(item.explainBy)) issues.push(`design ${item.section}: explainBy is required`);
    if (!text(item.depthReason)) issues.push(`design ${item.section}: depthReason is required`);
    if (!filled(item.claims)) issues.push(`design ${item.section}: claims must not be empty`);
    for (const id of list(item.claims)) {
      used.add(id);
      const claim = claims.get(id);
      if (!claim) issues.push(`design ${item.section}: unknown claim ${id}`);
      else if (claim.label === 'unverified')
        issues.push(`design ${item.section}: unverified claim ${id} cannot enter the post`);
    }
  }
  for (const claim of claims.values())
    if (!used.has(claim.id) && !text(claim.dropReason))
      issues.push(`claim ${claim.id}: use it in the design or write dropReason`);
  for (const visual of visuals.values()) {
    if (visual.origin === 'source-figure') {
      const source = sources.get(visual.source);
      if (!source || !text(visual.locator))
        issues.push(`visual ${visual.id}: name the source and the figure or page`);
      else if (source.rights !== 'reusable')
        issues.push(
          `visual ${visual.id}: ${source.id} is not reusable; link to it or draw another`
        );
    }
    if (['code', 'experiment'].includes(visual.origin) && !text(visual.script))
      issues.push(`visual ${visual.id}: script is required`);
    if (visual.origin === 'original' && !text(visual.whyNew))
      issues.push(`visual ${visual.id}: say why no existing figure fits`);
  }
  return issues;
}

export function checkReview(review) {
  const issues = [];
  const score = (value) => typeof value === 'number' && value >= 0 && value <= 10;
  if (!score(review.overall)) issues.push('review.overall must be a number from 0 to 10');
  for (const axis of config.review.axes)
    if (!score(review.axes?.[axis])) issues.push(`review.axes.${axis} must be from 0 to 10`);
  for (const key of ['reviewerSession', 'writerSession', 'contentSha256'])
    if (!text(review[key])) issues.push(`review.${key} is required`);
  if (!Array.isArray(review.blocking)) issues.push('review.blocking must be an array');
  if (!['full', 'changed'].includes(review.scope))
    issues.push('review.scope must be full or changed');
  if (!filled(review.checked)) issues.push('review.checked must list what was actually checked');
  return issues;
}

/** 5. Keep a revision only if it is better, or tied with no net loss on the axes. */
export function decide(before, after, round) {
  const bad = [...checkReview(before), ...checkReview(after)];
  if (bad.length) throw new Error(bad.join('; '));
  const net = config.review.axes.reduce(
    (sum, axis) => sum + after.axes[axis] - before.axes[axis],
    0
  );
  const better = after.overall > before.overall;
  const fairTie = after.overall === before.overall && net >= -1e-9;
  if (!better && !fairTie)
    return {
      action: 'revert-and-stop',
      reason: after.overall < before.overall ? 'overall fell' : 'tie with a net loss on the axes',
    };
  if (round >= config.review.maxRounds) return { action: 'accept-and-stop', reason: 'round cap' };
  return { action: 'accept', reason: better ? 'overall rose' : 'tie without a net loss' };
}

/** 6. Merge only what an independent session scored, on exactly this text. */
export function checkMerge(review, { contentSha256, ci }) {
  const issues = checkReview(review);
  if (issues.length) return issues;
  const { mergeScore, axisFloor, axes } = config.review;
  if (review.scope !== 'full') issues.push('the review before merging must cover the full text');
  if (review.reviewerSession === review.writerSession)
    issues.push('the reviewer must be a different session from the writer');
  if (review.overall < mergeScore) issues.push(`overall ${review.overall} is below ${mergeScore}`);
  for (const axis of axes)
    if (review.axes[axis] < axisFloor)
      issues.push(`${axis} ${review.axes[axis]} is below the floor of ${axisFloor}`);
  if (review.blocking.length) issues.push(`${review.blocking.length} blocking finding(s) remain`);
  if (review.contentSha256 !== contentSha256) issues.push('the text changed after the review');
  if (ci !== 'success') issues.push(`CI is ${ci || 'unknown'}, not success`);
  return issues;
}

/** One hash for a set of files, independent of the order they are given in. */
export function hashFiles(files) {
  const hash = crypto.createHash('sha256');
  for (const file of [...files].sort((a, b) => (path.basename(a) < path.basename(b) ? -1 : 1))) {
    const digest = crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
    hash.update(`${path.basename(file)}\0${digest}\n`);
  }
  return hash.digest('hex');
}

/** Hash every `## ` section, so a second review reads only what changed. */
export function sectionHashes(source) {
  const hashes = {};
  let fenced = false;
  let name = 'intro';
  let lines = [];
  const close = () => {
    let key = name;
    for (let n = 2; key in hashes; n += 1) key = `${name} (${n})`;
    hashes[key] = crypto.createHash('sha256').update(lines.join('\n')).digest('hex');
  };
  for (const line of source.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) fenced = !fenced;
    if (!fenced && /^## /.test(line)) {
      close();
      name = line.slice(3).trim();
      lines = [];
    }
    lines.push(line);
  }
  close();
  return hashes;
}

export function changedSections(before, after) {
  const [old, now] = [sectionHashes(before), sectionHashes(after)];
  return {
    changed: Object.keys(now).filter((name) => now[name] !== old[name]),
    removed: Object.keys(old).filter((name) => !(name in now)),
  };
}

/**
 * The router. It looks at the job and returns only the next work, never a fixed pipeline.
 * `by: "code"` costs no model tokens; `by: "main"` stays in the writing session, because a
 * hand-over would send the same context twice; `by: "agent"` is a separate, cheaper reader.
 */
export function nextStep(job) {
  const { models, tokenBudget, review: rule } = config;
  const step = (name, run, why) => ({ step: name, run, why });
  const state = job.state ?? {};
  const spent = Number(state.tokensSpent ?? 0);
  const budget = Number(job.tokenBudget ?? tokenBudget);
  if (spent >= budget)
    return step('stop', [], `token budget used (${spent} of ${budget}); ask before going on`);

  if (job.entry !== 'revise') {
    const gaps = checkOutline(job);
    if (gaps.length) return step('outline', [{ by: 'main', fix: gaps }], 'the plan has gaps');
    const known = list(job.sources).map((source) => source.id);
    const asked = new Set(
      config.research.tracks.flatMap((track) =>
        list(job.research?.[track]).flatMap((round) => list(round.queries))
      )
    );
    const planned = [
      ...job.literatureSearchStrategy.macro,
      ...job.literatureSearchStrategy.micro,
    ].flatMap((item) => item.queries);
    const open = neededTracks(job).filter((track) => !settled(job, track));
    const capped = open.filter(
      (track) => list(job.research?.[track]).length >= config.research.maxRounds
    );
    if (capped.length)
      return step(
        'research',
        capped.map((track) => ({ by: 'main', track, fix: [`write ${track}StopReason`] })),
        'the cap was reached with questions left'
      );
    if (open.length)
      return step(
        'research',
        open.map((track) => {
          const questions = list(list(job.research?.[track]).at(-1)?.openQuestions);
          return {
            by: 'agent',
            agent: 'post-researcher',
            model: models.researcher,
            track,
            ask: filled(questions) ? questions : planned.filter((query) => !asked.has(query)),
            alreadyRead: known,
          };
        }),
        'only the tracks that still change something'
      );
    for (const [name, check] of [
      ['research', checkResearch],
      ['synthesis', checkSynthesis],
      ['design', checkDesign],
    ]) {
      const issues = check(job);
      if (issues.length) return step(name, [{ by: 'main', fix: issues }], `${name} has gaps`);
    }
    const missing = job.visualizationPlan.filter((visual) => !visual.done);
    if (missing.length && !state.visualsReady)
      return step(
        'visuals',
        missing.map((visual) =>
          visual.origin === 'original'
            ? { by: 'agent', agent: 'post-visual', model: models.visual, visual: visual.id }
            : { by: 'code', visual: visual.id, script: visual.script ?? visual.locator }
        ),
        'drawing needs a model only when nothing can be reused or computed'
      );
  }

  if (!text(state.contentSha256))
    return step(
      'write',
      [{ by: 'main', depth: list(job.sections).map((s) => [s.id, s.depth]) }],
      'no draft yet'
    );
  if (state.checkedSha256 !== state.contentSha256)
    return step(
      'checks',
      [{ by: 'code', run: 'pnpm content:check && pnpm lint && pnpm build' }],
      'free checks come before a paid review'
    );
  const reviews = list(job.reviews);
  const last = reviews.at(-1);
  if (!last || last.contentSha256 !== state.contentSha256) {
    const promising = last && last.scope === 'changed' && last.overall >= rule.mergeScore;
    const scope = !last || promising ? 'full' : 'changed';
    return step(
      'review',
      [{ by: 'agent', agent: 'post-reviewer', model: models.reviewer, scope, session: 'separate' }],
      scope === 'full' ? 'first look, or the look before merging' : 'read only the changed sections'
    );
  }
  const issues = checkMerge(last, { contentSha256: state.contentSha256, ci: state.ci });
  if (!issues.length)
    return step('merge', [{ by: 'code', run: 'deep-post.mjs merge' }], 'every gate holds');
  if (last.scope === 'changed' && last.overall >= rule.mergeScore && !last.blocking.length)
    return step(
      'review',
      [
        {
          by: 'agent',
          agent: 'post-reviewer',
          model: models.reviewer,
          scope: 'full',
          session: 'separate',
        },
      ],
      'the score is high enough for one full read before merging'
    );
  const onlyCi = issues.length === 1 && issues[0].startsWith('CI');
  if (onlyCi) return step('wait', [{ by: 'code', run: 'read the CI result' }], issues[0]);
  if (
    reviews.length >= 2 &&
    decide(reviews.at(-2), last, reviews.length - 1).action === 'revert-and-stop'
  )
    return step(
      'stop',
      [{ by: 'code', run: 'restore the previous version' }],
      'the last revision lost points'
    );
  if (reviews.length > rule.maxRounds)
    return step(
      'stop',
      [],
      `still below the bar after ${rule.maxRounds} revisions; ask for a decision`
    );
  const weakest = [...rule.axes].sort((a, b) => last.axes[a] - last.axes[b]).slice(0, 2);
  return step('revise', [{ by: 'main', blocking: last.blocking, weakest }], issues.join('; '));
}

const GATES = {
  outline: [checkOutline],
  research: [checkOutline, checkResearch],
  synthesis: [checkOutline, checkResearch, checkSynthesis],
  design: [checkOutline, checkResearch, checkSynthesis, checkDesign],
};

function main([command, ...args]) {
  const read = (file) => JSON.parse(fs.readFileSync(path.resolve(file), 'utf8'));
  const report = (issues, label) => {
    if (issues.length) {
      for (const issue of issues) console.error(`- ${issue}`);
      return 1;
    }
    console.log(`deep-post: ${label} PASS`);
    return 0;
  };
  if (GATES[command] && args.length === 1) {
    const job = read(args[0]);
    return report(
      GATES[command].flatMap((check) => check(job)),
      command
    );
  }
  if (command === 'next' && args.length === 1) {
    console.log(JSON.stringify(nextStep(read(args[0])), null, 2));
    return 0;
  }
  if (command === 'changed' && args.length === 2) {
    const [before, after] = args.map((file) => fs.readFileSync(path.resolve(file), 'utf8'));
    console.log(JSON.stringify(changedSections(before, after), null, 2));
    return 0;
  }
  if (command === 'decide' && args.length === 3) {
    console.log(JSON.stringify(decide(read(args[0]), read(args[1]), Number(args[2]))));
    return 0;
  }
  if (command === 'hash' && args.length) {
    console.log(hashFiles(args));
    return 0;
  }
  if (command === 'merge' && args.length >= 3) {
    const [review, ci, ...files] = args;
    return report(checkMerge(read(review), { contentSha256: hashFiles(files), ci }), 'merge');
  }
  console.error(
    'usage: deep-post.mjs next JOB | outline|research|synthesis|design JOB | changed OLD NEW | decide BEFORE AFTER ROUND | hash FILE... | merge REVIEW CI FILE...'
  );
  return 2;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  process.exitCode = main(process.argv.slice(2));
