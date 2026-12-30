import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { createContext, runInContext } from "node:vm";
import assert from "node:assert/strict";

const root = fileURLToPath(new URL("../", import.meta.url));
const source = readFileSync(resolve(root, "script.js"), "utf8");
const start = source.indexOf("const featuredContainer =");
const searchStart = source.indexOf("function projectMatches(");
const searchEnd = source.indexOf("function renderProjectList(");
assert(start > 0 && searchStart > start && searchEnd > searchStart, "Project data or search structure changed.");

const context = createContext({});
runInContext(
  source.slice(0, start) + '\nlet activeFilter = "all";\n' +
  source.slice(searchStart, searchEnd) +
  '\nthis.projects = projects; this.translations = translations; this.categories = categoryNames; this.matches = projectMatches; this.setFilter = (filter)=>{activeFilter=filter};',
  context
);
const { projects, translations, categories, matches, setFilter } = context;
assert(projects.length > 0);
assert.equal(new Set(projects.map(p => p.name)).size, projects.length, "Duplicate project names");

for (const p of projects) {
  assert(p.name && p.title && Array.isArray(p.tags) && p.tags.length, p.name);
  assert(categories[p.category], p.name + ": unknown category");
  assert.match(p.url, /^https:\/\/github\.com\/[^/]+\/[^/]+$/);
  for (const lang of ["zh", "en"]) {
    assert(p.overview[lang] && p.technical[lang]?.length && p.evidence[lang], p.name + ": missing " + lang);
    assert(translations[lang].projectEvidence, "Evidence heading missing");
  }
  if (p.featured) {
    assert(p.image && existsSync(resolve(root, p.image)), p.name + ": missing preview");
  }
}

const honor = projects.find(p => p.name === "new-eight-honors-skill");
assert(honor && matches(honor, "Codex Dot") && matches(honor, "Dot  规则"));
assert(!matches(honor, "Verilog ZigBee"));
setFilter("embedded");
assert(!matches(honor, "Codex"));
setFilter("all");

assert(source.includes("localized(project.evidence)"), "Evidence rendering is missing");
console.log(`${projects.length} project entries passed: unique names, bilingual data, links, preview files and multi-keyword filtering.`);
console.log("This is a source-level check; the visual layout and browser behavior still need separate verification.");
