import { describe, expect, it } from "vitest";

import {
  PAGE_SIZE,
  buildPublicSolutionsBrowseViewModel,
  normalizePublicSolutionsBrowseFilters,
} from "@/lib/data/public-solutions";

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

const solutions = [
  {
    accessModel: "free" as const,
    companyId: "company-1",
    companyLogoPath: null,
    companyName: "TechSolutions UAE",
    companySlug: "techsolutions-uae",
    coverageLabel: "Global",
    id: "solution-1",
    linkedChallengeCount: 3,
    offeringDescription: "Attendance-risk forecasting with counselor workflows and intervention tracking.",
    publishedAt: "2026-04-06T09:00:00.000Z",
    sectorId: "public-schools",
    sectorName: "Public Schools (K-12)",
    sectorSlug: "public-schools",
    slug: "predictive-absenteeism-dashboard",
    status: "published" as const,
    summary: "Predictive attendance dashboard for earlier school support.",
    title: "Predictive Absenteeism Dashboard",
    voteCount: 47,
  },
  {
    accessModel: "contact" as const,
    companyId: "company-2",
    companyLogoPath: null,
    companyName: "Khalifa University",
    companySlug: "khalifa-university",
    coverageLabel: "UAE",
    id: "solution-2",
    linkedChallengeCount: 1,
    offeringDescription: "Student success triage model combining academic, advising, and engagement signals.",
    publishedAt: "2026-04-05T09:00:00.000Z",
    sectorId: "universities-he",
    sectorName: "Universities & HE",
    sectorSlug: "universities-he",
    slug: "first-year-success-triage",
    status: "published" as const,
    summary: "Early-warning triage for first-year student success.",
    title: "First-Year Success Triage",
    voteCount: 31,
  },
];

describe("public solutions browse data", () => {
  it("normalizes search params into stable browse filters", () => {
    expect(
      normalizePublicSolutionsBrowseFilters({
        access: "free",
        page: ["3", "4"],
        q: "  absenteeism, prediction  ",
        sector: "public-schools",
        sort: "votes",
      }),
    ).toEqual({
      accessModel: "free",
      page: 3,
      query: "absenteeism prediction",
      sectorSlug: "public-schools",
      sort: "votes",
    });

    expect(
      normalizePublicSolutionsBrowseFilters({
        access: "invalid",
        page: "0",
        q: "   ",
        sector: "not-a-sector",
        sort: "invalid",
      }),
    ).toEqual({
      accessModel: null,
      page: 1,
      query: "",
      sectorSlug: null,
      sort: "latest",
    });
  });

  it("builds a live browse view model with cards, filters, and pagination", () => {
    const viewModel = buildPublicSolutionsBrowseViewModel({
      filters: {
        accessModel: "free",
        page: 2,
        query: "absenteeism",
        sectorSlug: "public-schools",
        sort: "votes",
      },
      generatedAt: "2026-04-06T12:00:00.000Z",
      snapshot: {
        providerCount: 7,
        sectorActivity,
        sectors,
        solutions,
        totalCount: PAGE_SIZE + 1,
      },
      source: "live",
    });

    expect(viewModel.state).toBe("live");
    expect(viewModel.resultSummary).toContain(`Showing ${PAGE_SIZE + 1}-${PAGE_SIZE + 1} of ${PAGE_SIZE + 1}`);
    expect(viewModel.quickFilters[1]).toMatchObject({
      active: true,
      label: "Public Schools (K-12)",
      resultCount: 3,
    });
    expect(viewModel.cards[0]).toMatchObject({
      href: "/solutions/predictive-absenteeism-dashboard",
      publicationLabel: "Free Solution",
      regionLabel: "Global · TechSolutions UAE",
      votes: 47,
    });
    expect(viewModel.pagination).toMatchObject({
      currentPage: 2,
      hasNextPage: false,
      hasPreviousPage: true,
      pageCount: 2,
    });
    expect(viewModel.pagination.previousHref).toBe(
      "/solutions?q=absenteeism&sector=public-schools&access=free&sort=votes",
    );
    expect(viewModel.stats[1]).toMatchObject({
      label: "Public Providers",
      value: "7",
    });
  });

  it("returns an empty state when no solutions match the active filters", () => {
    const viewModel = buildPublicSolutionsBrowseViewModel({
      filters: {
        accessModel: "paid",
        page: 1,
        query: "transport",
        sectorSlug: "universities-he",
        sort: "latest",
      },
      generatedAt: "2026-04-06T12:00:00.000Z",
      snapshot: {
        providerCount: 7,
        sectorActivity,
        sectors,
        solutions: [],
        totalCount: 0,
      },
      source: "live",
    });

    expect(viewModel.state).toBe("empty");
    expect(viewModel.emptyMessage).toContain("No published solutions match");
    expect(viewModel.resultSummary).toContain("0 published solutions");
  });

  it("falls back to setup guidance while preserving governed sector filters", () => {
    const viewModel = buildPublicSolutionsBrowseViewModel({
      filters: {
        accessModel: null,
        page: 1,
        query: "",
        sectorSlug: null,
        sort: "latest",
      },
      generatedAt: "2026-04-06T12:00:00.000Z",
      snapshot: {
        providerCount: 0,
        sectorActivity: [],
        sectors: [],
        solutions: [],
        totalCount: 0,
      },
      source: "setup",
    });

    expect(viewModel.state).toBe("setup");
    expect(viewModel.sectorOptions).toHaveLength(7);
    expect(viewModel.supportingText).toContain("Connect NEXT_PUBLIC_SUPABASE_URL");
  });
});
