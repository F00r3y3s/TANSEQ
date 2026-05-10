import Link from "next/link";
import type { Route } from "next";

import { routePageStyles as shell } from "@/components/shell/route-page";
import { cx } from "@/lib/cx";
import { getPublicAnalyticsViewModel } from "@/lib/data/public-analytics";

import styles from "./page.module.css";

const rangeHrefMap: Record<"7d" | "30d", Route> = {
  "7d": "/analytics",
  "30d": "/analytics?range=30d",
};

function buildSectorDetailHref(range: "7d" | "30d", sectorSlug: string): Route {
  const params = new URLSearchParams();

  if (range === "30d") {
    params.set("range", range);
  }

  params.set("panel", "sector");
  params.set("sector", sectorSlug);

  return `/analytics?${params.toString()}` as Route;
}

const chipToneClassMap = {
  blue: styles.chipBlue,
  gold: styles.chipGold,
  green: styles.chipGreen,
  red: styles.chipRed,
} as const;

const sparkToneMap = {
  blue: {
    fill: "rgba(27, 58, 107, 0.14)",
    stroke: "#1B3A6B",
  },
  gold: {
    fill: "rgba(27, 58, 107, 0.12)",
    stroke: "#1B3A6B",
  },
  green: {
    fill: "rgba(46, 125, 82, 0.14)",
    stroke: "#2E7D52",
  },
  red: {
    fill: "rgba(192, 57, 43, 0.14)",
    stroke: "#C0392B",
  },
} as const;

const trafficToneClassMap = {
  blue: styles.trafficBlue,
  gold: styles.trafficGold,
  green: styles.trafficGreen,
  muted: styles.trafficMuted,
  teal: styles.trafficTeal,
} as const;

type AnalyticsPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

type ChartTone = keyof typeof sparkToneMap;
type AnalyticsViewModel = Awaited<ReturnType<typeof getPublicAnalyticsViewModel>>;
type ChartPoint = { x: number; y: number };

const activityLegend = [
  { label: "This week", tone: "blue" },
  { label: "Previous", tone: "muted" },
  { label: "AI Events", tone: "green" },
] as const;

function buildLinePath(values: number[], width: number, height: number, padding = 0) {
  const series = values.length > 0 ? values : [0];
  const maxValue = Math.max(...series, 1);
  const usableWidth = width - padding * 2;
  const usableHeight = height - padding * 2;

  return series
    .map((value, index) => {
      const x =
        padding +
        (series.length === 1 ? usableWidth / 2 : (usableWidth / (series.length - 1)) * index);
      const y = padding + usableHeight - (value / maxValue) * usableHeight;

      return `${index === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`;
    })
    .join(" ");
}

function buildAreaPath(values: number[], width: number, height: number, padding = 0) {
  const series = values.length > 0 ? values : [0];
  const line = buildLinePath(series, width, height, padding);
  const startX = padding;
  const endX = width - padding;
  const baseline = height - padding;

  return `${line} L ${endX.toFixed(2)} ${baseline.toFixed(2)} L ${startX.toFixed(
    2,
  )} ${baseline.toFixed(2)} Z`;
}

function getScaledChartPoints(
  values: number[],
  {
    height,
    maxValue,
    paddingBottom,
    paddingLeft,
    paddingRight,
    paddingTop,
    width,
  }: {
    height: number;
    maxValue: number;
    paddingBottom: number;
    paddingLeft: number;
    paddingRight: number;
    paddingTop: number;
    width: number;
  },
) {
  const series = values.length > 0 ? values : [0];
  const usableWidth = width - paddingLeft - paddingRight;
  const usableHeight = height - paddingTop - paddingBottom;

  return series.map((value, index) => {
    const x =
      paddingLeft +
      (series.length === 1 ? usableWidth / 2 : (usableWidth / (series.length - 1)) * index);
    const y =
      paddingTop +
      usableHeight -
      (Math.max(value, 0) / Math.max(maxValue, 1)) * usableHeight;

    return { x, y };
  });
}

