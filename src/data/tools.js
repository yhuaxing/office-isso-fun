export const categories = [
  {
    slug: "count",
    name: "Count & Measure",
    description: "Live writing stats for essays, captions, forms, and content drafts."
  },
  {
    slug: "cleanup",
    name: "Clean Up",
    description: "Normalize copied text from PDFs, websites, exports, and office docs."
  },
  {
    slug: "format",
    name: "Format",
    description: "Standardize casing and structure when text needs to look polished fast."
  },
  {
    slug: "transform",
    name: "Transform",
    description: "Simple one-step text changes for sorting and lightweight experiments."
  }
];

export const priorityOrder = {
  P0: 0,
  P1: 1,
  P2: 2
};

export const tools = [
  {
    slug: "word-counter",
    name: "Word Counter",
    category: "count",
    priority: "P0",
    mode: "stats",
    order: 1,
    title: "Word Counter Online | Free Word, Character, Line & Paragraph Count",
    description: "Count words, characters, lines, and paragraphs instantly with this free online word counter. Paste text and get live stats in your browser.",
    eyebrow: "Word Counter Online",
    heroTitle: "Count words, characters, lines, and paragraphs instantly",
    intro: "Paste any text to get a live word count and supporting writing stats. This tool is useful for essays, resumes, social posts, ad copy, and application forms.",
    shortDescription: "Count words, characters, lines, and paragraphs in real time.",
    inputLabel: "Paste text",
    inputPlaceholder: "Type or paste text here...",
    sampleTitle: "A hyphenated instruction",
    sampleNote: "6 words. Check-in and 9:30. each occupy one space-delimited token. Compare with your editor if an assignment has a hard word limit.",
    sampleText: "Check-in starts at 9:30.\nBring ID.",
    statKeys: ["words", "characters", "compactCharacters", "lines", "paragraphs"],
    highlights: [
      "Live browser-side statistics with no upload step",
      "Useful for essays, resumes, applications, and captions",
      "Counts words, all characters, non-space characters, lines, and paragraphs"
    ],
    steps: [
      "Paste or type the text you want to measure.",
      "Read the live totals for words, characters, lines, and paragraphs.",
      "Edit your text until it matches the limit or structure you need."
    ],
    faqs: [
      {
        question: "What does this word counter measure?",
        answer: "It counts words, all characters, non-space characters, lines, and paragraphs so you can judge text length from multiple angles."
      },
      {
        question: "Does the word counter upload my text?",
        answer: "No. All counting happens in your browser, so the text stays on your device."
      },
      {
        question: "When is this tool useful?",
        answer: "Use it before submitting essays, polishing resumes, checking title limits, or preparing social captions."
      }
    ],
    relatedTools: ["character-counter", "remove-extra-spaces", "case-converter"]
  },
  {
    slug: "character-counter",
    name: "Character Counter",
    category: "count",
    priority: "P0",
    mode: "stats",
    order: 2,
    title: "Character Counter Online | Count Text Length Instantly",
    description: "Use this free online character counter to measure text length, non-space characters, words, lines, and paragraphs in real time.",
    eyebrow: "Character Counter Online",
    heroTitle: "Check text length for titles, bios, and form fields",
    intro: "Measure how long your text is before you submit it anywhere. This page shows character totals with and without spaces, plus word and line counts for quick editing decisions.",
    shortDescription: "Measure text length quickly for social posts, titles, and forms.",
    inputLabel: "Paste text",
    inputPlaceholder: "Paste your text to count characters...",
    sampleTitle: "A two-line bio",
    sampleNote: "7 characters including the space and line break, 5 without whitespace. This counts Unicode code points. A combined emoji can use several.",
    sampleText: "Go 🚀\nOK",
    statKeys: ["characters", "compactCharacters", "words", "lines", "paragraphs"],
    highlights: [
      "Shows both character counts with and without spaces",
      "Fast for forms, bios, ads, and short titles",
      "Also exposes word, line, and paragraph context"
    ],
    steps: [
      "Paste your draft or headline into the field.",
      "Check the total character count and the without-spaces count.",
      "Trim or expand the text until it fits the limit you care about."
    ],
    faqs: [
      {
        question: "Why count characters with and without spaces?",
        answer: "Some platforms count spaces as characters, while others only limit visible letters and symbols. Seeing both numbers helps you trim correctly."
      },
      {
        question: "Who needs a character counter?",
        answer: "This is useful for students, marketers, job seekers, and anyone working with social posts or application fields."
      },
      {
        question: "Is this character counter free?",
        answer: "Yes. You can use it without creating an account or uploading your content."
      }
    ],
    relatedTools: ["word-counter", "case-converter", "remove-blank-lines"]
  },
  {
    slug: "paragraph-counter",
    name: "Paragraph Counter",
    category: "count",
    priority: "P0",
    mode: "stats",
    order: 3,
    title: "Paragraph Counter Online | Count Paragraphs Instantly",
    description: "Count paragraphs in text instantly with this free online paragraph counter. Paste writing and see paragraph, sentence, and word totals in your browser.",
    eyebrow: "Paragraph Counter Online",
    heroTitle: "Count paragraphs without scanning text by hand",
    intro: "Use this paragraph counter to understand how a draft is structured. It is useful for essays, cover letters, reports, and any text where paragraph count matters as much as total words.",
    shortDescription: "Count paragraphs, sentences, words, and lines in one place.",
    inputLabel: "Paste text",
    inputPlaceholder: "Paste writing to count paragraphs...",
    sampleTitle: "Soft wraps and paragraphs",
    sampleNote: "Four lines of writing form two paragraphs. A blank line separates them. Replace it with a single line break and check again.",
    sampleText: "Plan\nOwner\n\nDeadline\nFriday",
    statKeys: ["paragraphs", "sentences", "words", "lines", "characters"],
    highlights: [
      "Quickly shows how many paragraph blocks your draft contains",
      "Useful for essays, reports, applications, and cover letters",
      "Also shows sentences, words, lines, and characters for context"
    ],
    steps: [
      "Paste the writing you want to inspect.",
      "Read the paragraph total and the supporting sentence and word counts.",
      "Adjust the structure until the draft fits the format you need."
    ],
    faqs: [
      {
        question: "How does this paragraph counter define a paragraph?",
        answer: "It treats blocks of text separated by one or more blank lines as separate paragraphs."
      },
      {
        question: "Who needs a paragraph counter?",
        answer: "It is useful for students, job seekers, office workers, and anyone checking the structure of a written draft."
      },
      {
        question: "Does it upload my writing?",
        answer: "No. The counting happens in your browser, so your text stays on your device."
      }
    ],
    relatedTools: ["sentence-counter", "word-counter", "reading-time-estimator"]
  },
  {
    slug: "sentence-counter",
    name: "Sentence Counter",
    category: "count",
    priority: "P0",
    mode: "stats",
    order: 4,
    title: "Sentence Counter Online | Count Sentences Fast",
    description: "Count sentences online for free. Paste text and see sentence, paragraph, and word totals instantly in your browser.",
    eyebrow: "Sentence Counter Online",
    heroTitle: "Count sentences in essays, posts, and drafts instantly",
    intro: "This sentence counter helps you understand how dense or readable a draft feels. It is useful for school writing, resumes, marketing copy, and any text where sentence count matters.",
    shortDescription: "Count sentences, paragraphs, words, and characters instantly.",
    inputLabel: "Paste text",
    inputPlaceholder: "Paste text to count sentences...",
    sampleTitle: "An abbreviation in a note",
    sampleNote: "4 sentence endings are detected. The period after Dr. is included, so check titles and abbreviations before reporting a count.",
    sampleText: "Dr. Lee arrived. Ready? Yes!",
    statKeys: ["sentences", "paragraphs", "words", "lines", "characters"],
    highlights: [
      "Counts sentence-ending punctuation groups in a fast browser-side pass",
      "Useful for editing dense drafts into shorter, clearer writing",
      "Shows paragraph and word totals alongside sentence count"
    ],
    steps: [
      "Paste the text you want to review.",
      "Check the sentence total together with paragraph and word counts.",
      "Edit the draft if you want shorter or fewer sentences."
    ],
    faqs: [
      {
        question: "What counts as a sentence here?",
        answer: "The tool counts sentence-ending punctuation such as periods, question marks, and exclamation marks as sentence boundaries."
      },
      {
        question: "When is a sentence counter useful?",
        answer: "It helps when editing essays, articles, resumes, and other writing where sentence length and pacing matter."
      },
      {
        question: "Is the text processed privately?",
        answer: "Yes. The sentence count is calculated locally in your browser."
      }
    ],
    relatedTools: ["paragraph-counter", "word-counter", "reading-time-estimator"]
  },
  {
    slug: "reading-time-estimator",
    name: "Reading Time Estimator",
    category: "count",
    priority: "P0",
    mode: "stats",
    order: 5,
    title: "Reading Time Estimator Online | Estimate Read Time Fast",
    description: "Estimate reading time online for free. Paste text and see read time, word count, and sentence totals instantly in your browser.",
    eyebrow: "Reading Time Estimator",
    heroTitle: "Estimate how long a text will take to read",
    intro: "This reading time estimator is useful for blog drafts, internal updates, study notes, and product copy. Paste the text to get a quick read-time estimate together with key length metrics.",
    shortDescription: "Estimate read time from text length in one browser-side step.",
    inputLabel: "Paste text",
    inputPlaceholder: "Paste text to estimate reading time...",
    sampleTitle: "A presentation cue",
    sampleNote: "Eight words give an estimate under one minute at 200 words per minute. Budget time separately for the chart and audience response.",
    sampleText: "Pause here. Show the chart. Ask for questions.",
    statKeys: ["readingTime", "words", "sentences", "paragraphs", "characters"],
    highlights: [
      "Estimates reading time from word count with a simple, fast model",
      "Useful for posts, docs, study notes, and landing page copy",
      "Shows supporting counts so you can judge both length and structure"
    ],
    steps: [
      "Paste the text you want to estimate.",
      "Read the estimated reading time and supporting counts.",
      "Shorten or expand the draft depending on how long it should feel to readers."
    ],
    faqs: [
      {
        question: "How is reading time estimated?",
        answer: "The tool uses a simple words-per-minute model to estimate how long an average reader may need."
      },
      {
        question: "Who uses a reading time estimator?",
        answer: "It is useful for content writers, marketers, students, and anyone shaping text for quick reading."
      },
      {
        question: "Does this estimator upload my text?",
        answer: "No. Everything runs locally in the browser."
      }
    ],
    relatedTools: ["word-counter", "sentence-counter", "paragraph-counter"]
  },
  {
    slug: "case-converter",
    name: "Case Converter",
    category: "format",
    priority: "P0",
    mode: "transform",
    order: 6,
    title: "Case Converter Online | Uppercase, Lowercase, Title Case, Sentence Case",
    description: "Convert text to uppercase, lowercase, title case, or sentence case online for free. Everything runs locally in your browser.",
    eyebrow: "Case Converter Online",
    heroTitle: "Convert letter case without editing line by line",
    intro: "Use this case converter to switch text into uppercase, lowercase, title case, or sentence case. It is ideal for headings, product lists, copied notes, and messy draft text.",
    shortDescription: "Switch text to uppercase, lowercase, title case, or sentence case.",
    inputLabel: "Input text",
    inputPlaceholder: "Paste text to convert...",
    outputLabel: "Converted result",
    outputPlaceholder: "Your converted text will appear here...",
    sampleTitle: "Capitalization in a release note",
    sampleNote: "Try Sentence case. API becomes api and Jo becomes jo. Restore acronyms and proper names before sharing the note.",
    sampleText: "REVIEW the API. send to Jo.",
    defaultAction: "case-upper",
    statKeys: ["words", "characters", "lines", "paragraphs", "compactCharacters"],
    actions: [
      { key: "case-upper", label: "UPPERCASE", tone: "primary" },
      { key: "case-lower", label: "lowercase", tone: "secondary" },
      { key: "case-title", label: "Title Case", tone: "secondary" },
      { key: "case-sentence", label: "Sentence case", tone: "secondary" }
    ],
    highlights: [
      "Switch between four common capitalization styles in one place",
      "Useful for headlines, notes, copied lists, and cleanup work",
      "Copy the converted result in one click"
    ],
    steps: [
      "Paste the text that needs formatting into the input field.",
      "Choose the case style you want to apply.",
      "Review the result, then copy it back into your document or CMS."
    ],
    faqs: [
      {
        question: "Which case style should I use?",
        answer: "Use uppercase for emphasis, lowercase for normalization, title case for headings, and sentence case for natural reading."
      },
      {
        question: "Does this case converter keep my text private?",
        answer: "Yes. The conversion happens inside your browser and the text is not sent anywhere."
      },
      {
        question: "Can I copy the result in one click?",
        answer: "Yes. After converting, use the copy button to place the output on your clipboard."
      }
    ],
    relatedTools: ["remove-extra-spaces", "word-counter", "sort-text"]
  },
  {
    slug: "remove-extra-spaces",
    name: "Remove Extra Spaces",
    category: "cleanup",
    priority: "P0",
    mode: "transform",
    order: 7,
    title: "Remove Extra Spaces from Text Online",
    description: "Remove extra spaces from text online for free. Clean messy copied content while keeping line breaks and structure readable.",
    eyebrow: "Remove Extra Spaces",
    heroTitle: "Clean pasted text by removing repeated spaces",
    intro: "This tool collapses repeated spaces and tabs so copied content becomes easier to read, edit, and reuse. It works well for text from PDFs, websites, notes, and office documents.",
    shortDescription: "Clean copied text from documents, PDFs, or websites by collapsing repeated spaces.",
    inputLabel: "Input text",
    inputPlaceholder: "Paste messy text here...",
    outputLabel: "Cleaned result",
    outputPlaceholder: "The cleaned result appears here...",
    sampleTitle: "Pasted inventory",
    sampleNote: "Each line is trimmed. The tab after North becomes a single space. Keep a separate copy if you still need the column boundary.",
    sampleText: "  North\t12   units\nSouth    8 units  ",
    defaultAction: "remove-extra-spaces",
    live: true,
    actions: [
      { key: "remove-extra-spaces", label: "Remove Extra Spaces", tone: "primary" }
    ],
    highlights: [
      "Collapses repeated spaces and tabs while keeping line breaks",
      "Useful after copying text from PDFs, websites, and emails",
      "Runs instantly in the browser with no upload"
    ],
    steps: [
      "Paste the messy text into the left input area.",
      "The cleaned result updates automatically as you type or paste.",
      "Copy the normalized version back into your document."
    ],
    faqs: [
      {
        question: "What counts as an extra space?",
        answer: "Repeated spaces and tabs between words are collapsed into a single space. Line breaks remain in place so the text stays readable."
      },
      {
        question: "Why use this tool instead of manual editing?",
        answer: "It saves time when a whole block of copied text has inconsistent spacing that would be tedious to fix by hand."
      },
      {
        question: "Can I use it on long text?",
        answer: "Yes. For normal office and writing tasks, browser-side cleanup is fast and immediate."
      }
    ],
    relatedTools: ["remove-blank-lines", "remove-duplicate-lines", "word-counter"]
  },
  {
    slug: "remove-blank-lines",
    name: "Remove Blank Lines",
    category: "cleanup",
    priority: "P0",
    mode: "transform",
    order: 8,
    title: "Remove Blank Lines from Text Online",
    description: "Delete blank lines from text online for free. Clean copied notes, scripts, and pasted content directly in your browser.",
    eyebrow: "Remove Blank Lines",
    heroTitle: "Delete empty lines from copied text in one step",
    intro: "Use this blank line remover to tighten up scripts, notes, lists, or exports with too much vertical space. Empty and whitespace-only lines are removed while the rest of the content stays in order.",
    shortDescription: "Delete empty lines from notes, scripts, and copied content without manual editing.",
    inputLabel: "Input text",
    inputPlaceholder: "Paste text with empty lines...",
    outputLabel: "Cleaned result",
    outputPlaceholder: "Blank-line-free text appears here...",
    sampleTitle: "Indented names",
    sampleNote: "The two whitespace-only lines disappear. Leading spaces on the name lines stay in place, which is useful for indented outlines.",
    sampleText: "Name\n \t\n  Ada\n\n  Jo",
    defaultAction: "remove-blank-lines",
    live: true,
    actions: [
      { key: "remove-blank-lines", label: "Remove Blank Lines", tone: "primary" }
    ],
    highlights: [
      "Removes empty and whitespace-only lines",
      "Keeps the order of the remaining content untouched",
      "Useful for notes, exports, and copied document text"
    ],
    steps: [
      "Paste the text that contains extra empty lines.",
      "The output updates immediately with blank lines removed.",
      "Copy the cleaned result or continue with another cleanup tool."
    ],
    faqs: [
      {
        question: "Does this tool remove lines that only contain spaces?",
        answer: "Yes. Whitespace-only lines are treated as blank and removed from the result."
      },
      {
        question: "Will it change the order of my text?",
        answer: "No. It only removes blank lines and leaves the remaining lines in the original sequence."
      },
      {
        question: "Who uses a blank line remover?",
        answer: "Students, office workers, and content editors often use it after pasting text from PDFs, emails, or long documents."
      }
    ],
    relatedTools: ["remove-extra-spaces", "remove-duplicate-lines", "sort-text"]
  },
  {
    slug: "remove-duplicate-lines",
    name: "Remove Duplicate Lines",
    category: "cleanup",
    priority: "P1",
    mode: "transform",
    order: 9,
    title: "Remove Duplicate Lines from Text Online",
    description: "Remove duplicate lines from text online while keeping the first occurrence order. Clean lists, exports, and copied data in your browser.",
    eyebrow: "Remove Duplicate Lines",
    heroTitle: "Remove duplicate lines from a list",
    intro: "This duplicate line remover is useful for cleaning copied lists, tag sets, email lists, or repeated notes. It keeps the first version of each line and removes later duplicates.",
    shortDescription: "Paste one item per line. Keep the first occurrence in its original order.",
    inputLabel: "Input text",
    inputPlaceholder: "Paste one item per line...",
    outputLabel: "Unique lines",
    outputPlaceholder: "Unique lines appear here...",
    sampleTitle: "Two columns and a trailing space",
    sampleNote: "Keep 6 lines with both options off, 4 after trimming and 3 if you also ignore case. Both 0012 regions survive. A9 and a9 merge only with Ignore case.",
    sampleText: "0012\tNorth\n0012\tSouth\n0012\tNorth\nA9\tWest\na9\tWest\nA9\tWest \n\n0012\tNorth",
    defaultAction: "remove-duplicate-lines",
    live: true,
    actions: [
      { key: "remove-duplicate-lines", label: "Remove Duplicates", tone: "primary" }
    ],
    highlights: [
      "Preserves the first occurrence order instead of sorting",
      "Useful for copied lists, tags, names, and checklist items",
      "Runs locally and updates as you type"
    ],
    steps: [
      "Place each item you want to clean on its own line.",
      "Paste the list into the input field.",
      "Copy the unique-line result after duplicates are removed."
    ],
    faqs: [
      {
        question: "How do spaces and capital letters affect matching?",
        answer: "By default each line must match exactly, including spaces. Try the sample and enable trimming to get Ada, BOB and bob on separate lines. Enable Ignore case to keep only Ada and BOB. Spaces inside a name stay intact. Reset options to return to exact matching."
      },
      {
        question: "Does it sort the lines too?",
        answer: "No. It only removes repeated lines and preserves the order of the first occurrence."
      },
      {
        question: "Can I use it for copied lists?",
        answer: "Yes. It works best when each item is on its own line, such as names, tags, or checklist entries."
      },
      {
        question: "Is the result private?",
        answer: "Yes. The cleanup runs locally in your browser."
      }
    ],
    relatedTools: ["sort-text", "remove-blank-lines", "reverse-text"]
  },
  {
    slug: "sort-text",
    name: "Sort Text",
    category: "transform",
    priority: "P1",
    mode: "transform",
    order: 10,
    title: "Sort Text Lines Online | Alphabetize Text Quickly",
    description: "Sort text lines online for free. Alphabetize copied lists, keywords, and notes directly in your browser.",
    eyebrow: "Sort Text",
    heroTitle: "Alphabetize line-based text in one click",
    intro: "Sort text online when you need copied lists, keywords, or entries to appear in a cleaner order. Each line is treated as one sortable item.",
    shortDescription: "Alphabetize line-based text for cleaner review and scanning.",
    inputLabel: "Input text",
    inputPlaceholder: "Paste one item per line...",
    outputLabel: "Sorted result",
    outputPlaceholder: "Sorted lines appear here...",
    sampleTitle: "Numbered slides",
    sampleNote: "Slide 2 comes before Slide 10. Both copies of Slide 2 remain. Remove duplicates separately if each slide needs just one entry.",
    sampleText: "Slide 10\nSlide 2\nSlide 1\nSlide 2",
    defaultAction: "sort-text",
    live: true,
    actions: [
      { key: "sort-text", label: "Sort Text", tone: "primary" }
    ],
    highlights: [
      "Alphabetizes each line as one sortable item",
      "Handy for keywords, tags, copied notes, and checklist cleanup",
      "Works instantly in the browser with no extra setup"
    ],
    steps: [
      "Put each item on its own line in the input area.",
      "Watch the list sort automatically or trigger the sort button.",
      "Copy the cleaned order into your spreadsheet, doc, or CMS."
    ],
    faqs: [
      {
        question: "How does the sort work?",
        answer: "The tool sorts each line alphabetically and keeps the result line by line, which is ideal for list cleanup."
      },
      {
        question: "Can I sort keywords or tags?",
        answer: "Yes. If every keyword is on its own line, this is a simple way to make the list easier to scan."
      },
      {
        question: "Does it upload my list?",
        answer: "No. Sorting happens locally in the browser."
      }
    ],
    relatedTools: ["remove-duplicate-lines", "remove-extra-spaces", "case-converter"]
  },
  {
    slug: "reverse-text",
    name: "Reverse Text",
    category: "transform",
    priority: "P2",
    mode: "transform",
    order: 11,
    title: "Reverse Text Online | Flip Text Character Order",
    description: "Reverse text online for free. Flip the character order of any word, sentence, or short block of text in your browser.",
    eyebrow: "Reverse Text",
    heroTitle: "Reverse characters for quick text experiments",
    intro: "Use this tool to reverse the order of characters in a word, sentence, or short text block. It is simple, fast, and useful for playful text transformations or quick checks.",
    shortDescription: "Reverse the order of characters in a short block of text instantly.",
    inputLabel: "Input text",
    inputPlaceholder: "Paste text to reverse...",
    outputLabel: "Reversed result",
    outputPlaceholder: "Reversed text appears here...",
    sampleTitle: "Two storage labels",
    sampleNote: "The result starts with 3 niB. The operation reverses the complete sequence, including newlines. Keep a copy before using it with combined emoji.",
    sampleText: "Rack 12\nBin 3",
    defaultAction: "reverse-text",
    live: true,
    actions: [
      { key: "reverse-text", label: "Reverse Text", tone: "primary" }
    ],
    highlights: [
      "Reverses letters, spaces, and punctuation together",
      "Useful for quick checks, experiments, and playful transforms",
      "Lightweight, private, and immediate"
    ],
    steps: [
      "Paste the text you want to reverse.",
      "Read the mirrored character order in the output field.",
      "Copy the result if you need to reuse or inspect it elsewhere."
    ],
    faqs: [
      {
        question: "What does reverse text do?",
        answer: "It flips the order of characters from end to start. Letters, spaces, and punctuation are all reversed in the output."
      },
      {
        question: "When is reverse text useful?",
        answer: "It can be used for quick experiments, playful formatting, or checking how text behaves in transformed form."
      },
      {
        question: "Is the tool free?",
        answer: "Yes. It works directly in the browser with no login or upload."
      }
    ],
    relatedTools: ["sort-text", "case-converter", "word-counter"]
  },
  {
    slug: "line-break-converter",
    name: "Line Break Converter",
    category: "transform",
    priority: "P1",
    mode: "transform",
    order: 12,
    title: "Line Break Converter Online | Convert New Lines Fast",
    description: "Convert line breaks online for free. Turn line-based text into spaces, commas, or paragraph blocks directly in your browser.",
    eyebrow: "Line Break Converter",
    heroTitle: "Convert line breaks into the format you need",
    intro: "Use this line break converter when copied text needs a different shape. You can merge lines into spaces, turn them into a comma-separated list, or expand them into paragraph blocks without editing by hand.",
    shortDescription: "Convert line-based text into spaces, commas, or paragraph blocks.",
    inputLabel: "Input text",
    inputPlaceholder: "Paste text with line breaks...",
    outputLabel: "Converted result",
    outputPlaceholder: "Converted text appears here...",
    sampleTitle: "City and country pairs",
    sampleNote: "Choose To Commas. The result contains three commas for two locations. Use To Paragraphs to keep each pair distinct. The comma option does not quote CSV fields.",
    sampleText: "Paris, France\n\nLima, Peru",
    defaultAction: "line-break-spaces",
    live: true,
    statKeys: ["lines", "words", "paragraphs", "characters", "compactCharacters"],
    actions: [
      { key: "line-break-spaces", label: "To Spaces", tone: "primary" },
      { key: "line-break-commas", label: "To Commas", tone: "secondary" },
      { key: "line-break-paragraphs", label: "To Paragraphs", tone: "secondary" }
    ],
    highlights: [
      "Changes line-based text into a new output shape in one step",
      "Useful for copied lists, notes, exports, and form-field cleanup",
      "Supports spaces, comma lists, and paragraph-style output"
    ],
    steps: [
      "Paste the line-based text into the input field.",
      "Choose the output style you want.",
      "Copy the converted result into your document, form, or editor."
    ],
    faqs: [
      {
        question: "What can this line break converter do?",
        answer: "It can merge non-empty lines into spaces, join them as a comma-separated list, or turn each line into its own paragraph block."
      },
      {
        question: "When is a line break converter useful?",
        answer: "It helps when copied text has the right words but the wrong layout for forms, notes, spreadsheets, or publishing tools."
      },
      {
        question: "Does it upload my text?",
        answer: "No. The conversion happens locally in your browser."
      }
    ],
    relatedTools: ["remove-blank-lines", "remove-extra-spaces", "sort-text"]
  },
  {
    slug: "bullet-list-cleaner",
    name: "Bullet List Cleaner",
    category: "cleanup",
    priority: "P1",
    mode: "transform",
    order: 13,
    title: "Bullet List Cleaner Online | Clean Copied Lists Fast",
    description: "Clean bullet lists online for free. Remove bullets, numbering, and messy list markers from copied text directly in your browser.",
    eyebrow: "Bullet List Cleaner",
    heroTitle: "Clean copied bullet lists without editing line by line",
    intro: "Use this bullet list cleaner when copied lists come from slides, docs, PDFs, or web pages with messy markers. It strips common bullets and numbering so the text is easier to reuse.",
    shortDescription: "Remove bullets and numbering from copied lists in one step.",
    inputLabel: "Input list",
    inputPlaceholder: "Paste a bullet or numbered list...",
    outputLabel: "Cleaned list",
    outputPlaceholder: "Cleaned list items appear here...",
    sampleTitle: "An unpacking checklist",
    sampleNote: "The list markers disappear and the date survives. Check numbered product labels such as 12. Blue, since a number followed by a period and space looks like a marker.",
    sampleText: "1. Open the box\n• Check seal\n2026-04 receipt",
    defaultAction: "clean-bullet-list",
    live: true,
    actions: [
      { key: "clean-bullet-list", label: "Clean List", tone: "primary" }
    ],
    statKeys: ["lines", "words", "characters", "compactCharacters", "paragraphs"],
    highlights: [
      "Removes common bullet symbols and list numbering",
      "Useful for copied lists from slides, PDFs, docs, and web pages",
      "Keeps the actual list content while cleaning the leading markers"
    ],
    steps: [
      "Paste the list you want to clean.",
      "Watch the output update with bullets and numbering removed.",
      "Copy the cleaned list into your document, sheet, or note."
    ],
    faqs: [
      {
        question: "What kinds of list markers can it remove?",
        answer: "It removes common bullets such as dashes and dots, along with simple numbered list formats like 1. and 1)."
      },
      {
        question: "When is a bullet list cleaner useful?",
        answer: "It helps when copied lists look messy and need to be reused in a cleaner format elsewhere."
      },
      {
        question: "Does it upload my list?",
        answer: "No. The cleanup happens locally in your browser."
      }
    ],
    relatedTools: ["remove-duplicate-lines", "line-break-converter", "remove-extra-spaces"]
  },
  {
    slug: "text-case-normalizer",
    name: "Text Case Normalizer",
    category: "format",
    priority: "P1",
    mode: "transform",
    order: 14,
    title: "Text Case Normalizer Online | Clean Weird Capitalization",
    description: "Normalize weird capitalization online for free. Clean inconsistent title-style text directly in your browser.",
    eyebrow: "Text Case Normalizer",
    heroTitle: "Normalize inconsistent capitalization into cleaner title-style text",
    intro: "This text case normalizer is useful when copied headings or titles have random capital letters. It keeps major words capitalized while lowering common short joiners for a cleaner result.",
    shortDescription: "Normalize messy capitalization into cleaner title-style text.",
    inputLabel: "Input text",
    inputPlaceholder: "Paste text with inconsistent capitalization...",
    outputLabel: "Normalized result",
    outputPlaceholder: "Normalized title-style text appears here...",
    sampleTitle: "An editorial heading",
    sampleNote: "The normalized heading reads A Map of the City and the Sea. The first word is capitalized, while short connecting words inside the heading stay lowercase.",
    sampleText: "a MAP of THE city and THE sea",
    defaultAction: "normalize-text-case",
    live: true,
    actions: [
      { key: "normalize-text-case", label: "Normalize Case", tone: "primary" }
    ],
    statKeys: ["words", "characters", "compactCharacters", "lines", "paragraphs"],
    highlights: [
      "Repairs inconsistent capitalization in copied titles and headings",
      "Keeps common short words lowercased in the middle of the text",
      "Useful for titles, headings, and product names that need cleanup"
    ],
    steps: [
      "Paste the title or heading that looks inconsistently capitalized.",
      "Read the normalized result in the output field.",
      "Copy the cleaned title back into your CMS, doc, or presentation."
    ],
    faqs: [
      {
        question: "How is this different from the regular case converter?",
        answer: "It is designed to normalize messy title-style text rather than simply convert everything to upper, lower, or plain title case."
      },
      {
        question: "When should I use a text case normalizer?",
        answer: "Use it when copied titles or headings have random capitalization that looks unpolished."
      },
      {
        question: "Is the text processed privately?",
        answer: "Yes. The normalization happens entirely in your browser."
      }
    ],
    relatedTools: ["case-converter", "slug-generator", "bullet-list-cleaner"]
  },
  {
    slug: "slug-generator",
    name: "Slug Generator",
    category: "transform",
    priority: "P1",
    mode: "transform",
    order: 15,
    title: "Slug Generator Online | Convert Titles To URL Slugs",
    description: "Generate URL slugs online for free. Convert titles and headings into lowercase hyphenated slugs directly in your browser.",
    eyebrow: "Slug Generator",
    heroTitle: "Turn titles into clean lowercase URL slugs",
    intro: "This slug generator converts a title or heading into a simple URL-friendly slug. It removes punctuation, normalizes spacing, and joins words with hyphens.",
    shortDescription: "Convert titles and headings into clean URL slugs.",
    inputLabel: "Input title",
    inputPlaceholder: "Paste a title or heading...",
    outputLabel: "Generated slug",
    outputPlaceholder: "Your URL slug appears here...",
    sampleTitle: "A multilingual page title",
    sampleNote: "The result is cafe-tea-2026. Accents are simplified and Chinese characters drop out. Check for collisions and add a distinguishing term before publishing.",
    sampleText: "Café & Tea — 春季 2026",
    defaultAction: "slugify-text",
    live: true,
    actions: [
      { key: "slugify-text", label: "Generate Slug", tone: "primary" }
    ],
    statKeys: ["words", "characters", "compactCharacters", "lines", "paragraphs"],
    highlights: [
      "Converts titles into lowercase hyphenated slugs",
      "Removes punctuation and repeated separators automatically",
      "Useful for blog posts, docs, product names, and content URLs"
    ],
    steps: [
      "Paste the title you want to convert.",
      "Read the generated slug in the output field.",
      "Copy the slug into your CMS, blog, or website setup."
    ],
    faqs: [
      {
        question: "What does this slug generator do?",
        answer: "It turns a title into a lowercase, hyphen-separated string that is easier to use in URLs."
      },
      {
        question: "When is a slug generator useful?",
        answer: "It is useful for blog posts, help docs, landing pages, and any place where a clean URL slug is needed."
      },
      {
        question: "Does it upload the title anywhere?",
        answer: "No. The slug is generated locally in your browser."
      }
    ],
    relatedTools: ["text-case-normalizer", "case-converter", "line-break-converter"]
  },
  {
    slug: "text-diff",
    name: "Text Diff",
    category: "transform",
    priority: "P2",
    mode: "compare",
    order: 16,
    title: "Text Diff Online | Compare Two Text Blocks Fast",
    description: "Compare two text blocks online for free. See common lines and lines unique to each text directly in your browser.",
    eyebrow: "Text Diff",
    heroTitle: "Compare two lists line by line",
    intro: "This text diff tool provides a lightweight comparison summary for two text blocks. It highlights the lines they share and the lines that only appear on one side, which is useful for notes, drafts, and copied lists.",
    shortDescription: "See which lines appear in only one list. Order, duplicates and surrounding spaces are ignored.",
    inputLabel: "First text",
    inputPlaceholder: "Paste the first text block...",
    compareLabel: "Second text",
    comparePlaceholder: "Paste the second text block...",
    outputLabel: "Diff summary",
    outputPlaceholder: "The comparison summary appears here...",
    sampleTitle: "Reordered release lists",
    sampleNote: "Two distinct lines are shared. Gamma appears only in the first list and Delta only in the second. Order and repeated Beta lines do not create additional differences.",
    sampleText: "Alpha\nBeta\nBeta\nGamma",
    secondarySampleText: "Beta\nAlpha\nDelta",
    defaultAction: "text-diff",
    live: true,
    actions: [
      { key: "text-diff", label: "Compare Text", tone: "primary" }
    ],
    highlights: [
      "Shows shared lines plus lines unique to each text block",
      "Useful for drafts, notes, copied lists, and quick content comparisons",
      "Keeps the comparison lightweight and browser-side"
    ],
    steps: [
      "Paste the first text block into the first field.",
      "Paste the second text block into the second field.",
      "Read the comparison summary and the unique lines in the output panel."
    ],
    faqs: [
      {
        question: "What does this text diff compare?",
        answer: "It compares line-based text and reports common lines, lines only in the first text, and lines only in the second text."
      },
      {
        question: "When is this lightweight diff useful?",
        answer: "It helps when you need a quick summary comparison rather than a heavy developer-style diff tool."
      },
      {
        question: "Does it upload either text block?",
        answer: "No. The comparison happens locally in your browser."
      }
    ],
    relatedTools: ["remove-duplicate-lines", "sort-text", "line-break-converter"]
  }
];
