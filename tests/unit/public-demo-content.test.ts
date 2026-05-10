import { describe, expect, it } from "vitest";

import {
  createPublicDemoSnapshot,
  getDemoChallengeBySlug,
  getDemoSolutionBySlug,
} from "@/lib/demo/public-demo-content";
import { sectorSeeds } from "@/domain/sectors";

describe("public demo content", () => {
  it("provides enough challenge and solution records to exercise pagination", () => {
    const snapshot = createPublicDemoSnapshot();

    expect(snapshot.challenges.length).toBe(195);
    expect(snapshot.solutions.length).toBe(52);
    expect(snapshot.companies.length).toBe(13);
    expect(snapshot.metrics?.publishedChallengeCount).toBe(snapshot.challenges.length);
    expect(snapshot.metrics?.publishedSolutionCount).toBe(snapshot.solutions.length);
    expect(snapshot.metrics?.publicCompanyCount).toBe(13);
  });

  it("creates the required education-sector distribution with a matched and open mix", () => {
    const snapshot = createPublicDemoSnapshot();
    const countsBySector = new Map<string, number>();

    snapshot.challenges.forEach((challenge) => {
      countsBySector.set(
        challenge.sectorSlug,
        (countsBySector.get(challenge.sectorSlug) ?? 0) + 1,
      );
    });

    expect(countsBySector.size).toBe(sectorSeeds.length);
    expect([...countsBySector.values()]).toEqual([29, 28, 28, 28, 27, 28, 27]);
    expect(snapshot.challenges.some((challenge) => challenge.linkedSolutionCount === 0)).toBe(true);
    expect(snapshot.challenges.some((challenge) => challenge.linkedSolutionCount > 0)).toBe(true);
    expect(snapshot.challenges.filter((challenge) => challenge.linkedSolutionCount > 0)).toHaveLength(98);
  });

  it("covers named and anonymous challenges plus free, paid, and contact solutions", () => {
    const snapshot = createPublicDemoSnapshot();

    expect(
      new Set(snapshot.challenges.map((challenge) => challenge.anonymityMode)),
    ).toEqual(new Set(["anonymous", "named"]));
    expect(
      new Set(snapshot.solutions.map((solution) => solution.accessModel)),
    ).toEqual(new Set(["contact", "free", "paid"]));
  });

  it("exposes stable detail lookups and linked challenge-solution relationships", () => {
    const challenge = getDemoChallengeBySlug("policy-implementation-evidence-federal-policy-teams");
    const solution = getDemoSolutionBySlug("national-policy-delivery-control-tower");

    expect(challenge).toMatchObject({
      linkedSolutionCount: 1,
      slug: "policy-implementation-evidence-federal-policy-teams",
    });
    expect(solution).toMatchObject({
      linkedChallengeCount: 2,
      slug: "national-policy-delivery-control-tower",
    });
  });

  it("keeps public demo records free from legacy industry references", () => {
    const snapshot = createPublicDemoSnapshot();
    const text = JSON.stringify(snapshot).toLowerCase();

    for (const blocked of ["agadnoc", "oil", "gas", "pipeline", "aviation"]) {
      expect(text).not.toContain(blocked);
    }
  });
});
