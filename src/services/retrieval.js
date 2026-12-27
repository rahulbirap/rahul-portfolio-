// A small, honest retriever: TF-IDF scoring over the site's own text.
// No model and no API key. If the text does not cover a question, it says so.
import { chunks } from '../data/chunks';

// Common words that say nothing about the topic
const STOP_WORDS =
  'a an and are as at be been but by can could did do does for from had has have he her ' +
  'him his how i in into is it its me my of on or our she so tell that the their them ' +
  'then there these they this to us was we were what when where which who will with ' +
  'would you your rahul any some about know used use using ever much many good well ' +
  'please show give did work worked experience explain describe detail details project ' +
  'projects technology technologies';
const STOP = new Set(STOP_WORDS.split(' '));
const MEANINGFUL = new Set(['when', 'who', 'about', 'work', 'worked', 'experience', 'project']);
const ALIAS = {
  build: 'built',
  building: 'built',
  genai: 'ai',
  llms: 'llm',
  reactjs: 'react',
  js: 'javascript',
  apis: 'api',
  postgres: 'postgresql',
  msc: 'master',
  bsc: 'bachelor',
  cv: 'resume',
  certs: 'certification',
  relocation: 'relocate'
};

const stem = (w) => (w.length > 4 ? w.replace(/(ing|ed|es|s)$/, '') : w);
const words = (t) =>
  t
    .toLowerCase()
    .replace(/\bgen ai\b/g, 'genai')
    .replace(/react\.js/g, 'react')
    .replace(/[^a-z0-9.+#]+/g, ' ')
    .split(' ')
    .map((w) => w.replace(/^\.+|\.+$/g, ''))
    .filter(Boolean)
    .map((w) => stem(ALIAS[w] || w));

const stopStems = new Set([...STOP].map(stem));
const softStems = new Set([...MEANINGFUL].map(stem));

const docs = chunks.map((c) => {
  const tf = new Map();
  const put = (text, weight) =>
    words(text).forEach((w) => tf.set(w, (tf.get(w) || 0) + weight));
  put(c.text, 1);
  put(c.title, 1.5);
  put(c.terms, 2);
  return tf;
});
const df = new Map();
docs.forEach((d) => d.forEach((_, w) => df.set(w, (df.get(w) || 0) + 1)));
const idf = (w) => Math.log(1 + docs.length / (df.get(w) || 0.5));

export function retrieve(question, limit = 3) {
  const all = [...new Set(words(question))];
  let query = all.filter((w) => !stopStems.has(w));
  // For questions made only of common words, like "Who are you?"
  if (!query.length) query = all.filter((w) => softStems.has(w));
  if (!query.length) return [];

  // Refuse when most of what was asked is not in the text at all.
  const weight = (list) => list.reduce((sum, w) => sum + idf(w), 0);
  if (weight(query.filter((w) => df.has(w))) < weight(query) * 0.5) return [];

  // Every passage must contain the most specific word that was asked about
  const key = query.filter((w) => df.has(w)).sort((a, b) => idf(b) - idf(a))[0];

  const scored = chunks
    .map((chunk, i) => ({
      chunk,
      score: query.reduce((sum, w) => {
        const tf = docs[i].get(w) || 0;
        return sum + (idf(w) * tf) / (tf + 1.2);
      }, 0)
    }))
    .filter((s) => s.score > 0 && docs[s.chunk.id].has(key))
    .sort((a, b) => b.score - a.score);
  return scored
    .filter((s) => s.score >= scored[0].score * 0.62)
    .slice(0, limit)
    .map((s) => s.chunk);
}
