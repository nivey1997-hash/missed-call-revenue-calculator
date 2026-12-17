import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script, 'Expected the calculator inline script');

function loadCalculator(values) {
  const ids = ['calls', 'value', 'recovery', 'close'];
  const elements = Object.fromEntries(ids.map((id, i) => [id, {
    value: values[i],
    addEventListener(event, handler) { this[event] = handler; },
  }]));
  elements.result = {};
  elements.jobs = {};
  runInNewContext(script, { document: { getElementById: (id) => elements[id] } });
  return elements;
}

test('default assumptions produce $1,225 and 3.5 expected jobs', () => {
  const el = loadCalculator(['40', '350', '25', '35']);
  assert.equal(el.result.textContent, '$1,225');
  assert.match(el.jobs.textContent, /3\.5 additional/);
});

test('editing an input recalculates immediately', () => {
  const el = loadCalculator(['40', '350', '25', '35']);
  el.calls.value = '80';
  el.calls.input();
  assert.equal(el.result.textContent, '$2,450');
});

test('blank and negative values do not generate negative projections', () => {
  assert.equal(loadCalculator(['', '500', '90', '90']).result.textContent, '$0');
  assert.equal(loadCalculator(['20', '-500', '90', '90']).result.textContent, '$0');
});

test('rates above 100% cannot project more jobs than missed calls', () => {
  const el = loadCalculator(['10', '100', '125', '200']);
  assert.equal(el.result.textContent, '$1,000');
  assert.match(el.jobs.textContent, /10\.0 additional/);
});
