import type { CSSProperties } from "react";

import { Badge, type BadgeTone } from "@/components/ui/badge";
import { Surface } from "@/components/ui/surface";
import { withAlpha } from "@/lib/color";

import styles from "./solution-card.module.css";

type CSSVariableStyle = CSSProperties & Record<`--${string}`, string>;

type SolutionCardProps = {
  engagementLabel: string;
  publicationLabel: string;
  publicationTone: BadgeTone;
  regionLabel: string;
  sectorColor?: string;
  sectorLabel: string;
  sectorTone: BadgeTone;
  summary: string;
  title: string;
  votes: number;
};

export function SolutionCard({
  engagementLabel,
  publicationLabel,
  publicationTone,
  regionLabel,
  sectorColor,
  sectorLabel,
  sectorTone,
  summary,
  title,
  votes,
}: SolutionCardProps) {
  const sectorBadgeStyle = sectorColor
    ? ({
        "--badge-background": withAlpha(sectorColor, 0.12),
        "--badge-border": withAlpha(sectorColor, 0.3),
        "--badge-color": sectorColor,
      } as CSSVariableStyle)
    : undefined;

  return (
    <Surface className={styles.card} interactive>
      <div>
        <Badge tone={publicationTone} style={{ marginBottom: "10px" }}>
          {publicationLabel}
        </Badge>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.summary}>{summary}</p>
        <div className={styles.meta}>
          <Badge style={sectorBadgeStyle} tone={sectorTone}>
            {sectorLabel}
          </Badge>
          <span className={styles.region}>{regionLabel}</span>
        </div>
      </div>
      <div className={styles.aside}>
        <span aria-label={`${votes} votes`} className={styles.upvote}>
          ▲ {votes}
        </span>
        <span className={styles.engagement}>{engagementLabel}</span>
      </div>
    </Surface>
  );
}
