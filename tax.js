// Tax calculation of the Sankey page. No page code here, so that the tests
// (test/) can run it with Node.
import { YEAR_DATA, LOW_INCOME_EXEMPT } from "./year-data.js";

// A row of YEAR_DATA as a list of brackets.
export function makeBrackets([exempt, to25, to30, to40, to45]) {
  const list = [{ rate: 0, upTo: exempt }, { rate: 0.25, upTo: to25 }];
  if (to30 !== null) list.push({ rate: 0.30, upTo: to30 });
  list.push({ rate: 0.40, upTo: to40 }, { rate: 0.45, upTo: to45 }, { rate: 0.50, upTo: Infinity });
  return list;
}

// The default brackets of each income year.
export const BRACKET_SETS = Object.fromEntries(
  Object.entries(YEAR_DATA).map(([year, row]) => [year, makeBrackets(row)]));

// The brackets with the higher exempt amount for a low taxable income, when the
// year has one. Custom brackets are used as typed.
export function withLowIncomeExempt(brackets, year, custom, taxable) {
  const rule = LOW_INCOME_EXEMPT[year];
  if (custom || !rule) return brackets;
  const [higher, limit] = rule;
  const [first, ...rest] = brackets;
  return [{ ...first, upTo: Math.max(first.upTo, higher - Math.max(0, taxable - limit)) }, ...rest];
}

// The part of the taxable salary in each bracket, and the income tax on it.
export function splitByBracket(taxable, brackets) {
  let lower = 0;
  return brackets.map(({ rate, upTo }) => {
    const amount = Math.max(0, Math.min(taxable, upTo) - lower);
    lower = Math.max(lower, upTo);
    return { rate, amount, tax: amount * rate };
  });
}

// NSSO (RSZ) + income tax for an annual salary.
export function calcTax(salary, brackets, rszRate) {
  const rsz = salary * rszRate / 100;
  return splitByBracket(salary - rsz, brackets).reduce((total, part) => total + part.tax, rsz);
}