function buildSmoothPath(points: ChartPoint[]) {
  if (points.length === 0) {
    return "";
  }

  if (points.length === 1) {
    const [point] = points;

    return `M ${point.x.toFixed(2)} ${point.y.toFixed(2)}`;
  }

  const commands = [`M ${points[0]!.x.toFixed(2)} ${points[0]!.y.toFixed(2)}`];

  for (let index = 0; index < points.length - 1; index += 1) {
    const current = points[index]!;
    const next = points[index + 1]!;
    const previous = points[index - 1] ?? current;
    const following = points[index + 2] ?? next;
    const controlOneX = current.x + (next.x - previous.x) / 6;
    const controlOneY = current.y + (next.y - previous.y) / 6;
    const controlTwoX = next.x - (following.x - current.x) / 6;
    const controlTwoY = next.y - (following.y - current.y) / 6;

    commands.push(
      `C ${controlOneX.toFixed(2)} ${controlOneY.toFixed(2)} ${controlTwoX.toFixed(
        2,
      )} ${controlTwoY.toFixed(2)} ${next.x.toFixed(2)} ${next.y.toFixed(2)}`,
    );
  }

  return commands.join(" ");
}

function buildSmoothAreaPath(points: ChartPoint[], baselineY: number) {
  if (points.length === 0) {
    return "";
  }

  const firstPoint = points[0]!;
  const lastPoint = points[points.length - 1]!;

  return `${buildSmoothPath(points)} L ${lastPoint.x.toFixed(2)} ${baselineY.toFixed(
    2,
  )} L ${firstPoint.x.toFixed(2)} ${baselineY.toFixed(2)} Z`;
}

