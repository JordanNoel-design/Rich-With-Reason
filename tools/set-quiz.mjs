// Sets the weekly Buzzword Quiz page (/buzzword-quiz/) and logs it to tools/quiz-history.json.
//   node tools/set-quiz.mjs /path/to/quiz.json
// The JSON needs: date (YYYY-MM-DD, the Sunday it goes up), week (e.g. "Dec 21 to 27, 2026") and
// exactly 5 questions, each with term, q, choices (4), answer (0-3), explain and source {name, url}.
// Every term must be a Buzzword of the Day from the 7 days ending on that date (tools/buzzword-history.json).
// Then run node tools/build-pages.mjs as usual.
import fs from "node:fs";

const file = process.argv[2];
if (!file) throw new Error("Usage: node tools/set-quiz.mjs <quiz.json>");
const z = JSON.parse(fs.readFileSync(file, "utf8"));

const str = (v, name, max) => {
  if (typeof v !== "string" || !v.trim()) throw new Error(`Missing ${name}`);
  if (v.length > max) throw new Error(`${name} too long (max ${max} chars)`);
  if (/\p{Extended_Pictographic}/u.test(v)) throw new Error(`${name} has an emoji (none allowed on the site)`);
  return v.trim();
};
if (!/^\d{4}-\d{2}-\d{2}$/.test(z.date || "")) throw new Error("date must be YYYY-MM-DD");
const day = new Date(z.date + "T12:00:00Z");
if (day.getUTCDay() !== 0) throw new Error("date must be a Sunday");
const week = str(z.week, "week", 40);
if (!Array.isArray(z.questions) || z.questions.length !== 5) throw new Error("need exactly 5 questions");

// The week's buzzwords: the 7 days ending on the quiz date.
const hist = JSON.parse(fs.readFileSync("tools/buzzword-history.json", "utf8"));
const first = new Date(day); first.setUTCDate(first.getUTCDate() - 6);
const iso = d => d.toISOString().slice(0, 10);
const weekTerms = hist.filter(h => h.date >= iso(first) && h.date <= z.date).map(h => h.term);

const seen = new Set();
const questions = z.questions.map((x, i) => {
  const n = `question ${i + 1}`;
  const term = str(x.term, `${n} term`, 40);
  if (!weekTerms.includes(term)) throw new Error(`${n}: "${term}" isn't a Buzzword of the Day from ${iso(first)} to ${z.date} (${weekTerms.join(", ")})`);
  if (seen.has(term)) throw new Error(`${n}: "${term}" is used twice`); seen.add(term);
  if (!Array.isArray(x.choices) || x.choices.length !== 4) throw new Error(`${n}: need exactly 4 choices`);
  const choices = x.choices.map((c, j) => str(c, `${n} choice ${j + 1}`, 90));
  if (new Set(choices.map(c => c.toLowerCase())).size !== 4) throw new Error(`${n}: choices repeat`);
  if (!Number.isInteger(x.answer) || x.answer < 0 || x.answer > 3) throw new Error(`${n}: answer must be 0-3`);
  if (!x.source || !/^https:\/\//.test(x.source.url || "")) throw new Error(`${n}: source needs an https url`);
  if (/cnn\.com/i.test(x.source.url) || /\bcnn\b/i.test(x.source.name || "")) throw new Error(`${n}: never cite CNN`);
  return { term, q: str(x.q, `${n} q`, 220), choices, answer: x.answer, explain: str(x.explain, `${n} explain`, 300),
    source: { name: str(x.source.name, `${n} source name`, 60), url: x.source.url.trim() } };
});

const out = { date: z.date, week, questions };
const js = fs.readFileSync("assets/site.js", "utf8");
const re = /\/\* QUIZ:START \*\/[\s\S]*?\/\* QUIZ:END \*\//;
if (!re.test(js)) throw new Error("QUIZ markers not found in assets/site.js");
fs.writeFileSync("assets/site.js", js.replace(re, () =>
  `/* QUIZ:START */\nconst QUIZ = ${JSON.stringify(out, null, 2)};\n/* QUIZ:END */`));

const hp = "tools/quiz-history.json";
const qh = fs.existsSync(hp) ? JSON.parse(fs.readFileSync(hp, "utf8")) : [];
const kept = qh.filter(h => h.date !== out.date);
kept.push({ date: out.date, week: out.week, terms: questions.map(x => x.term) });
fs.writeFileSync(hp, JSON.stringify(kept, null, 2) + "\n");
console.log(`Buzzword Quiz for ${out.week}: ${questions.map(x => x.term).join(", ")}`);
