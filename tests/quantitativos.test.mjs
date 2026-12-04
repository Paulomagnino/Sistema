// Dependency-free regression tests for the calculator's pure estimation function.
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
import { test } from 'node:test';

const html = readFileSync(new URL('../public/quantitativos.html', import.meta.url), 'utf8');
const start = html.indexOf('function estimate(');
const end = html.indexOf('const form=', start);
assert.ok(start >= 0 && end > start, 'Estimator source must be present');
const estimate = runInNewContext(html.slice(start, end) + '\n estimate;');
const base = { length: 5, width: 0.15, depth: 0.30, count: 4, waste: 10, unitCost: 500 };
const close = (a,b) => assert.ok(Math.abs(a-b) < 1e-9, `${a} != ${b}`);

test('four beams: net and purchase volumes, cost', () => {
  const r = estimate(base);
  close(r.net,0.9); close(r.gross,0.99); close(r.cost,495);
});
test('zero margin and zero cost are valid', () => {
  const r = estimate({...base,waste:0,unitCost:0});
  close(r.gross,0.9); close(r.cost,0);
});
for (const [name,invalid] of Object.entries({
  zeroLength:{length:0}, negativeWidth:{width:-1}, fractionalCount:{count:1.5},
  excessWaste:{waste:101}, negativePrice:{unitCost:-1}, nonfiniteDepth:{depth:NaN},
  infiniteCount:{count:Infinity}, overflow:{length:1e308,width:1e308}
})) test('reject '+name, () => assert.throws(() => estimate({...base,...invalid}), {name:'RangeError'}));
