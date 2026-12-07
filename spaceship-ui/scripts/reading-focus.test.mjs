import assert from 'node:assert/strict';
import test from 'node:test';
import { readerFocusProgress } from '../src/lib/navigation/reader-focus.mjs';

const reading = {top:0,bottom:1600,viewport:900,header:100,scrollY:800,remaining:900};
const progress = overrides => readerFocusProgress({...reading,...overrides});
test('title, article entrance, article end and page edges remain clear', () => {
  for (const state of [{scrollY:0},{remaining:0},{top:500},{bottom:500,top:-800},{top:600},{bottom:400,top:-800}]) assert.equal(progress(state),0);
  assert.equal(progress({}),1);
});
test('entry and exit are symmetric and continuous in both directions', () => {
  assert.equal(progress({top:410}),.5);
  assert.equal(progress({top:-900,bottom:590}),.5);
  const samples=[500,455,410,365,320].map(top=>progress({top}));
  assert.deepEqual(samples,[0,.15625,.5,.84375,1]);
  assert.deepEqual(samples,[320,365,410,455,500].map(top=>progress({top})).reverse());
});
test('page edges fade even if prose overlaps the reading line', () => {
  assert.equal(progress({scrollY:60}),.5);
  assert.equal(progress({remaining:60}),.5);
  assert.equal(progress({scrollY:120,remaining:120}),1);
});
test('short articles and insufficient viewport never force full focus', () => {
  assert(progress({top:450,bottom:550})>0 && progress({top:450,bottom:550})<1);
  assert.equal(progress({viewport:200,header:100}),0);
  assert.equal(progress({top:NaN}),0);
  assert.equal(progress({top:600,bottom:400}),0);
});
