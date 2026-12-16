import { count } from "../lib/count.js";
import {
  convertCase,
  countCharacters,
  countCharactersNoSpaces,
  countLines,
  countParagraphs,
  countSentences,
  countWords,
  estimateReadingTime,
  normalizeTextCase,
  removeBlankLines,
  cleanList,
  removeExtraSpaces,
  cleanBulletList,
  convertLineBreaks,
  slugifyText,
  diffText,
  reverseText,
  sortLines
} from "../lib/text-tools.js";

const processors = {
  "case-upper": (text) => convertCase(text, "upper"),
  "case-lower": (text) => convertCase(text, "lower"),
  "case-title": (text) => convertCase(text, "title"),
  "case-sentence": (text) => convertCase(text, "sentence"),
  "normalize-text-case": normalizeTextCase,
  "remove-extra-spaces": removeExtraSpaces,
  "remove-blank-lines": removeBlankLines,
  "clean-bullet-list": cleanBulletList,
  "line-break-spaces": (text) => convertLineBreaks(text, "spaces"),
  "line-break-commas": (text) => convertLineBreaks(text, "commas"),
  "line-break-paragraphs": (text) => convertLineBreaks(text, "paragraphs"),
  "slugify-text": slugifyText,
  "text-diff": (firstText, secondText) => diffText(firstText, secondText),
  "sort-text": sortLines,
  "reverse-text": reverseText
};

const stats = {
  words: countWords,
  characters: countCharacters,
  compactCharacters: countCharactersNoSpaces,
  lines: countLines,
  paragraphs: countParagraphs,
  sentences: countSentences,
  readingTime: estimateReadingTime
};

for (const root of document.querySelectorAll("[data-tool-root]")) {
  const source = root.querySelector("[data-source]");
  const compareSource = root.querySelector("[data-compare-source]");
  const output = root.querySelector("[data-output]");
  const applyButtons = root.querySelectorAll("[data-apply]");
  const copyButton = root.querySelector("[data-copy-output]");
  const clearButton = root.querySelector("[data-clear]");
  const sampleButton = root.querySelector("[data-sample]");
  const statNodes = root.querySelectorAll("[data-stat]");
  const status = root.querySelector("[data-status]");
  const sampleText = root.getAttribute("data-sample-text") || "";
  const secondarySampleText = root.getAttribute("data-secondary-sample-text") || "";
  const tidy = root.querySelector("[data-tidy]");
  const ignoreCase = root.querySelector("[data-ignore-case]");
  const summary = root.querySelector("[data-list-summary]");
  const live = root.getAttribute("data-live") === "true";

  const tool = root.dataset.tool;
  const mark = stage => count(tool, stage);
  mark("view");

  let sample = false;
  let hasResult = false;

  function measure(update) {
    const started = !sample && Boolean(source?.value.trim() || compareSource?.value.trim());
    const enough = started && Boolean(source?.value.trim()) &&
      (!compareSource || Boolean(compareSource.value.trim()));
    if (started) mark("start");
    hasResult = false;
    try {
      update();
      hasResult = enough && (!output || Boolean(output.value));
      if (hasResult) mark("ready");
    } catch (error) {
      if (started) mark("error");
      throw error;
    }
  }

  function setStatus(message) {
    if (status) {
      status.textContent = message;
    }
  }

  function updateStats() {
    if (!source) {
      return;
    }

    for (const node of statNodes) {
      const key = node.getAttribute("data-stat");
      const calculate = key ? stats[key] : null;

      if (calculate) {
        node.textContent = String(calculate(source.value));
      }
    }
  }

  function applyProcessor(processorKey) {
    if (!source || !output) {
      return;
    }

    if (processorKey === "remove-duplicate-lines" && summary) {
      const result = cleanList(source.value, { tidy: tidy.checked, ignoreCase: ignoreCase.checked });
      output.value = result.text;
      summary.textContent = "Kept " + result.kept + " · Duplicates removed " + result.duplicates +
        " · Empty rows trimmed " + result.blanks;
      setStatus("");
      return;
    }

    const processor = processors[processorKey];

    if (!processor) {
      return;
    }

    output.value = processor(source.value, compareSource?.value || "");
    setStatus("Result updated and ready to copy.");
  }

  function handleLiveUpdate() {
    measure(updateLiveResult);
  }

  function updateLiveResult() {
    updateStats();

    if (live && output) {
      const action = root.getAttribute("data-default-action");
      if (action) {
        applyProcessor(action);
      }
    }
  }

  tidy?.addEventListener("change", handleLiveUpdate);
  ignoreCase?.addEventListener("change", handleLiveUpdate);
  root.querySelector("[data-reset-options]")?.addEventListener("click", () => {
    tidy.checked = false;
    ignoreCase.checked = false;
    handleLiveUpdate();
  });

  function handleInput() {
    sample = false;
    if (!live && output) {
      output.value = "";
      setStatus("");
    }
    handleLiveUpdate();
  }

  source?.addEventListener("input", handleInput);
  compareSource?.addEventListener("input", handleInput);

  clearButton?.addEventListener("click", () => {
    sample = false;
    hasResult = false;
    if (source) {
      source.value = "";
    }

    if (output) {
      output.value = "";
    }
    if (compareSource) {
      compareSource.value = "";
    }

    updateStats();
    if (summary) handleLiveUpdate();
    setStatus("Text cleared.");
  });

  sampleButton?.addEventListener("click", () => {
    if (!sample && (source?.value || compareSource?.value)) {
      setStatus("Your text is still here. Copy it somewhere safe and clear the fields to load a sample.");
      return;
    }
    if (tidy) tidy.checked = false;
    if (ignoreCase) ignoreCase.checked = false;
    sample = true;
    hasResult = false;
    if (output) output.value = "";
    if (source) {
      source.value = sampleText;
    }
    if (compareSource && secondarySampleText) {
      compareSource.value = secondarySampleText;
    }

    updateStats();

    if (live && output) {
      const action = root.getAttribute("data-default-action");
      if (action) {
        applyProcessor(action);
      }
    }

    setStatus("Sample loaded. Check the example below.");
    source?.focus({ preventScroll: true });
  });

  for (const button of applyButtons) {
    button.addEventListener("click", () => {
      const action = button.getAttribute("data-apply");
      if (action) {
        root.setAttribute("data-default-action", action);
        measure(() => applyProcessor(action));
      }
    });
  }

  copyButton?.addEventListener("click", async () => {
    if (!output?.value) {
      setStatus("There is no result to copy yet.");
      return;
    }

    const realResult = hasResult;
    try {
      await navigator.clipboard.writeText(output.value);
      if (realResult) mark("copy");
      setStatus("Result copied to your clipboard.");
    } catch {
      if (realResult) mark("copy_error");
      output.focus();
      output.select();
      setStatus("Clipboard access failed. Please copy the result manually.");
    }
  });

  updateStats();

  if (live && output) {
    const action = root.getAttribute("data-default-action");
    if (action) {
      applyProcessor(action);
    }
  }
}
