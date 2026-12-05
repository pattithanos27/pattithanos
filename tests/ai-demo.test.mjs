import assert from "node:assert/strict";
import test from "node:test";
import {
  analyzeSpendScenario,
  syntheticSpendScenario,
} from "../src/data/ai-demo.ts";

test("synthetic finance analysis calculates and validates the variance", () => {
  assert.deepEqual(analyzeSpendScenario(syntheticSpendScenario), {
    variance: 8_000,
    categoryVariance: 8_000,
    percentage: 6.7,
    categoriesMatch: true,
  });
});

test("synthetic finance analysis flags mismatched category totals", () => {
  const invalidScenario = {
    ...syntheticSpendScenario,
    categories: [
      { name: "Facilities", variance: 4_000 },
      { name: "Services", variance: 3_000 },
    ],
  };

  assert.equal(analyzeSpendScenario(invalidScenario).categoriesMatch, false);
});
