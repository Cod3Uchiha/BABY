import test from "node:test";
import assert from "node:assert/strict";
import { Learner } from "../src/learner.js";
import { tokenize } from "../src/tokenizer.js";

test("tokenizer normalizes text", () => {
  assert.deepEqual(tokenize("Apple, APPLE and banana!"), ["apple", "apple", "banana"]);
});

test("learner counts vocabulary and experiences", () => {
  const learner = new Learner({}, { relationshipThreshold: 2 });
  learner.learn("apple is fruit");
  learner.learn("apple tastes sweet");
  assert.equal(learner.experiences, 2);
  assert.equal(learner.vocabulary.apple, 2);
});

test("repeated co-occurrence becomes a hypothesis", () => {
  const learner = new Learner({}, { relationshipThreshold: 2 });
  learner.learn("apple fruit");
  learner.learn("apple fruit");
  assert.equal(learner.concepts()[0].status, "hypothesis");
});
