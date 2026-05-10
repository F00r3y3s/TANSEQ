import { readSupabasePublicEnvironment } from "@/config/env";
import { isDemoDataEnabled } from "@/config/demo";
import {
  type PublicChallengeRecord,
  type PublicCompanyProfileRecord,
  type PublicSolutionRecord,
  publicReadModelCatalog,
} from "@/domain/public-records";
import { createPublicDemoSnapshot } from "@/lib/demo/public-demo-content";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import {
  mapPublicChallengeRow,
  mapPublicCompanyProfileRow,
  mapPublicSolutionRow,
} from "./public-record-mappers";

export type PublicInstitutionsViewModel = {
  institutions: PublicCompanyProfileRecord[];
  totalCount: number;
  state: "empty" | "live" | "setup" | "error";
};

export async function getPublicInstitutionsViewModel(): Promise<PublicInstitutionsViewModel> {
  const env = readSupabasePublicEnvironment();
  const demoEnabled = isDemoDataEnabled();

  if (!env) {
    if (demoEnabled) {
      const demo = createPublicDemoSnapshot();
      return {
        institutions: demo.companies,
        totalCount: demo.companies.length,
        state: demo.companies.length > 0 ? "live" : "empty",
      };
    }
    return {
      institutions: [],
      totalCount: 0,
      state: "setup",
    };
  }

  try {
    const supabase = await getSupabaseServerClient();
    const result = await supabase
      .from(publicReadModelCatalog.publicCompanies)
      .select("*")
      .order("published_solution_count", { ascending: false })
      .order("published_challenge_count", { ascending: false });

    if (result.error) {
      if (demoEnabled) {
        const demo = createPublicDemoSnapshot();
        return {
          institutions: demo.companies,
          totalCount: demo.companies.length,
          state: demo.companies.length > 0 ? "live" : "empty",
        };
      }
      return { institutions: [], totalCount: 0, state: "error" };
    }

    const institutions = (result.data ?? []).map(mapPublicCompanyProfileRow);

    if (demoEnabled && institutions.length === 0) {
      const demo = createPublicDemoSnapshot();
      return {
        institutions: demo.companies,
        totalCount: demo.companies.length,
        state: demo.companies.length > 0 ? "live" : "empty",
      };
    }

    return {
      institutions,
      totalCount: institutions.length,
      state: institutions.length > 0 ? "live" : "empty",
    };
  } catch {
    if (demoEnabled) {
      const demo = createPublicDemoSnapshot();
      return {
        institutions: demo.companies,
        totalCount: demo.companies.length,
        state: demo.companies.length > 0 ? "live" : "empty",
      };
    }
    return { institutions: [], totalCount: 0, state: "error" };
  }
}

export type PublicInstitutionDetailViewModel = {
  institution: PublicCompanyProfileRecord | null;
  recentChallenges: PublicChallengeRecord[];
  recentSolutions: PublicSolutionRecord[];
};

export async function getPublicInstitutionDetailViewModel(slug: string): Promise<PublicInstitutionDetailViewModel> {
  const env = readSupabasePublicEnvironment();
  const demoEnabled = isDemoDataEnabled();

  if (!env) {
    if (demoEnabled) {
      const demo = createPublicDemoSnapshot();
      return {
        institution: demo.companies.find((c) => c.slug === slug) ?? null,
        recentChallenges: demo.challenges
          .filter((challenge) => challenge.companySlug === slug)
          .slice(0, 6),
        recentSolutions: demo.solutions
          .filter((solution) => solution.companySlug === slug)
          .slice(0, 4),
      };
    }
    return { institution: null, recentChallenges: [], recentSolutions: [] };
  }

  try {
    const supabase = await getSupabaseServerClient();
    const [result, challengesResult, solutionsResult] = await Promise.all([
      supabase
        .from(publicReadModelCatalog.publicCompanies)
        .select("*")
        .eq("slug", slug)
        .maybeSingle(),
      supabase
        .from(publicReadModelCatalog.publicChallenges)
        .select("*")
        .eq("company_slug", slug)
        .order("published_at", { ascending: false })
        .limit(6),
      supabase
        .from(publicReadModelCatalog.publicSolutions)
        .select("*")
        .eq("company_slug", slug)
        .order("published_at", { ascending: false })
        .limit(4),
    ]);

    if (result.error) {
      if (demoEnabled) {
        const demo = createPublicDemoSnapshot();
        return {
          institution: demo.companies.find((c) => c.slug === slug) ?? null,
          recentChallenges: demo.challenges
            .filter((challenge) => challenge.companySlug === slug)
            .slice(0, 6),
          recentSolutions: demo.solutions
            .filter((solution) => solution.companySlug === slug)
            .slice(0, 4),
        };
      }
      return { institution: null, recentChallenges: [], recentSolutions: [] };
    }

    if (!result.data && demoEnabled) {
      const demo = createPublicDemoSnapshot();
      return {
        institution: demo.companies.find((c) => c.slug === slug) ?? null,
        recentChallenges: demo.challenges
          .filter((challenge) => challenge.companySlug === slug)
          .slice(0, 6),
        recentSolutions: demo.solutions
          .filter((solution) => solution.companySlug === slug)
          .slice(0, 4),
      };
    }

    return {
      institution: result.data ? mapPublicCompanyProfileRow(result.data) : null,
      recentChallenges: (challengesResult.data ?? []).map(mapPublicChallengeRow),
      recentSolutions: (solutionsResult.data ?? []).map(mapPublicSolutionRow),
    };
  } catch {
    if (demoEnabled) {
      const demo = createPublicDemoSnapshot();
      return {
        institution: demo.companies.find((c) => c.slug === slug) ?? null,
        recentChallenges: demo.challenges
          .filter((challenge) => challenge.companySlug === slug)
          .slice(0, 6),
        recentSolutions: demo.solutions
          .filter((solution) => solution.companySlug === slug)
          .slice(0, 4),
      };
    }
    return { institution: null, recentChallenges: [], recentSolutions: [] };
  }
}
