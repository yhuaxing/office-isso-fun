import test from "node:test";
import assert from "node:assert/strict";
import { tools } from "../src/data/tools.js";
import * as text from "../src/lib/text-tools.js";

const sample = slug => tools.find(tool => tool.slug === slug).sampleText;

test("every example has its own task and a result to check", () => {
  assert.equal(new Set(tools.map(tool => tool.sampleTitle)).size, tools.length);
  for (const tool of tools) assert.ok(tool.sampleNote && tool.sampleText);
});

test("measurement examples reflect the actual tokenizer", () => {
  assert.equal(text.countWords(sample("word-counter")), 6);
  assert.equal(text.countCharacters(sample("character-counter")), 7);
  assert.equal(text.countCharactersNoSpaces(sample("character-counter")), 5);
  assert.equal(text.countParagraphs(sample("paragraph-counter")), 2);
  assert.equal(text.countSentences(sample("sentence-counter")), 4);
  assert.equal(text.countWords(sample("reading-time-estimator")), 8);
});

test("example outputs include the documented edge cases", () => {
  const list = sample("remove-duplicate-lines");
  assert.deepEqual([{}, { tidy: true }, { tidy: true, ignoreCase: true }].map(options =>
    text.cleanList(list, options).kept), [6, 4, 3]);
  assert.equal(text.removeExtraSpaces(sample("remove-extra-spaces")), "North 12 units\nSouth 8 units");
  assert.equal(text.removeBlankLines(sample("remove-blank-lines")), "Name\n  Ada\n  Jo");
  assert.equal(text.cleanBulletList(sample("bullet-list-cleaner")), "Open the box\nCheck seal\n2026-04 receipt");
  assert.equal(text.reverseText(sample("reverse-text")), "3 niB\n21 kcaR");
  assert.equal(text.sortLines(sample("sort-text")), "Slide 1\nSlide 2\nSlide 2\nSlide 10");
  assert.equal(text.convertCase(sample("case-converter"), "sentence"), "Review the api. Send to jo.");
  assert.equal(text.normalizeTextCase(sample("text-case-normalizer")), "A Map of the City and the Sea");
  assert.equal(text.slugifyText(sample("slug-generator")), "cafe-tea-2026");
  assert.equal(text.convertLineBreaks(sample("line-break-converter"), "commas"), "Paris, France, Lima, Peru");
  const diff = tools.find(tool => tool.slug === "text-diff");
  assert.match(text.diffText(diff.sampleText, diff.secondarySampleText), /Common lines: 2[\s\S]*Gamma[\s\S]*Delta/);
});
