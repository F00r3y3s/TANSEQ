import { describe, expect, it } from "vitest";

import {
  buildPublicChallengesBrowseViewModel,
  normalizePublicChallengesBrowseFilters,
  PAGE_SIZE,
} from "@/lib/data/public-challenges";

const sectors = [
  {
    description: "Government school operational challenges.",
    displayOrder: 1,
    iconKey: "school",
    id: "public-schools",
    name: "Public Schools (K-12)",
    slug: "public-schools",
  },
  {
    description: "University student success and research.",
    displayOrder: 4,
    iconKey: "graduation-cap",
    id: "universities-he",
    name: "Universities & HE",
    slug: "universities-he",
  },
];

const sectorActivity = [
  {
    latestPublicationAt: "2026-04-06T08:00:00.000Z",
    publishedChallengeCount: 4,
    publishedSolutionCount: 3,
    sectorId: "public-schools",
    sectorName: "Public Schools (K-12)",
    sectorSlug: "public-schools",
  },
  {
    latestPublicationAt: "2026-04-05T08:00:00.000Z",
    publishedChallengeCount: 2,
    publishedSolutionCount: 1,
    sectorId: "universities-he",
    sectorName: "Universities & HE",
    sectorSlug: "universities-he",
  },
];

const challenges = [
  {
    anonymityMode: "named" as const,
    companyLogoPath: null,
    companyName: "Emirates Schools Establishment",
    companySlug: "ese",
    geographyLabel: "UAE",
    id: "challenge-1",
    linkedSolutionCount: 3,
    problemStatement: "Attendance risk signals arrive too late for school teams.",
    publishedAt: "2026-04-06T08:00:00.000Z",
    sectorId: "public-schools",
    sectorName: "Public Schools (K-12)",
    sectorSlug: "public-schools",
    slug: "absenteeism-prediction-public-schools",
    status: "published" as const,
    summary: "Attendance support teams need earlier risk visibility.",
    title: "Absenteeism Prediction in Public Schools",
  },
  {
    anonymityMode: "anonymous" as const,
    companyLogoPath: null,
    companyName: "Anonymous",
    companySlug: null,
    geographyLabel: "UAE",
    id: "challenge-2",
    linkedSolutionCount: 0,
    problemStatement: "First-year students need earlier academic and belonging support.",
    publishedAt: "2026-04-05T08:00:00.000Z",
    sectorId: "universities-he",
    sectorName: "Universities & HE",
    sectorSlug: "universities-he",
    slug: "first-year-dropout-risk",
    status: "published" as const,
    summary: "Advisors need earlier risk signals.",
    title: "First-Year Dropout Risk",
  },
];

describe("public challenges browse data", () => {
  it("normalizes search params into stable browse filters", () => {
    expect(
      normalizePublicChallengesBrowseFilters({
        page: ["3", "4"],
        q: "  absenteeism, prediction  ",
        sector: "public-schools",
        sort: "matches",
        status: "open",
      }),
    ).toEqual({
      page: 3,
      query: "absenteeism prediction",
      sectorSlug: "public-schools",
      sort: "matches",
      status: "open",
    });

    expect(
      normalizePublicChallengesBrowseFilters({
        page: "0",
        q: "   ",
        sector: "not-a-sector",
        sort: "invalid",
        status: "invalid",
      }),
    ).toEqual({
      page: 1,
      query: "",
      sectorSlug: null,
      sort: "latest",
      status: "all",
    });
  });

  it("builds a live browse view model with active filters, cards, and pagination", () => {
    const viewModel = buildPublicChallengesBrowseViewModel({
      filters: {
        page: 2,
        query: "absenteeism",
        sectorSlug: "public-schools",
        sort: "matches",
        status: "solved",
      },
      generatedAt: "2026-04-06T12:00:00.000Z",
      snapshot: {
        challenges,
        sectorActivity,
        sectors,
        totalCount: PAGE_SIZE + 1,
      },
      source: "live",
    });

    expect(viewModel.state).toBe("live");
    expect(viewModel.resultSummary).toContain(`Showing ${PAGE_SIZE + 1}-${PAGE_SIZE + 1} of ${PAGE_SIZE + 1}`);
    expect(viewModel.quickFilters[1]).toMatchObject({
      active: true,
      label: "Public Schools (K-12)",
      resultCount: 4,
    });
    expect(viewModel.statusOptions).toEqual([
      { active: false, label: "All Challenges", value: "all" },
      { active: false, label: "Open Only", value: "open" },
      { active: true, label: "Solved Only", value: "solved" },
    ]);
    expect(viewModel.cards[0]).toMatchObject({
      companyLabel: "Emirates Schools Establishment",
      href: "/challenges/absenteeism-prediction-public-schools",
      statusLabel: "Solved",
    });
    expect(viewModel.cards[1]).toMatchObject({
      anonymous: true,
      href: "/challenges/first-year-dropout-risk",
      statusLabel: "Open",
    });
    expect(viewModel.pagination).toMatchObject({
      currentPage: 2,
      hasNextPage: false,
      hasPreviousPage: true,
      pageCount: 2,
    });
    expect(viewModel.pagination.previousHref).toBe(
      "/challenges?q=absenteeism&sector=public-schools&sort=matches&status=solved",
    );
    expect(viewModel.stats[1]).toMatchObject({
      label: "Governed Sectors",
      value: "2",
    });
    expect(viewModel.stats[2]).toMatchObject({
      label: "Challenge Status",
      value: "Solved Only",
    });
  });

  it("returns an empty state message when no published challenges match the active filters", () => {
    const viewModel = buildPublicChallengesBrowseViewModel({
      filters: {
        page: 1,
        query: "transport",
        sectorSlug: "universities-he",
        sort: "latest",
        status: "open",
      },
      generatedAt: "2026-04-06T12:00:00.000Z",
      snapshot: {
        challenges: [],
        sectorActivity,
        sectors,
        totalCount: 0,
      },
      source: "live",
    });

    expect(viewModel.state).toBe("empty");
    expect(viewModel.emptyMessage).toContain("No published challenges match");
    expect(viewModel.resultSummary).toContain("0 published challenges");
  });

  it("falls back to setup guidance while preserving governed sector options", () => {
    const viewModel = buildPublicChallengesBrowseViewModel({
      filters: {
        page: 1,
        query: "",
        sectorSlug: null,
        sort: "latest",
        status: "all",
      },
      generatedAt: "2026-04-06T12:00:00.000Z",
      snapshot: {
        challenges: [],
        sectorActivity: [],
        sectors: [],
        totalCount: 0,
      },
      source: "setup",
    });

    expect(viewModel.state).toBe("setup");
    expect(viewModel.sectorOptions).toHaveLength(7);
    expect(viewModel.supportingText).toContain("Connect NEXT_PUBLIC_SUPABASE_URL");
  });
});
