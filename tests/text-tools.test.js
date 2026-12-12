import test from "node:test";
import assert from "node:assert/strict";

import {
  countWords,
  countCharacters,
  countCharactersNoSpaces,
  countLines,
  countParagraphs,
  countSentences,
  estimateReadingTime,
  convertCase,
  normalizeTextCase,
  removeExtraSpaces,
  removeBlankLines,
  removeDuplicateLines,
  cleanList,
  cleanBulletList,
  convertLineBreaks,
  slugifyText,
  diffText,
  sortLines,
  reverseText
} from "../src/lib/text-tools.js";
import {
  getFeaturedTools,
  getToolBySlug,
  getToolsByCategory
} from "../src/lib/site-data.js";

test("countWords returns zero for blank input", () => {
  assert.equal(countWords("   \n\t "), 0);
});

test("countWords counts words separated by repeated whitespace", () => {
  assert.equal(countWords("alpha   beta\ngamma"), 3);
});

test("countCharacters counts every character including whitespace", () => {
  assert.equal(countCharacters("ab c\n"), 5);
});

test("countCharactersNoSpaces removes all whitespace before counting", () => {
  assert.equal(countCharactersNoSpaces("ab c\n"), 3);
});

test("countLines treats a non-empty single line as one line", () => {
  assert.equal(countLines("hello world"), 1);
});

test("countParagraphs splits paragraphs by blank lines", () => {
  assert.equal(countParagraphs("one\n\ntwo\n\n\nthree"), 3);
});

test("countSentences counts sentence-ending punctuation groups", () => {
  assert.equal(countSentences("One. Two! Three?"), 3);
});

test("estimateReadingTime returns under one minute for short text", () => {
  assert.equal(estimateReadingTime("one two three"), "< 1 min");
});

test("estimateReadingTime rounds up longer text to whole minutes", () => {
  const text = Array.from({ length: 420 }, () => "word").join(" ");

  assert.equal(estimateReadingTime(text), "3 min");
});

test("convertCase uppercases text", () => {
  assert.equal(convertCase("Hello world", "upper"), "HELLO WORLD");
});

test("convertCase title-cases each word segment", () => {
  assert.equal(convertCase("hello-world from office", "title"), "Hello-World From Office");
});

test("normalizeTextCase keeps major words capitalized while lowering short joiners", () => {
  assert.equal(
    normalizeTextCase("tHE lord OF the rings and THE return OF the king"),
    "The Lord of the Rings and the Return of the King"
  );
});

test("removeExtraSpaces collapses repeated whitespace but preserves newlines", () => {
  assert.equal(removeExtraSpaces("hello   world \n foo\t\tbar"), "hello world\nfoo bar");
});

test("removeBlankLines removes empty and whitespace-only lines", () => {
  assert.equal(removeBlankLines("alpha\n\n \n beta\n"), "alpha\n beta");
});

test("removeDuplicateLines keeps first occurrence order", () => {
  assert.equal(removeDuplicateLines("apple\nbanana\napple\nbanana\npear"), "apple\nbanana\npear");
});

test("cleanBulletList removes bullet markers and list numbers", () => {
  assert.equal(
    cleanBulletList("• first item\n- second item\n3. third item\n4) fourth item"),
    "first item\nsecond item\nthird item\nfourth item"
  );
});

test("convertLineBreaks can merge non-empty lines into spaces", () => {
  assert.equal(convertLineBreaks("alpha\n\n beta\n gamma", "spaces"), "alpha beta gamma");
});

test("convertLineBreaks can merge non-empty lines into commas", () => {
  assert.equal(convertLineBreaks("alpha\nbeta\n\n gamma", "commas"), "alpha, beta, gamma");
});

test("convertLineBreaks can expand each line into paragraphs", () => {
  assert.equal(convertLineBreaks("alpha\nbeta", "paragraphs"), "alpha\n\nbeta");
});

test("slugifyText converts headings into lowercase hyphenated slugs", () => {
  assert.equal(slugifyText("Hello, World From Office!"), "hello-world-from-office");
});

test("diffText reports only-in-left and only-in-right lines", () => {
  assert.equal(
    diffText("alpha\nbeta\ngamma", "alpha\ngamma\ndelta"),
    "Common lines: 2\nOnly in first text: 1\nOnly in second text: 1\n\nOnly in first text:\nbeta\n\nOnly in second text:\ndelta"
  );
});

test("sortLines sorts lines alphabetically without losing content", () => {
  assert.equal(sortLines("pear\napple\nbanana"), "apple\nbanana\npear");
});

test("reverseText reverses visible character order", () => {
  assert.equal(reverseText("abc 123"), "321 cba");
});

test("getToolBySlug returns metadata for an existing tool", () => {
  const tool = getToolBySlug("word-counter");

  assert.equal(tool?.name, "Word Counter");
  assert.equal(tool?.mode, "stats");
});

test("getFeaturedTools returns the highest-priority tools first", () => {
  const tools = getFeaturedTools();

  assert.deepEqual(
    tools.map((tool) => tool.slug),
    [
      "word-counter",
      "character-counter",
      "paragraph-counter",
      "sentence-counter",
      "reading-time-estimator",
      "case-converter"
    ]
  );
});

test("getToolsByCategory groups the cleanup tools together", () => {
  const groups = getToolsByCategory();
  const cleanup = groups.find((group) => group.slug === "cleanup");

  assert.deepEqual(
    cleanup?.tools.map((tool) => tool.slug),
    [
      "remove-extra-spaces",
      "remove-blank-lines",
      "remove-duplicate-lines",
      "bullet-list-cleaner"
    ]
  );
});

test("getToolBySlug returns compare-mode metadata for text diff", () => {
  const tool = getToolBySlug("text-diff");

  assert.equal(tool?.mode, "compare");
  assert.equal(tool?.name, "Text Diff");
});

test("exact deduplication preserves order, case and whitespace", () => {
  const input = "Ada\r\n Ada \r\n\r\nBOB\r\nAda\r\nbob";
  assert.equal(removeDuplicateLines(input), "Ada\n Ada \n\nBOB\nbob");
  assert.equal(cleanList(input, { tidy: true }).text, "Ada\nBOB\nbob");
  assert.deepEqual(cleanList(input, { tidy: true, ignoreCase: true }),
    { text: "Ada\nBOB", kept: 2, blanks: 1, duplicates: 3 });
});

test("tidying is idempotent, preserves internal spaces and supports mixed line endings", () => {
  const tidy = text => cleanList(text, { tidy: true });
  const result = tidy(" 张三\r张三\nLee  Joy\nLee Joy\r\n  ");
  assert.equal(result.text, "张三\nLee  Joy\nLee Joy");
  assert.equal(tidy(result.text).text, result.text);
  assert.equal(tidy("").kept, 0);
  assert.equal(tidy(" \r\n ").blanks, 2);
  assert.equal(tidy("item\n".repeat(10000)).duplicates, 9999);
});
