import type { CSSProperties } from "react";

import { Badge, type BadgeTone } from "@/components/ui/badge";
import { Surface } from "@/components/ui/surface";
import { withAlpha } from "@/lib/color";
import { cx } from "@/lib/cx";

import styles from "./challenge-card.module.css";

type CSSVariableStyle = CSSProperties & Record<`--${string}`, string>;

type ChallengeCardProps = {
  anonymous?: boolean;
  companyLabel?: string;
  meta: readonly string[];
  sectorColor?: string;
  sectorLabel: string;
  sectorTone: BadgeTone;
  statusLabel: string;
  statusTone: BadgeTone;
  summary: string;
  title: string;
};

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function ChallengeCard({
  anonymous = false,
  companyLabel,
  meta,
  sectorColor,
  sectorLabel,
  sectorTone,
  statusLabel,
  statusTone,
  summary,
  title,
}: ChallengeCardProps) {
  const ownerLabel = anonymous ? "Anonymous" : companyLabel ?? "Verified Member";
  const avatarLabel = anonymous ? "👤" : getInitials(ownerLabel);
  const sectorBadgeStyle = sectorColor
    ? ({
        "--badge-background": withAlpha(sectorColor, 0.12),
        "--badge-border": withAlpha(sectorColor, 0.3),
        "--badge-color": sectorColor,
      } as CSSVariableStyle)
    : undefined;

  return (
    <Surface className={styles.card} interactive>
      <div className={styles.top}>
        <div className={styles.topMeta}>
          <Badge style={sectorBadgeStyle} tone={sectorTone}>
            {sectorLabel}
          </Badge>
          <Badge tone={statusTone}>{statusLabel}</Badge>
        </div>
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.summary}>{summary}</p>
      <div className={styles.footer}>
        <div className={styles.owner}>
          <span
            className={cx(styles.avatar, anonymous && styles.anonymousAvatar)}
            aria-hidden="true"
          >
            {avatarLabel}
          </span>
          {ownerLabel}
        </div>
        <div className={styles.meta}>
          {meta.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </Surface>
  );
}
