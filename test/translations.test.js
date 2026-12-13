import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { TEXT } from "../translations.js";

const keys = Object.keys(TEXT.en).sort();
// The {name} placeholders of a text, which every language must fill in.
const placeholders = text => [...new Set(text.match(/\{\w+\}/g))].sort();

for (const lang of Object.keys(TEXT)) {
  test(`${lang} has the same keys as en`, () => {
    assert.deepEqual(Object.keys(TEXT[lang]).sort(), keys);
  });
  test(`${lang} uses only the placeholders of en`, () => {
    for (const key of keys) {
      const known = placeholders(TEXT.en[key]);
      const unknown = placeholders(TEXT[lang][key] ?? "").filter(p => !known.includes(p));
      assert.deepEqual(unknown, [], key);
    }
  });
}

test("every text key in index.html exists", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const used = [...html.matchAll(/data-i18n(?:-aria)?="(\w+)"/g)].map(m => m[1]);
  assert.deepEqual(used.filter(key => !keys.includes(key)), []);
});
