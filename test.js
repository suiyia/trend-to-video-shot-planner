const test = require('node:test');
const assert = require('node:assert/strict');
const run = require('./calculator.js');
test('all included examples return a complete table', () => {
  for (const sample of ['1.5, 3, 2, 0.5', '2, 4, 4, 3, 2', '0.5, 0.5, 1, 2']) {
    const result = run(sample);
    assert.ok(result.value && result.caption && result.rows.length);
    assert.ok(result.rows.every((row) => row.length === result.columns.length));
    assert.deepEqual(JSON.parse(JSON.stringify(result)), result);
  }
});
test('invalid input cannot reuse a previous result', () => {
  for (const sample of ['', null, '   ', '1'.repeat(501), '2,,1'])
    assert.throws(() => run(sample));
});
test('Shot list planner boundaries', () => {
  assert.equal(run('0.1, 0.2').value, '0.3 s');
  assert.equal(run('1,2,3').rows[2][1], '3 s');
});
