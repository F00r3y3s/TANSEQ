import { describe, expect, it } from "vitest";

import {
  buildPublicAnalyticsViewModel,
  resolvePublicAnalyticsFilters,
} from "@/lib/data/public-analytics";

const liveSnapshot = {
  challenges: [
    {
      anonymityMode: "named" as const,
      companyLogoPath: null,
      companyName: "Emirates Schools Establishment",
      companySlug: "ese",
      geographyLabel: "UAE",
      id: "challenge-1",
      linkedSolutionCount: 2,
      problemStatement: "Absenteeism prediction challenge",
      publishedAt: "2026-04-01T08:00:00.000Z",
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
      geographyLabel: "Abu Dhabi, UAE",
      id: "challenge-2",
      linkedSolutionCount: 0,
      problemStatement: "First-year student success challenge",
      publishedAt: "2026-04-03T08:00:00.000Z",
      sectorId: "universities-he",
      sectorName: "Universities & HE",
      sectorSlug: "universities-he",
      slug: "first-year-dropout-risk",
      status: "published" as const,
      summary: "Advisors need earlier risk signals.",
      title: "First-Year Dropout Risk",
    },
    {
      anonymityMode: "named" as const,
      companyLogoPath: null,
      companyName: "Technology Innovation Institute",
      companySlug: "technology-innovation-institute",
      geographyLabel: "Abu Dhabi, UAE",
      id: "challenge-3",
      linkedSolutionCount: 1,
      problemStatement: "Research translation challenge",
      publishedAt: "2026-04-05T08:00:00.000Z",
      sectorId: "research-institutions",
      sectorName: "Research Institutions",
      sectorSlug: "research-institutions",
      slug: "research-translation-visibility",
      status: "published" as const,
      summary: "Labs need clearer paths from research output to adoption.",
      title: "Research Translation Visibility",
    },
  ],
  companies: [
    {
      city: "Abu Dhabi",
      countryCode: "AE",
      description: null,
      headquartersLabel: "Abu Dhabi, UAE",
      id: "company-1",
      logoPath: null,
      name: "Emirates Schools Establishment",
      publishedChallengeCount: 3,
      publishedSolutionCount: 2,
      slug: "ese",
      websiteUrl: null,
    },
    {
      city: "Abu Dhabi",
      countryCode: "AE",
      description: null,
      headquartersLabel: "Abu Dhabi, UAE",
      id: "company-2",
      logoPath: null,
      name: "Khalifa University",
      publishedChallengeCount: 1,
      publishedSolutionCount: 1,
      slug: "khalifa-university",
      websiteUrl: null,
    },
    {
      city: "Abu Dhabi",
      countryCode: "AE",
      description: null,
      headquartersLabel: "Abu Dhabi, UAE",
      id: "company-3",
      logoPath: null,
      name: "Technology Innovation Institute",
      publishedChallengeCount: 0,
      publishedSolutionCount: 2,
      slug: "technology-innovation-institute",
      websiteUrl: null,
    },
    {
      city: null,
      countryCode: null,
      description: null,
      headquartersLabel: "Dubai, UAE",
      id: "company-4",
      logoPath: null,
      name: "Dubai Future Foundation",
      publishedChallengeCount: 1,
      publishedSolutionCount: 0,
      slug: "dubai-future-foundation",
      websiteUrl: null,
    },
  ],
  metrics: {
    latestActivityAt: "2026-04-06T10:00:00.000Z",
    publicCompanyCount: 9,
    publicSignalCount: 14,
    publishedChallengeCount: 10,
    publishedSolutionCount: 8,
    visibleSectorCount: 13,
  },
  sectorActivity: [
    {
      latestPublicationAt: "2026-04-05T08:00:00.000Z",
      publishedChallengeCount: 4,
      publishedSolutionCount: 3,
      sectorId: "public-schools",
      sectorName: "Public Schools (K-12)",
      sectorSlug: "public-schools",
    },
    {
      latestPublicationAt: "2026-04-03T08:00:00.000Z",
      publishedChallengeCount: 2,
      publishedSolutionCount: 1,
      sectorId: "universities-he",
      sectorName: "Universities & HE",
      sectorSlug: "universities-he",
    },
    {
      latestPublicationAt: "2026-04-05T08:00:00.000Z",
      publishedChallengeCount: 1,
      publishedSolutionCount: 1,
      sectorId: "research-institutions",
      sectorName: "Research Institutions",
      sectorSlug: "research-institutions",
    },
  ],
  signals: [
    {
      actorLabel: "Member",
      eventName: "solution_published",
      id: "signal-1",
      occurredAt: "2026-04-06T10:00:00.000Z",
      resourceKind: "solution",
      resourceLabel: "Predictive Absenteeism Dashboard",
      route: "/solutions/predictive-absenteeism-dashboard",
      sectorName: "Public Schools (K-12)",
    },
    {
      actorLabel: "Anonymous",
      eventName: "challenge_published",
      id: "signal-2",
      occurredAt: "2026-04-05T10:00:00.000Z",
      resourceKind: "challenge",
      resourceLabel: "First-Year Dropout Risk",
      route: "/challenges/first-year-dropout-risk",
      sectorName: "Universities & HE",
    },
    {
      actorLabel: "Platform",
      eventName: "ai_discovery",
      id: "signal-3",
      occurredAt: "2026-04-04T10:00:00.000Z",
      resourceKind: "platform",
      resourceLabel: "Scenario Discovery",
      route: "/ai",
      sectorName: "Ministry of Education",
    },
    {
      actorLabel: "Member",
      eventName: "solution_published",
      id: "signal-4",
      occurredAt: "2026-04-02T10:00:00.000Z",
      resourceKind: "solution",
      resourceLabel: "Research Translation Hub",
      route: "/solutions/research-translation-hub",
      sectorName: "Research Institutions",
    },
  ],
  solutions: [
    {
      accessModel: "free" as const,
      companyId: "company-1",
      companyLogoPath: null,
      companyName: "Emirates Schools Establishment",
      companySlug: "ese",
      coverageLabel: "UAE",
      id: "solution-1",
      linkedChallengeCount: 2,
      offeringDescription: "Attendance-risk forecasting with counselor workflows.",
      publishedAt: "2026-04-02T09:00:00.000Z",
      sectorId: "public-schools",
      sectorName: "Public Schools (K-12)",
      sectorSlug: "public-schools",
      slug: "predictive-absenteeism-dashboard",
      status: "published" as const,
      summary: "Predictive attendance dashboard.",
      title: "Predictive Absenteeism Dashboard",
      voteCount: 47,
    },
    {
      accessModel: "contact" as const,
      companyId: "company-2",
      companyLogoPath: null,
      companyName: "Khalifa University",
      companySlug: "khalifa-university",
      coverageLabel: "Abu Dhabi, UAE",
      id: "solution-2",
      linkedChallengeCount: 1,
      offeringDescription: "Student success triage model.",
      publishedAt: "2026-04-04T09:00:00.000Z",
      sectorId: "universities-he",
      sectorName: "Universities & HE",
      sectorSlug: "universities-he",
      slug: "first-year-success-triage",
      status: "published" as const,
      summary: "Early-warning triage for first-year student success.",
      title: "First-Year Success Triage",
      voteCount: 18,
    },
    {
      accessModel: "paid" as const,
      companyId: "company-3",
      companyLogoPath: null,
      companyName: "Technology Innovation Institute",
      companySlug: "technology-innovation-institute",
      coverageLabel: "Abu Dhabi, UAE",
      id: "solution-3",
      linkedChallengeCount: 1,
      offeringDescription: "Research translation hub tooling.",
      publishedAt: "2026-04-06T09:00:00.000Z",
      sectorId: "research-institutions",
      sectorName: "Research Institutions",
      sectorSlug: "research-institutions",
      slug: "research-translation-hub",
      status: "published" as const,
      summary: "Partner-matching workflows for research adoption.",
      title: "Research Translation Hub",
      voteCount: 12,
    },
  ],
};

