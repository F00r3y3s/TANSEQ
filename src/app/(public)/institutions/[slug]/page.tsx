import Link from "next/link";
import type { Route } from "next";
import { notFound } from "next/navigation";

import { routePageStyles as shell } from "@/components/shell/route-page";
import { withAlpha } from "@/lib/color";
import { cx } from "@/lib/cx";
import { getPublicInstitutionDetailViewModel } from "@/lib/data/public-institutions";
import { resolveInstitutionSectorPresentation } from "@/lib/institution-sector";
import styles from "./page.module.css";

type Props = {
  params: Promise<{ slug: string }>;
};

function getInstitutionMark(name: string, iconKey?: string | null) {
  if (iconKey === "landmark") {
    return "MOE";
  }

  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default async function InstitutionDetailPage({ params }: Props) {
  const { slug } = await params;
  const { institution, recentChallenges, recentSolutions } =
    await getPublicInstitutionDetailViewModel(slug);

  if (!institution) {
    notFound();
  }

  const sectorPresentation = resolveInstitutionSectorPresentation(institution);

  return (
    <div className={cx(shell.page, styles.page)}>
      <header className={styles.header}>
        <div className={styles.identityRow}>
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
            {getInstitutionMark(institution.name, institution.iconKey)}
          </div>
          <div>
            <div className={styles.badgeRow}>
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
              <span className={styles.privacyBadge}>{institution.privacyLevel ?? "Verified"}</span>
            </div>
            <h1 className={styles.title}>{institution.name}</h1>
            <p className={styles.subtitle}>{institution.description}</p>
          </div>
        </div>

        <div className={styles.meta}>
          {institution.headquartersLabel && (
            <div className={styles.metaItem}>{institution.headquartersLabel}</div>
          )}
          {institution.activeSince && (
            <div className={styles.metaItem}>Active since {institution.activeSince}</div>
          )}
          {institution.websiteUrl && (
            <div className={styles.metaItem}>
              <a
                className={styles.websiteLink}
                href={institution.websiteUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                {new URL(institution.websiteUrl).hostname}
              </a>
            </div>
          )}
        </div>
      </header>

      {institution.sectorFocus && (
        <section
          className={styles.profileBand}
          style={{ borderColor: withAlpha(sectorPresentation.color, 0.24) }}
        >
          <div className={styles.bandLabel} style={{ color: sectorPresentation.color }}>
            Institution Focus
          </div>
          <p>{institution.sectorFocus}</p>
        </section>
      )}

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <span className={styles.statValue}>{institution.publishedChallengeCount}</span>
          <span className={styles.statLabel}>Challenges Submitted</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statValue}>{institution.publishedSolutionCount}</span>
          <span className={styles.statLabel}>Solutions Matched</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statValue}>{institution.privacyLevel ?? "Verified"}</span>
          <span className={styles.statLabel}>Privacy Level</span>
        </div>
      </div>

      <section className={styles.activityGrid}>
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Recent Challenges</h2>
          {recentChallenges.length > 0 ? (
            <div className={styles.recordList}>
              {recentChallenges.map((challenge) => {
                const challengeSector = resolveInstitutionSectorPresentation({
                  name: challenge.sectorName,
                  sectorFocus: challenge.sectorName,
                });

                return (
                  <Link
                    className={styles.recordItem}
                    href={`/challenges/${challenge.slug}` as Route}
                    key={challenge.id}
                  >
                    <span className={styles.recordTitle}>{challenge.title}</span>
                    <span className={styles.recordMeta}>
                      <span
                        className={styles.recordBadge}
                        style={{
                          background: withAlpha(challengeSector.color, 0.12),
                          borderColor: withAlpha(challengeSector.color, 0.28),
                          color: challengeSector.color,
                        }}
                      >
                        {challenge.sectorName}
                      </span>
                      <span>{challenge.linkedSolutionCount} matched</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          ) : (
            <p className={styles.emptyState}>No public challenges published yet.</p>
          )}
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Matched Solutions</h2>
          {recentSolutions.length > 0 ? (
            <div className={styles.recordList}>
              {recentSolutions.map((solution) => {
                const solutionSector = resolveInstitutionSectorPresentation({
                  name: solution.sectorName,
                  sectorFocus: solution.sectorName,
                });

                return (
                  <Link
                    className={styles.recordItem}
                    href={`/solutions/${solution.slug}` as Route}
                    key={solution.id}
                  >
                    <span className={styles.recordTitle}>{solution.title}</span>
                    <span className={styles.recordMeta}>
                      <span
                        className={styles.recordBadge}
                        style={{
                          background: withAlpha(solutionSector.color, 0.12),
                          borderColor: withAlpha(solutionSector.color, 0.28),
                          color: solutionSector.color,
                        }}
                      >
                        {solution.sectorName}
                      </span>
                      <span>{solution.accessModel}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          ) : (
            <p className={styles.emptyState}>No public solutions matched yet.</p>
          )}
        </div>
      </section>
    </div>
  );
}
