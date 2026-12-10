const test = require("node:test");
const assert = require("node:assert/strict");
const mongoose = require("mongoose");

const {
  getMonthRange,
  escapeRegex,
  escapeHtml,
  extractJson,
  isValidObjectId,
} = require("../utils/helpers");

test("getMonthRange computes start and exclusive end for standard and December months", () => {
  const march = getMonthRange(2026, 3);
  assert.equal(march.start.getFullYear(), 2026);
  assert.equal(march.start.getMonth(), 2);
  assert.equal(march.start.getDate(), 1);
  assert.equal(march.end.getFullYear(), 2026);
  assert.equal(march.end.getMonth(), 3);
  assert.equal(march.end.getDate(), 1);

  const dec = getMonthRange(2026, 12);
  assert.equal(dec.start.getFullYear(), 2026);
  assert.equal(dec.start.getMonth(), 11);
  assert.equal(dec.end.getFullYear(), 2027);
  assert.equal(dec.end.getMonth(), 0);
});

test("escapeRegex escapes special regex characters safely", () => {
  const raw = "food (cafe) + [tea] $10.50?";
  const escaped = escapeRegex(raw);
  const regex = new RegExp(escaped, "i");
  assert.equal(regex.test(raw), true);
  assert.equal(regex.test("food cafe"), false);
});

test("escapeHtml escapes dangerous HTML characters", () => {
  const escaped = escapeHtml('<script>alert("xss")</script> & \'quote\'');
  assert.equal(
    escaped,
    "&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; &#39;quote&#39;"
  );
});

test("extractJson parses plain, fenced, and embedded JSON objects", () => {
  assert.deepEqual(extractJson('{"a":1,"b":"ok"}'), { a: 1, b: "ok" });
  assert.deepEqual(
    extractJson('```json\n{"summary":"Great","strengths":[]}\n```'),
    { summary: "Great", strengths: [] }
  );
  assert.deepEqual(
    extractJson('Here is the result:\n{"title":"Coffee","amount":120}\nDone.'),
    { title: "Coffee", amount: 120 }
  );
  assert.throws(() => extractJson("not json at all"));
});

test("isValidObjectId validates Mongo ObjectIds", () => {
  const id = new mongoose.Types.ObjectId().toString();
  assert.equal(isValidObjectId(id), true);
  assert.equal(isValidObjectId("not-an-id"), false);
  assert.equal(isValidObjectId("1700000000000"), false);
});
