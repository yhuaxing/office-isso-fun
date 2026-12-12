const LINE_BREAK = /\r?\n/;
const WORD_SEPARATOR = /\s+/;
const TITLE_SMALL_WORDS = new Set([
  "a",
  "an",
  "and",
  "as",
  "at",
  "but",
  "by",
  "for",
  "from",
  "in",
  "nor",
  "of",
  "on",
  "or",
  "per",
  "the",
  "to",
  "vs",
  "via"
]);

function splitLines(text) {
  return text.split(LINE_BREAK);
}

function normalizeLineEndings(text) {
  return text.replace(/\r\n/g, "\n");
}

export function countWords(text) {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(WORD_SEPARATOR).length : 0;
}

export function countCharacters(text) {
  return Array.from(text).length;
}

export function countCharactersNoSpaces(text) {
  return Array.from(text.replace(/\s/g, "")).length;
}

export function countLines(text) {
  if (!text.trim()) {
    return 0;
  }

  return splitLines(normalizeLineEndings(text)).length;
}

export function countParagraphs(text) {
  const trimmed = text.trim();
  if (!trimmed) {
    return 0;
  }

  return trimmed.split(/\n\s*\n+/).length;
}

export function countSentences(text) {
  const trimmed = text.trim();
  if (!trimmed) {
    return 0;
  }

  const matches = trimmed.match(/[.!?]+(?:["')\]]+)?(?=\s|$)/g);

  return matches ? matches.length : 1;
}

export function estimateReadingTime(text) {
  const words = countWords(text);
  if (words === 0) {
    return "0 min";
  }

  const minutes = words / 200;

  if (minutes < 1) {
    return "< 1 min";
  }

  return `${Math.ceil(minutes)} min`;
}

export function convertCase(text, mode) {
  if (mode === "upper") {
    return text.toUpperCase();
  }

  if (mode === "lower") {
    return text.toLowerCase();
  }

  if (mode === "title") {
    return text.toLowerCase().replace(/(^|[\s-_([{])([^\s-_([{])/g, (match, prefix, letter) => {
      return `${prefix}${letter.toUpperCase()}`;
    });
  }

  if (mode === "sentence") {
    return text
      .toLowerCase()
      .replace(/(^\s*[a-z])|([.!?]\s+[a-z])/g, (segment) => segment.toUpperCase());
  }

  return text;
}

export function normalizeTextCase(text) {
  const trimmed = text.trim();
  if (!trimmed) {
    return "";
  }

  const words = trimmed
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  return words
    .map((word, index) => {
      if (index !== 0 && index !== words.length - 1 && TITLE_SMALL_WORDS.has(word)) {
        return word;
      }

      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

export function removeExtraSpaces(text) {
  return splitLines(normalizeLineEndings(text))
    .map((line) => line.replace(/[^\S\n]+/g, " ").trim())
    .join("\n");
}

export function removeBlankLines(text) {
  return splitLines(normalizeLineEndings(text))
    .filter((line) => line.trim() !== "")
    .join("\n");
}

export function cleanList(text, { tidy = false, ignoreCase = false } = {}) {
  const seen = new Set();
  const kept = [];
  const lines = text ? text.split(/\r\n?|\n/) : [];
  let blanks = 0;
  let duplicates = 0;
  for (const raw of lines) {
    const line = tidy ? raw.trim() : raw;
    if (tidy && !line) {
      blanks++;
      continue;
    }
    const key = ignoreCase ? line.toLowerCase() : line;
    if (seen.has(key)) {
      duplicates++;
      continue;
    }
    seen.add(key);
    kept.push(line);
  }
  return { text: kept.join("\n"), kept: kept.length, blanks, duplicates };
}

export function removeDuplicateLines(text) {
  return cleanList(text).text;
}

export function cleanBulletList(text) {
  return splitLines(normalizeLineEndings(text))
    .map((line) => line.replace(/^\s*(?:[-*+•▪◦▸►]|\d+[.)]|[a-zA-Z][.)])\s+/, "").trim())
    .filter(Boolean)
    .join("\n");
}

export function convertLineBreaks(text, mode) {
  const lines = splitLines(normalizeLineEndings(text))
    .map((line) => line.trim())
    .filter(Boolean);

  if (mode === "spaces") {
    return lines.join(" ");
  }

  if (mode === "commas") {
    return lines.join(", ");
  }

  if (mode === "paragraphs") {
    return lines.join("\n\n");
  }

  return text;
}

export function slugifyText(text) {
  return text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

export function diffText(firstText, secondText) {
  const firstLines = splitLines(normalizeLineEndings(firstText))
    .map((line) => line.trim())
    .filter(Boolean);
  const secondLines = splitLines(normalizeLineEndings(secondText))
    .map((line) => line.trim())
    .filter(Boolean);

  const secondSet = new Set(secondLines);
  const firstSet = new Set(firstLines);
  const onlyInFirst = [...firstSet].filter((line) => !secondSet.has(line));
  const onlyInSecond = [...secondSet].filter((line) => !firstSet.has(line));
  const common = [...firstSet].filter((line) => secondSet.has(line));

  return [
    `Common lines: ${common.length}`,
    `Only in first text: ${onlyInFirst.length}`,
    `Only in second text: ${onlyInSecond.length}`,
    "",
    "Only in first text:",
    onlyInFirst.join("\n") || "None",
    "",
    "Only in second text:",
    onlyInSecond.join("\n") || "None"
  ].join("\n");
}

export function sortLines(text) {
  return splitLines(normalizeLineEndings(text))
    .sort((left, right) => left.localeCompare(right, "en", { sensitivity: "base", numeric: true }))
    .join("\n");
}

export function reverseText(text) {
  return Array.from(text).reverse().join("");
}
