import { test } from "node:test";
import assert from "node:assert/strict";
import { YEAR_DATA, LOW_INCOME_EXEMPT, RSZ_DEFAULT } from "../year-data.js";
import { BRACKET_SETS, withLowIncomeExempt, splitByBracket, calcTax } from "../tax.js";

const exempt = (year, taxable, custom = false) =>
  withLowIncomeExempt(BRACKET_SETS[year], year, custom, taxable)[0].upTo;

test("every year has rising bracket limits", () => {
  for (const [year, brackets] of Object.entries(BRACKET_SETS)) {
    const limits = brackets.map(b => b.upTo);
    assert.deepEqual(limits, [...limits].sort((a, b) => a - b), year);
    assert.equal(limits.at(-1), Infinity, year);
  }
});

// [year, taxable income, exempt amount]: at the limit, in the taper, at its end.
for (const [year, taxable, expected] of [
  [2016, 26510, 7420], [2016, 26650, 7280], [2016, 26800, 7130], [2016, 40000, 7130],
  [2017, 27030, 7570], [2017, 27200, 7400], [2017, 27330, 7270], [2017, 27400, 7270],
  [2018, 45750, 7730], [2018, 45900, 7580], [2018, 46050, 7430], [2018, 46100, 7430]
]) {
  test(`exempt amount ${year} at ${taxable}`, () => assert.equal(exempt(year, taxable), expected));
}

test("no higher exempt amount from 2019, or with custom brackets", () => {
  for (const year of Object.keys(YEAR_DATA).filter(y => !LOW_INCOME_EXEMPT[y])) {
    assert.equal(exempt(year, 10000), YEAR_DATA[year][0], year);
  }
  assert.equal(exempt(2016, 20000, true), YEAR_DATA[2016][0]);
});

test("the parts add up to the taxable salary", () => {
  const parts = splitByBracket(60000, BRACKET_SETS[2026]);
  assert.equal(parts.reduce((sum, p) => sum + p.amount, 0), 60000);
});

// NSSO + income tax for a gross salary of €23,007 a year, rounded as the page does.
for (const [year, expected] of [[2016, 7362], [2019, 6805], [2026, 5612]]) {
  test(`total tax ${year}`, () => {
    const taxable = 23007 * (1 - RSZ_DEFAULT / 100);
    const brackets = withLowIncomeExempt(BRACKET_SETS[year], year, false, taxable);
    assert.equal(Math.round(calcTax(23007, brackets, RSZ_DEFAULT)), expected);
  });
}
