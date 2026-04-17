import { categories, priorityOrder, tools } from "../data/tools.js";

function sortTools(left, right) {
  const priorityGap = priorityOrder[left.priority] - priorityOrder[right.priority];

  if (priorityGap !== 0) {
    return priorityGap;
  }

  return left.order - right.order;
}

export function getAllTools() {
  return [...tools].sort(sortTools);
}

export function getToolBySlug(slug) {
  return tools.find((tool) => tool.slug === slug);
}

export function getFeaturedTools(limit = 6) {
  return getAllTools().slice(0, limit);
}

export function getToolsByCategory() {
  const orderedTools = getAllTools();

  return categories
    .map((category) => ({
      ...category,
      tools: orderedTools.filter((tool) => tool.category === category.slug)
    }))
    .filter((group) => group.tools.length > 0);
}

export function getRelatedTools(slugs = []) {
  return slugs
    .map((slug) => getToolBySlug(slug))
    .filter(Boolean);
}

export const siteMeta = {
  brand: "office.isso.fun",
  title: "Office Isso Fun",
  description:
    "Free online office text tools for counting, formatting, and cleaning pasted content directly in your browser.",
  nav: [
    { href: "/", label: "Home" },
    { href: "/tools/", label: "Tools" },
    { href: "/about/", label: "About" },
    { href: "/privacy-policy/", label: "Privacy" }
  ],
  heroStats: [
    { value: "16", label: "search-ready tools now live in the first public batch" },
    { value: "0", label: "uploads, accounts, or server-side text storage" },
    { value: "Fast", label: "static pages with lightweight browser-side logic" }
  ],
  principles: [
    {
      title: "Built For Search-Driven Tasks",
      description:
        "Each page focuses on one intent, one tool, and one obvious action so users can finish quickly."
    },
    {
      title: "Private By Default",
      description:
        "All processing stays in the browser. That keeps hosting simple and makes the privacy story stronger."
    },
    {
      title: "Designed To Expand",
      description:
        "A shared tool model, common layout, and reusable sections make it easier to add more landing pages later."
    }
  ]
};