describe("public analytics data", () => {
  it("defaults to a 7-day range when search params are missing or invalid", () => {
    expect(resolvePublicAnalyticsFilters({})).toEqual({
      panel: "overview",
      range: "7d",
      sectorSlug: null,
    });
    expect(resolvePublicAnalyticsFilters({ range: "90d" })).toEqual({
      panel: "overview",
      range: "7d",
      sectorSlug: null,
    });
    expect(resolvePublicAnalyticsFilters({ range: ["30d", "7d"] })).toEqual({
      panel: "overview",
      range: "30d",
      sectorSlug: null,
    });
  });

  it("builds a live analytics view model from public-safe records", () => {
    const viewModel = buildPublicAnalyticsViewModel({
      filters: { range: "7d" },
      generatedAt: "2026-04-06T12:00:00.000Z",
      snapshot: liveSnapshot,
      source: "live",
    });

    expect(viewModel.state).toBe("live");
    expect(viewModel.badges.map((badge) => badge.label)).toEqual([
      "Public Intelligence",
      "7-Day Window",
      "13 Governed Sectors",
    ]);
    expect(viewModel.alertChips.map((chip) => `${chip.value} ${chip.label}`)).toEqual([
      "203 Open Problems",
      "12 Errors Today",
      "234 Resolved This Week",
      "62 New Solutions",
    ]);
    expect(viewModel.sparkCards.map((card) => card.value)).toEqual([
      "713,248",
      "12,491",
      "2,164",
    ]);
    expect(viewModel.goalCard).toMatchObject({
      activeTrackingCount: "56",
      progressPercent: 70,
      total: "78",
      trackingBarPercent: 56,
    });
    expect(viewModel.liveUsersCard).toMatchObject({
      total: "17,677",
    });
    expect(viewModel.sectorDonut.segments[0]).toMatchObject({
      label: "Public Schools (K-12)",
      total: "7",
    });
    expect(viewModel.statCards.map((card) => card.value)).toEqual(["9", "14", "10", "8"]);
    expect(viewModel.trend.points).toHaveLength(7);
    expect(viewModel.trend.summary.map((item) => item.value)).toEqual([
      "1,255",
      "960",
      "393",
    ]);
    expect(viewModel.weeklySessionsCard.completionRate).toBe("68.40%");
    expect(viewModel.sectorRows[0]).toMatchObject({
      challengeCount: "4 challenges",
      label: "Public Schools (K-12)",
      solutionCount: "3 solutions",
      total: "7",
    });
    expect(viewModel.geographyRows.map((row) => row.label)).toEqual([
      "Abu Dhabi",
      "Dubai",
      "Sharjah",
      "Ras Al Khaimah",
      "Fujairah",
    ]);
    expect(viewModel.signalMixRows[0]).toMatchObject({
      label: "Solutions Posted",
      total: "2",
    });
    expect(viewModel.trafficSources.map((row) => row.label)).toEqual([
      "Direct",
      "Organic",
      "Social",
      "Internal",
      "Referral",
    ]);
    expect(viewModel.recentSignals[0]).toMatchObject({
      href: "/solutions/predictive-absenteeism-dashboard",
      icon: "✓",
      text: "Solution posted — Predictive Absenteeism Dashboard",
    });
    expect(viewModel.supportingText).toContain("last 7 days");
  });

  it("returns a setup state when Supabase is not configured yet", () => {
    const viewModel = buildPublicAnalyticsViewModel({
      filters: { range: "30d" },
      generatedAt: "2026-04-06T12:00:00.000Z",
      snapshot: {
        challenges: [],
        companies: [],
        metrics: null,
        sectorActivity: [],
        signals: [],
        solutions: [],
      },
      source: "setup",
    });

    expect(viewModel.state).toBe("setup");
    expect(viewModel.alertChips.every((chip) => chip.value === "0")).toBe(true);
    expect(viewModel.sparkCards.every((card) => card.value === "0")).toBe(true);
    expect(viewModel.statCards.every((card) => card.value === "0")).toBe(true);
    expect(viewModel.supportingText).toContain("Connect NEXT_PUBLIC_SUPABASE_URL");
  });

  it("returns an empty state when the analytics query path is live but there are no public records", () => {
    const viewModel = buildPublicAnalyticsViewModel({
      filters: { range: "30d" },
      generatedAt: "2026-04-06T12:00:00.000Z",
      snapshot: {
        challenges: [],
        companies: [],
        metrics: {
          latestActivityAt: null,
          publicCompanyCount: 0,
          publicSignalCount: 0,
          publishedChallengeCount: 0,
          publishedSolutionCount: 0,
          visibleSectorCount: 13,
        },
        sectorActivity: [],
        signals: [],
        solutions: [],
      },
      source: "live",
    });

    expect(viewModel.state).toBe("empty");
    expect(viewModel.trafficSources).toEqual([]);
    expect(viewModel.trend.summary.every((item) => item.value === "0")).toBe(true);
    expect(viewModel.recentSignals).toEqual([]);
    expect(viewModel.emptyMessage).toContain("first public-safe records");
  });
});
