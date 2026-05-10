import Link from "next/link";
import type { Route } from "next";
import { routePageStyles as shell } from "@/components/shell/route-page";
import { withAlpha } from "@/lib/color";
import { cx } from "@/lib/cx";
import { getPublicInstitutionsViewModel } from "@/lib/data/public-institutions";
import { resolveInstitutionSectorPresentation } from "@/lib/institution-sector";
import styles from "./page.module.css";

const iconLabelMap: Record<string, string> = {
  academy: "AC",
  "graduation-cap": "HE",
  "hand-heart": "NG",
  landmark: "MOE",
  "monitor-book": "ED",
  school: "K12",
  shield: "PR",
};

function getInstitutionIcon(institution: { iconKey?: string | null; name: string }) {
  if (institution.iconKey && iconLabelMap[institution.iconKey]) {
    return iconLabelMap[institution.iconKey];
  }

  return institution.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default async function InstitutionsPage() {
  const { institutions, state } = await getPublicInstitutionsViewModel();

  return (
    <div className={cx(shell.page, styles.page)}>
      <header className={styles.header}>
        <div>
          <div className={styles.eyebrow}>Public Discovery</div>
          <h1 className={styles.title}>Browse Institutions</h1>
          <p className={styles.subtitle}>
            Verified UAE education institutions contributing challenges, solutions, and public-safe insight.
          </p>
        </div>
        <div className={styles.stats}>
          <span className={styles.statBadge}>{institutions.length} Institutions</span>
        </div>
      </header>

      {state === "setup" && (
        <p className={styles.notice}>
          Connect NEXT_PUBLIC_SUPABASE_URL to load verified institutions.
        </p>
      )}

      {state === "error" && (
        <p className={styles.notice}>
          There was an error loading the institutions list.
        </p>
      )}

      <div className={styles.grid}>
        {institutions.map((institution) => {
          const sectorPresentation = resolveInstitutionSectorPresentation(institution);

          return (
            <article className={styles.card} key={institution.id}>
              <div className={styles.cardHeader}>
                <div
                  className={styles.logoMark}
                  aria-hidden="true"
                  style={{
                    background: `linear-gradient(135deg, ${withAlpha(
                      sectorPresentation.color,
                      0.16,
                    )}, ${withAlpha(sectorPresentation.color, 0.04)})`,
                    color: sectorPresentation.color,
                  }}
                >
                  {getInstitutionIcon(institution)}
                </div>
                <div>
                  <div className={styles.cardTitle}>{institution.name}</div>
                  <div className={styles.cardBadges}>
                    <span
                      className={styles.typeBadge}
                      style={{
                        background: withAlpha(sectorPresentation.color, 0.12),
                        borderColor: withAlpha(sectorPresentation.color, 0.28),
                        color: sectorPresentation.color,
                      }}
                    >
                      {institution.institutionType ?? "Institution"}
                    </span>
                    <span className={styles.privacyBadge}>
                      {institution.privacyLevel ?? "Verified"}
                    </span>
                  </div>
                </div>
              </div>

              <p className={styles.cardDescription}>{institution.description}</p>
              <div className={styles.profileMeta}>
                {institution.headquartersLabel && <span>{institution.headquartersLabel}</span>}
                {institution.activeSince && <span>Active since {institution.activeSince}</span>}
              </div>
              {institution.sectorFocus && (
                <p className={styles.focusText} style={{ borderColor: sectorPresentation.color }}>
                  {institution.sectorFocus}
                </p>
              )}
              <div className={styles.cardMeta}>
                <div className={styles.metaItem}>
                  <span className={styles.metaValue}>{institution.publishedChallengeCount}</span>
                  <span className={styles.metaLabel}>Submitted</span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaValue}>{institution.publishedSolutionCount}</span>
                  <span className={styles.metaLabel}>Matched</span>
                </div>
              </div>
              <Link
                className={styles.cardLink}
                href={`/institutions/${institution.slug}` as Route}
                style={{ color: sectorPresentation.color }}
              >
                View Profile →
              </Link>
            </article>
          );
        })}
        {institutions.length === 0 && state === "empty" && (
          <p className={styles.emptyText}>No institutions found.</p>
        )}
      </div>
    </div>
  );
}