function Sparkline({ points, tone }: { points: number[]; tone: ChartTone }) {
  const palette = sparkToneMap[tone];

  return (
    <svg aria-hidden="true" className={styles.sparkline} viewBox="0 0 164 40">
      <title>{`Trend: ${points.join(", ")}`}</title>
      <defs>
        <filter id="sparklineGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      <path d={buildAreaPath(points, 164, 40, 0)} fill={palette.fill} />
      <path
        d={buildSmoothPath(getScaledChartPoints(points, {
          height: 40,
          maxValue: Math.max(...(points.length > 0 ? points : [0]), 1),
          paddingBottom: 0,
          paddingLeft: 0,
          paddingRight: 0,
          paddingTop: 0,
          width: 164,
        }))}
        fill="none"
        stroke={palette.stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
        filter="url(#sparklineGlow)"
      />
    </svg>
  );
}

function ActivityChart({
  maxValue,
  points,
}: {
  maxValue: number;
  points: AnalyticsViewModel["trend"]["points"];
}) {
  const width = 560;
  const height = 196;
  const paddingLeft = 22;
  const paddingRight = 4;
  const paddingTop = 14;
  const paddingBottom = 26;
  const signalSeries = points.map((point) => point.aiEvents);
  const currentSeries = points.map((point) => point.thisWeek);
  const previousSeries = points.map((point) => point.previous);
  const displayMax = Math.max(maxValue, 1);
  const currentPoints = getScaledChartPoints(currentSeries, {
    height,
    maxValue: displayMax,
    paddingBottom,
    paddingLeft,
    paddingRight,
    paddingTop,
    width,
  });
  const previousPoints = getScaledChartPoints(previousSeries, {
    height,
    maxValue: displayMax,
    paddingBottom,
    paddingLeft,
    paddingRight,
    paddingTop,
    width,
  });
  const signalPoints = getScaledChartPoints(signalSeries, {
    height,
    maxValue: displayMax,
    paddingBottom,
    paddingLeft,
    paddingRight,
    paddingTop,
    width,
  });
  const gridValues = [1, 0.8, 0.6, 0.4, 0.2, 0];
  const baselineY = height - paddingBottom;

  return (
    <svg
      aria-label="Platform activity chart"
      className={styles.activityChart}
      role="img"
      viewBox={`0 0 ${width} ${height}`}
    >
      <title>
        Platform activity. Hover each period for challenge, solution benchmark, and AI event counts.
      </title>
      <defs>
        <linearGradient id="activityGoldFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#E8A020" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#E8A020" stopOpacity="0.0" />
        </linearGradient>
        <linearGradient id="activityGreenFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#4A9D5C" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#4A9D5C" stopOpacity="0.0" />
        </linearGradient>
        <filter id="lineShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="rgba(0,0,0,0.15)" />
        </filter>
      </defs>

      {gridValues.map((ratio) => {
        const value = Math.round(displayMax * ratio);
        const y = paddingTop + (height - paddingTop - paddingBottom) * (1 - ratio);

        return (
          <g key={ratio}>
            <line
              className={styles.activityGrid}
              x1={paddingLeft}
              x2={width - paddingRight}
              y1={y}
              y2={y}
            />
            <text className={styles.activityTickLabel} x={paddingLeft - 8} y={y + 3}>
              {value}
            </text>
          </g>
        );
      })}

      <path
        className={styles.activityAreaGold}
        d={buildSmoothAreaPath(currentPoints, baselineY)}
        fill="url(#activityGoldFill)"
      />
      <path
        className={styles.activityAreaGreen}
        d={buildSmoothAreaPath(signalPoints, baselineY)}
        fill="url(#activityGreenFill)"
      />

      <path
        className={styles.activityLineGold}
        d={buildSmoothPath(currentPoints)}
        filter="url(#lineShadow)"
        strokeWidth="3"
      />
      <path
        className={styles.activityLinePrevious}
        d={buildSmoothPath(previousPoints)}
      />
      <path
        className={styles.activityLineGreen}
        d={buildSmoothPath(signalPoints)}
        filter="url(#lineShadow)"
        strokeWidth="3"
      />

      {points.map((point, index) => {
        const challenge = currentPoints[index]!;
        const signal = signalPoints[index]!;
        const previous = previousPoints[index]!;
        const labelX = challenge.x;
        const periodLabel = `${point.label}: ${point.thisWeek} challenges, ${point.previous} solution benchmark, ${point.aiEvents} AI events`;
        const hitboxWidth = Math.max(
          36,
          (width - paddingLeft - paddingRight) / Math.max(points.length, 1),
        );

        return (
          <g key={point.label}>
            <title>{periodLabel}</title>
            <rect
              className={styles.chartHitbox}
              height={height - paddingTop - paddingBottom}
              width={hitboxWidth}
              x={Math.max(paddingLeft, labelX - hitboxWidth / 2)}
              y={paddingTop}
            />
            <circle className={styles.activityDotGold} cx={challenge.x} cy={challenge.y} r="2.4" />
            <circle className={styles.activityDotPrevious} cx={previous.x} cy={previous.y} r="2" />
            <circle className={styles.activityDotGreen} cx={signal.x} cy={signal.y} r="2.2" />
            <text className={styles.activityLabel} textAnchor="middle" x={labelX} y={height - 4}>
              {point.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function MiniBarChart({
  highlightLast = false,
  labelPrefix = "Bucket",
  points,
  tone,
}: {
  highlightLast?: boolean;
  labelPrefix?: string;
  points: number[];
  tone: Exclude<ChartTone, "red">;
}) {
  const palette = sparkToneMap[tone];
  const width = 220;
  const height = 76;
  const series = points.length > 0 ? points : [0, 0, 0];
  const maxValue = Math.max(...series, 1);
  const barWidth = width / Math.max(series.length, 1) - 3;

  return (
    <svg
      aria-label={`${labelPrefix} bar chart`}
      className={styles.miniBarChart}
      role="img"
      viewBox={`0 0 ${width} ${height}`}
    >
      <title>{`${labelPrefix} values: ${series.join(", ")}`}</title>
      {series.map((value, index) => {
        const barHeight = maxValue === 0 ? 0 : (value / maxValue) * (height - 4);
        const x = index * (barWidth + 3);
        const y = height - barHeight;
        const fill =
          highlightLast && index === series.length - 1
            ? sparkToneMap.gold.stroke
            : `${palette.stroke}${tone === "gold" ? "33" : "2e"}`;

        return (
          <rect
            fill={fill}
            height={Math.max(barHeight, value === 0 ? 8 : 14)}
            key={`${value}-${index}`}
            rx="3"
            ry="3"
            width={Math.max(barWidth, 4)}
            x={x}
            y={Math.min(y, height - 8)}
          >
            <title>{`${labelPrefix} ${index + 1}: ${value}`}</title>
          </rect>
        );
      })}
    </svg>
  );
}

function CompletionRing({ percent }: { percent: number }) {
  const radius = 15.9;
  const circumference = 2 * Math.PI * radius;
  const dashArray = `${(Math.max(0, Math.min(percent, 100)) / 100) * circumference} ${circumference}`;

  return (
    <div className={styles.ringWrap}>
      <svg aria-hidden="true" className={styles.ring} viewBox="0 0 36 36">
        <defs>
          <filter id="ringGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="var(--gold)" floodOpacity="0.3" />
          </filter>
        </defs>
        <circle className={styles.ringTrack} cx="18" cy="18" fill="none" r={radius} />
        <circle
          className={styles.ringProgress}
          cx="18"
          cy="18"
          fill="none"
          r={radius}
          strokeDasharray={dashArray}
          filter="url(#ringGlow)"
        />
      </svg>
      <span className={styles.ringLabel}>{percent}%</span>
    </div>
  );
}

function SectorDonut({
  segments,
}: {
  segments: AnalyticsViewModel["sectorDonut"]["segments"];
}) {
  if (segments.length === 0) {
    return <div className={styles.donutEmpty} />;
  }

  const radius = 43;
  const circumference = 2 * Math.PI * radius;
  const total = Math.max(
    segments.reduce((sum, segment) => sum + segment.value, 0),
    1,
  );
  const arcSegments = segments.reduce<
    Array<{
      dashOffset: number;
      length: number;
      segment: (typeof segments)[number];
    }>
  >((items, segment) => {
    const previousOffset = items.reduce((sum, item) => sum + item.length, 0);
    const length = (segment.value / total) * circumference;

    return [
      ...items,
      {
        dashOffset: -previousOffset,
        length,
        segment,
      },
    ];
  }, []);

  return (
    <svg aria-label="Sector distribution chart" className={styles.donut} role="img" viewBox="0 0 116 116">
      <title>Sector distribution. Hover each arc or click the legend for sector detail.</title>
      <circle className={styles.donutTrack} cx="58" cy="58" r={radius} />
      {arcSegments.map(({ dashOffset, length, segment }) => {
        return (
          <circle
            className={styles.donutSegment}
            cx="58"
            cy="58"
            key={segment.label}
            r={radius}
            stroke={segment.color}
            strokeDasharray={`${length} ${circumference - length}`}
            strokeDashoffset={dashOffset}
          >
            <title>
              {segment.label}: {segment.total} records, {segment.share}
            </title>
          </circle>
        );
      })}
      <circle className={styles.donutHole} cx="58" cy="58" r="26" />
    </svg>
  );
}

function getSectorLegendLabel(label: string) {
  const shortLabelMap: Record<string, string> = {
    "Ministry of Education": "Ministry",
    "Public Schools (K-12)": "Public Schools",
    "Private Schools (K-12)": "Private Schools",
    "Universities & HE": "Universities",
    "Research Institutions": "Research",
    "EdTech Providers": "EdTech",
    "Foundations & NGOs": "Foundations",
  };

  if (shortLabelMap[label]) {
    return shortLabelMap[label];
  }

  if (label.includes(" / ")) {
    return label.split(" / ")[0] ?? label;
  }

  return label;
}

export default async function AnalyticsPage({ searchParams }: AnalyticsPageProps) {
  const analytics = await getPublicAnalyticsViewModel(searchParams);
  const isLive = analytics.state === "live";

  return (
    <div className={cx(shell.page, styles.page)}>
      <header className={styles.header}>
        <div>
          <div className={styles.eyebrow}>Analytics Overview</div>
          <h1 className={styles.title}>Platform Intelligence</h1>
        </div>
        <div className={styles.chips}>
          {analytics.alertChips.map((chip) => (
            <div className={cx(styles.chip, chipToneClassMap[chip.tone])} key={chip.label}>
              <span>{chip.icon}</span>
              <span>
                {chip.value} {chip.label}
              </span>
            </div>
          ))}
        </div>
      </header>

      {!isLive ? <p className={styles.notice}>{analytics.supportingText}</p> : null}

      <section className={styles.statRow}>
        {analytics.sparkCards.map((card) => (
          <article className={styles.sparkCard} key={card.label}>
            <div className={styles.cardLabel}>{card.label}</div>
            <div className={styles.sparkValueRow}>
              <div className={cx(styles.sparkValue, card.tone === "gold" && styles.sparkValueGold)}>
                {card.value}
              </div>
              <span
                className={cx(
                  styles.deltaBadge,
                  card.deltaDirection === "up" ? styles.deltaPositive : styles.deltaNegative,
                )}
              >
                {card.deltaLabel}
              </span>
            </div>
            <div className={styles.sparkFrame}>
              <Sparkline points={card.points} tone={card.tone} />
            </div>
          </article>
        ))}

        <article className={styles.goalCard}>
          <div className={styles.goalHeader}>
            <div>
              <div className={styles.cardLabel}>Goals Completed</div>
              <div className={styles.goalValue}>{analytics.goalCard.total}</div>
            </div>
            <CompletionRing percent={analytics.goalCard.progressPercent} />
          </div>
          <div className={styles.goalMeta}>
            <span>Active Tracking</span>
            <span className={styles.goalMetaValue}>
              {analytics.goalCard.activeTrackingCount}
              <span className={styles.goalMetaBadge}>
                {analytics.goalCard.activeTrackingPercent}%
              </span>
            </span>
          </div>
          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{ width: `${analytics.goalCard.trackingBarPercent}%` }}
            />
          </div>
        </article>
      </section>

      <section className={styles.mainGrid}>
        <article className={styles.card}>
          <div className={styles.cardHeader}>
            <div>
              <div className={styles.cardTitle}>Platform Activity</div>
              <div className={styles.cardSubtitle}>
                Problems · Solutions · AI Events — last{" "}
                {analytics.filters.range === "7d" ? "7 days" : "30 days"}
              </div>
            </div>
            <div className={styles.chartHeaderControls}>
              <div className={styles.chartLegend}>
                {activityLegend.map((item) => (
                  <div className={styles.chartLegendItem} key={item.label}>
                    <span
                        className={cx(
                          styles.chartLegendSwatch,
                        item.tone === "blue"
                          ? styles.chartLegendGold
                          : item.tone === "muted"
                            ? styles.chartLegendMuted
                          : item.tone === "green"
                            ? styles.chartLegendGreen
                            : styles.chartLegendBlue,
                      )}
                    />
                    <span>
                      {item.label === "This week"
                        ? "Challenges"
                        : item.label === "Previous"
                          ? "Solutions benchmark"
                          : item.label}
                    </span>
                  </div>
                ))}
              </div>
              <div className={styles.tabs}>
                <Link
                  className={cx(
                    styles.tab,
                    analytics.filters.range === "7d" && styles.tabActive,
                  )}
                  href={rangeHrefMap["7d"]}
                >
                  7 days
                </Link>
                <Link
                  className={cx(
                    styles.tab,
                    analytics.filters.range === "30d" && styles.tabActive,
                  )}
                  href={rangeHrefMap["30d"]}
                >
                  30 days
                </Link>
              </div>
            </div>
          </div>

          {analytics.trend.points.some(
            (point) => point.thisWeek > 0 || point.previous > 0 || point.aiEvents > 0,
          ) ? (
            <>
              <ActivityChart maxValue={analytics.trend.maxValue} points={analytics.trend.points} />
              <div className={styles.summaryRow}>
                {analytics.trend.summary.map((item) => (
                  <div className={styles.summaryItem} key={item.label}>
                    <div
                      className={cx(
                        styles.summaryDot,
                        item.tone === "gold"
                          ? styles.summaryGold
                          : item.tone === "green"
                            ? styles.summaryGreen
                            : styles.summaryBlue,
                      )}
                    />
                    <div>
                      <div className={styles.summaryValue}>{item.value}</div>
                      <div className={styles.summaryLabel}>{item.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className={styles.note}>{analytics.emptyMessage}</p>
          )}
        </article>

        <div className={styles.rightStack}>
          <article className={styles.card}>
            <div className={styles.cardHeader}>
              <div>
                <div className={styles.cardTitle}>Active Users Now</div>
                <div className={styles.cardSubtitle}>Last 30 minutes</div>
              </div>
              <span className={styles.liveBadge}>● LIVE</span>
            </div>
            <div className={styles.liveValue}>{analytics.liveUsersCard.total}</div>
            <MiniBarChart
              highlightLast
              labelPrefix="Active user interval"
              points={analytics.liveUsersCard.points}
              tone="gold"
            />
            <div className={styles.regionList}>
              {analytics.liveUsersCard.regions.map((region) => (
                <div className={styles.regionRow} key={region.label}>
                  <span>
                    {region.label}
                    <small>{region.note}</small>
                  </span>
                  <span
                    className={cx(
                      styles.regionValue,
                      region.tone === "gold"
                        ? styles.regionGold
                        : region.tone === "green"
                          ? styles.regionGreen
                          : styles.regionBlue,
                    )}
                  >
                    {region.total}
                  </span>
                </div>
              ))}
            </div>
          </article>

          <article className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.cardTitle}>Weekly Sessions</div>
            </div>
            <MiniBarChart
              labelPrefix="Weekly session"
              points={analytics.weeklySessionsCard.points}
              tone="green"
            />
            <div className={styles.sessionsSummary}>
              <div className={styles.sessionsRate}>{analytics.weeklySessionsCard.completionRate}</div>
              <div className={styles.sessionsNote}>{analytics.weeklySessionsCard.note}</div>
              <div className={styles.sessionsDetail}>{analytics.weeklySessionsCard.summary}</div>
            </div>
          </article>
        </div>
      </section>

      <section className={styles.bottomGrid}>
        <article className={cx(styles.card, styles.sectorCard)}>
          <div className={styles.cardHeader}>
            <div className={styles.cardTitle}>By Sector</div>
          </div>
          {analytics.sectorDonut.segments.length > 0 ? (
            <div className={styles.donutRow}>
              <SectorDonut segments={analytics.sectorDonut.segments} />
              <div className={styles.legend}>
                {analytics.sectorDonut.segments.map((segment) => (
                  <Link
                    className={cx(
                      styles.legendItem,
                      segment.sectorSlug && analytics.filters.sectorSlug === segment.sectorSlug && styles.legendItemActive,
                    )}
                    href={
                      segment.sectorSlug
                        ? buildSectorDetailHref(analytics.filters.range, segment.sectorSlug)
                        : "/analytics"
                    }
                    key={segment.label}
                  >
                    <div className={styles.legendLabelWrap}>
                      <span
                        className={styles.legendDot}
                        style={{ backgroundColor: segment.color }}
                      />
                      <span className={styles.legendLabel} title={segment.label}>
                        {getSectorLegendLabel(segment.label)}
                      </span>
                    </div>
                    <span className={styles.legendValue}>{segment.share}</span>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <p className={styles.note}>Sector distribution will appear here once activity is available.</p>
          )}
        </article>

        <article className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.cardTitle}>UAE Institution Footprint</div>
          </div>
          {analytics.geographyRows.length > 0 ? (
            <div className={styles.geoGrid}>
              {analytics.geographyRows.map((row) => (
                <div className={styles.geoRow} key={row.label}>
                  <div className={styles.geoLabel}>{row.label}</div>
                  <div className={styles.geoTrack}>
                    <div
                      className={styles.geoFill}
                      style={{ backgroundColor: row.color, width: row.width }}
                    />
                  </div>
                  <div className={styles.geoValue} title={row.note}>{row.total}</div>
                </div>
              ))}
            </div>
          ) : (
            <p className={styles.note}>Public institution footprint will appear here once institution profiles are available.</p>
          )}
        </article>

        <article className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.cardTitle}>Traffic Sources</div>
          </div>
          {analytics.trafficSources.length > 0 ? (
            <div className={styles.trafficList}>
              {analytics.trafficSources.map((source) => (
                <div className={styles.trafficRow} key={source.label}>
                  <span>{source.label}</span>
                  <div className={styles.trafficTrack}>
                    <div
                      className={cx(styles.trafficFill, trafficToneClassMap[source.tone])}
                      style={{ width: source.width }}
                    />
                  </div>
                  <span className={styles.trafficValue}>
                    {source.total}{" "}
                    <span
                      className={cx(
                        styles.trafficChange,
                        source.changeDirection === "up"
                          ? styles.deltaPositiveText
                          : styles.deltaNegativeText,
                      )}
                    >
                      {source.changeDirection === "up" ? "↑" : "↓"}
                      {source.changeLabel}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className={styles.note}>Traffic sources will appear here once the activity surface has enough data.</p>
          )}
        </article>

        <article className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.cardTitle}>Live Activity</div>
            <span className={styles.liveBadge}>● LIVE</span>
          </div>
          {analytics.recentSignals.length > 0 ? (
            <div className={styles.feed}>
              {analytics.recentSignals.map((item) =>
                item.href ? (
                  <Link className={styles.feedItem} href={item.href as Route} key={`${item.text}-${item.meta}`}>
                    <span
                      className={cx(
                        styles.feedIcon,
                        item.iconTone === "gold"
                          ? styles.feedGold
                          : item.iconTone === "green"
                            ? styles.feedGreen
                            : item.iconTone === "blue"
                              ? styles.feedBlue
                              : item.iconTone === "teal"
                                ? styles.feedTeal
                                : styles.feedRed,
                      )}
                    >
                      {item.icon}
                    </span>
                    <div>
                      <div className={styles.feedText}>{item.text}</div>
                      <div className={styles.feedMeta}>{item.meta}</div>
                    </div>
                  </Link>
                ) : (
                  <div className={styles.feedItem} key={`${item.text}-${item.meta}`}>
                    <span
                      className={cx(
                        styles.feedIcon,
                        item.iconTone === "gold"
                          ? styles.feedGold
                          : item.iconTone === "green"
                            ? styles.feedGreen
                            : item.iconTone === "blue"
                              ? styles.feedBlue
                              : item.iconTone === "teal"
                                ? styles.feedTeal
                                : styles.feedRed,
                      )}
                    >
                      {item.icon}
                    </span>
                    <div>
                      <div className={styles.feedText}>{item.text}</div>
                      <div className={styles.feedMeta}>{item.meta}</div>
                    </div>
                  </div>
                ),
              )}
            </div>
          ) : (
            <p className={styles.note}>No public-safe signals were recorded in this window yet.</p>
          )}
        </article>
      </section>

      {analytics.detailPanel && (
        <section className={styles.detailPanel}>
          <div className={styles.detailHeader}>
            <div>
              <div className={styles.cardTitle}>{analytics.detailPanel.title}</div>
              <div className={styles.cardSubtitle}>{analytics.detailPanel.subtitle}</div>
            </div>
            <Link className={styles.tab} href={rangeHrefMap[analytics.filters.range]}>
              Clear detail
            </Link>
          </div>
          <div className={styles.detailStats}>
            {analytics.detailPanel.stats.map((stat) => (
              <div className={styles.detailStat} key={stat.label}>
                <span>{stat.value}</span>
                <small>{stat.label}</small>
              </div>
            ))}
          </div>
          <div className={styles.detailGrid}>
            <div>
              <div className={styles.detailColumnTitle}>Challenges</div>
              {analytics.detailPanel.challenges.map((item) => (
                <Link className={styles.detailItem} href={item.href as Route} key={item.href}>
                  <span>{item.label}</span>
                  <small>{item.meta}</small>
                </Link>
              ))}
            </div>
            <div>
              <div className={styles.detailColumnTitle}>Solutions</div>
              {analytics.detailPanel.solutions.map((item) => (
                <Link className={styles.detailItem} href={item.href as Route} key={item.href}>
                  <span>{item.label}</span>
                  <small>{item.meta}</small>
                </Link>
              ))}
            </div>
            <div>
              <div className={styles.detailColumnTitle}>Institutions</div>
              {analytics.detailPanel.institutions.map((item) => (
                <Link className={styles.detailItem} href={item.href as Route} key={item.href}>
                  <span>{item.label}</span>
                  <small>{item.meta}</small>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
