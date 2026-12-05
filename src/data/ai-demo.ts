export type SpendScenario = {
  businessUnit: string;
  plannedSpend: number;
  actualSpend: number;
  categories: { name: string; variance: number }[];
};

export const syntheticSpendScenario: SpendScenario = {
  businessUnit: "Sample Operations Group",
  plannedSpend: 120_000,
  actualSpend: 128_000,
  categories: [
    { name: "Facilities", variance: 5_000 },
    { name: "Services", variance: 3_000 },
  ],
};

export function analyzeSpendScenario(scenario: SpendScenario) {
  const variance = scenario.actualSpend - scenario.plannedSpend;
  const categoryVariance = scenario.categories.reduce(
    (total, category) => total + category.variance,
    0,
  );
  const percentage =
    scenario.plannedSpend === 0
      ? null
      : Math.round((variance / scenario.plannedSpend) * 1_000) / 10;

  return {
    variance,
    categoryVariance,
    percentage,
    categoriesMatch: variance === categoryVariance,
  };
}
