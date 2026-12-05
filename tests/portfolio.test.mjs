import assert from "node:assert/strict";
import test from "node:test";
import {
  filterPortfolioProjects,
  projects,
} from "../src/data/portfolio.ts";

test("portfolio filters support all projects and combined criteria", () => {
  assert.equal(filterPortfolioProjects("All", "All").length, projects.length);
  assert.deepEqual(
    filterPortfolioProjects("Data & workflow", "Microsoft Access").map(
      (project) => project.id,
    ),
    ["dispute-management"],
  );
  assert.deepEqual(
    filterPortfolioProjects("AI innovation", "Microsoft Access"),
    [],
  );
});
