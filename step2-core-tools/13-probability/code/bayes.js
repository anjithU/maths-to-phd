// Step 2, Lesson 13: a tiny spam filter built on Bayes' theorem (naive Bayes).

const train = [
  ['win cash prize now', 'spam'], ['claim your free prize', 'spam'], ['cheap loans win big', 'spam'],
  ['free entry win now', 'spam'], ['lecture notes for maths', 'ham'], ['are we meeting for lunch', 'ham'],
  ['your maths homework is due', 'ham'], ['lunch at the canteen now', 'ham'], ['notes from the lecture', 'ham'],
];
const count = {spam: {}, ham: {}}, total = {spam: 0, ham: 0}, docs = {spam: 0, ham: 0};
const vocab = new Set();
for (const [text, label] of train) {
  docs[label]++;
  for (const w of text.split(' ')) { count[label][w] = (count[label][w] || 0) + 1; total[label]++; vocab.add(w); }
}

function pSpam(text) {
  // log P(class) + Σ log P(word | class), with add-one smoothing
  const score = {};
  for (const c of ['spam', 'ham']) {
    score[c] = Math.log(docs[c] / train.length);
    for (const w of text.split(' ')) score[c] += Math.log(((count[c][w] || 0) + 1) / (total[c] + vocab.size));
  }
  return 1 / (1 + Math.exp(score.ham - score.spam)); // P(spam | words)
}

for (const msg of ['win a free prize', 'maths lecture notes', 'free lunch now', 'homework due now'])
  console.log(`${msg.padEnd(22)} P(spam) = ${pSpam(msg).toFixed(3)} ${pSpam(msg) > 0.5 ? 'SPAM' : 'inbox'}`);
