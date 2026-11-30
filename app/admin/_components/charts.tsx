"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Search, Star } from "lucide-react";
import {
  CategoryBucket,
  RatingStats,
  ServiceFeedback,
  TimelinePoint,
  formatShortDate,
} from "./types";

interface DonutPieChartProps {
  title: string;
  subtitle?: string;
  data: CategoryBucket[];
  centerLabel?: string;
  emptyText?: string;
}

export function DonutPieChart({
  title,
  subtitle,
  data,
  centerLabel = "Responses",
  emptyText = "No responses available.",
}: DonutPieChartProps) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const total = data.reduce((acc, item) => acc + item.count, 0);

  const radius = 58;
  const circumference = 2 * Math.PI * radius;

  const segments = data.reduce<
    Array<CategoryBucket & { dashLength: number; dashOffset: number }>
  >((acc, item) => {
    const prevSum = acc.reduce((sum, s) => sum + s.dashLength, 0);
    const ratio = total > 0 ? item.count / total : 0;
    const dashLength = ratio * circumference;
    acc.push({
      ...item,
      dashLength,
      dashOffset: -prevSum,
    });
    return acc;
  }, []);

  const hoveredItem = hoveredKey ? data.find((d) => d.key === hoveredKey) : null;

  return (
    <Card className="h-full flex flex-col justify-between shadow-xs">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle className="text-base font-semibold tracking-tight">{title}</CardTitle>
            {subtitle && (
              <CardDescription className="text-xs mt-1">{subtitle}</CardDescription>
            )}
          </div>
          <Badge variant="outline" className="text-xs font-medium tabular-nums shrink-0">
            {total} total
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-2">
        {total === 0 ? (
          <div className="h-48 flex items-center justify-center text-sm text-muted-foreground">
            {emptyText}
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            <div className="relative w-44 h-44 mx-auto">
              <svg viewBox="0 0 160 160" className="w-full h-full -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r={radius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="20"
                  className="text-muted/40"
                />
                {segments.map((seg) =>
                  seg.count > 0 ? (
                    <circle
                      key={seg.key}
                      cx="80"
                      cy="80"
                      r={radius}
                      fill="none"
                      stroke={seg.color}
                      strokeWidth={hoveredKey === seg.key ? 24 : 20}
                      strokeDasharray={`${seg.dashLength} ${circumference}`}
                      strokeDashoffset={seg.dashOffset}
                      className="transition-all duration-200 cursor-pointer"
                      onMouseEnter={() => setHoveredKey(seg.key)}
                      onMouseLeave={() => setHoveredKey(null)}
                    />
                  ) : null
                )}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-5">
                {hoveredItem ? (
                  <>
                    <span className="text-2xl font-bold tracking-tight tabular-nums leading-none">
                      {hoveredItem.percentage.toFixed(0)}%
                    </span>
                    <span className="text-[11px] text-muted-foreground mt-1 line-clamp-2">
                      {hoveredItem.label}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-2xl font-bold tracking-tight tabular-nums leading-none">
                      {total}
                    </span>
                    <span className="text-[11px] text-muted-foreground mt-1">
                      {centerLabel}
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="space-y-2">
              {data.map((item) => (
                <div
                  key={item.key}
                  onMouseEnter={() => setHoveredKey(item.key)}
                  onMouseLeave={() => setHoveredKey(null)}
                  className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-sm transition-colors cursor-default ${
                    hoveredKey === item.key ? "bg-muted" : "hover:bg-muted/50"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="truncate font-medium text-xs sm:text-sm">
                      {item.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 tabular-nums text-xs">
                    <span className="font-semibold">{item.count}</span>
                    <span className="text-muted-foreground w-12 text-right">
                      {item.percentage.toFixed(1)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

interface HorizontalBarChartProps {
  title: string;
  subtitle?: string;
  responseCount: number;
  items: Array<{
    key: string;
    label: string;
    count: number;
    percentage: number;
    color?: string;
    valueText?: string;
  }>;
  emptyText?: string;
  action?: React.ReactNode;
}

export function HorizontalBarChart({
  title,
  subtitle,
  responseCount,
  items,
  emptyText = "No data available.",
  action,
}: HorizontalBarChartProps) {
  return (
    <Card className="h-full shadow-xs">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle className="text-base font-semibold tracking-tight">{title}</CardTitle>
            {subtitle && (
              <CardDescription className="text-xs mt-1">{subtitle}</CardDescription>
            )}
          </div>
          {action ?? (
            <Badge variant="outline" className="text-xs font-medium tabular-nums shrink-0">
              {responseCount} {responseCount === 1 ? "response" : "responses"}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {items.length === 0 || responseCount === 0 ? (
          <div className="h-40 flex items-center justify-center text-sm text-muted-foreground">
            {emptyText}
          </div>
        ) : (
          <div className="space-y-3.5">
            {items.map((item) => (
              <div key={item.key} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs sm:text-sm gap-2">
                  <span className="font-medium truncate">{item.label}</span>
                  <span className="text-xs text-muted-foreground tabular-nums shrink-0">
                    {item.valueText ?? `${item.count} (${item.percentage.toFixed(1)}%)`}
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500 ease-out"
                    style={{
                      width: `${Math.max(item.percentage, item.count > 0 ? 3 : 0)}%`,
                      backgroundColor: item.color || "var(--chart-1)",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

const RATING_COLORS: Record<1 | 2 | 3 | 4 | 5, string> = {
  1: "#ef4444",
  2: "#f97316",
  3: "#eab308",
  4: "#3b82f6",
  5: "#10b981",
};

interface RatingDistributionCardProps {
  stats: RatingStats;
  onInspectQuestion?: (questionId: string) => void;
}

export function RatingDistributionCard({
  stats,
  onInspectQuestion,
}: RatingDistributionCardProps) {
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const maxCount = Math.max(...stats.distribution.map((d) => d.count), 1);

  return (
    <Card className="shadow-xs transition-colors hover:border-foreground/20">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <CardTitle className="text-sm sm:text-base font-semibold tracking-tight leading-snug">
              {stats.label}
            </CardTitle>
            <CardDescription className="text-xs mt-1">
              {stats.count} {stats.count === 1 ? "response" : "responses"} •{" "}
              {stats.topTwoShare.toFixed(0)}% positive (4–5★)
            </CardDescription>
          </div>
          <div className="flex flex-col items-end shrink-0">
            <div className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-0.5 text-xs font-semibold tabular-nums">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              <span>{stats.count > 0 ? stats.average.toFixed(2) : "—"}</span>
              <span className="text-[11px] font-normal text-muted-foreground">/ 5</span>
            </div>
            {onInspectQuestion && (
              <Button
                variant="ghost"
                size="xs"
                className="mt-1 text-xs text-muted-foreground hover:text-foreground px-1.5"
                onClick={() => onInspectQuestion(stats.key)}
              >
                Inspect
                <ArrowUpRight className="h-3 w-3" />
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-2">
        {stats.count === 0 ? (
          <div className="h-32 flex items-center justify-center text-sm text-muted-foreground">
            No ratings yet
          </div>
        ) : (
          <div className="space-y-2.5">
            <div className="grid grid-cols-5 gap-2 items-end h-32 pt-5 px-1 border-b">
              {stats.distribution.map((bucket) => {
                const heightPct = (bucket.count / maxCount) * 100;
                const isHovered = hoveredRating === bucket.rating;
                return (
                  <div
                    key={bucket.rating}
                    className="flex flex-col items-center justify-end h-full"
                    onMouseEnter={() => setHoveredRating(bucket.rating)}
                    onMouseLeave={() => setHoveredRating(null)}
                  >
                    <span
                      className={`text-[11px] tabular-nums mb-1 transition-colors ${
                        isHovered
                          ? "text-foreground font-semibold"
                          : "text-muted-foreground"
                      }`}
                    >
                      {bucket.count > 0
                        ? `${bucket.count} (${bucket.percentage.toFixed(0)}%)`
                        : "0"}
                    </span>
                    <div
                      className="w-full max-w-10 rounded-t-md transition-all duration-300"
                      style={{
                        height: `${bucket.count > 0 ? Math.max(heightPct, 8) : 3}%`,
                        backgroundColor:
                          bucket.count > 0
                            ? RATING_COLORS[bucket.rating]
                            : "rgba(148,163,184,0.25)",
                        opacity: hoveredRating !== null && !isHovered ? 0.5 : 1,
                      }}
                    />
                  </div>
                );
              })}
            </div>
            <div className="grid grid-cols-5 gap-2 text-center text-xs font-medium text-muted-foreground px-1">
              {stats.distribution.map((bucket) => (
                <div key={bucket.rating} className="flex items-center justify-center gap-0.5">
                  <span>{bucket.rating}</span>
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

interface ResponseTimelineChartProps {
  points: TimelinePoint[];
}

export function ResponseTimelineChart({ points }: ResponseTimelineChartProps) {
  const [mode, setMode] = useState<"volume" | "satisfaction">("volume");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const width = 720;
  const height = 220;
  const padX = 28;
  const padTop = 20;
  const padBottom = 30;
  const plotW = width - padX * 2;
  const plotH = height - padTop - padBottom;

  const maxCount = Math.max(...points.map((p) => p.count), 1);

  const coords = points.map((pt, idx) => {
    const x =
      points.length === 1
        ? padX + plotW / 2
        : padX + (idx / (points.length - 1)) * plotW;
    const ratio =
      mode === "volume" ? pt.count / maxCount : Math.min(Math.max(pt.avgSatisfaction / 5, 0), 1);
    const y = padTop + plotH - ratio * plotH;
    return { x, y, pt };
  });

  const linePath =
    coords.length > 0
      ? coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`).join(" ")
      : "";

  const areaPath =
    coords.length > 1
      ? `${linePath} L ${coords[coords.length - 1].x} ${padTop + plotH} L ${coords[0].x} ${
          padTop + plotH
        } Z`
      : "";

  const activePoint = hoveredIdx !== null ? coords[hoveredIdx] : coords[coords.length - 1];

  return (
    <Card className="h-full shadow-xs">
      <CardHeader className="pb-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <CardTitle className="text-base font-semibold tracking-tight">
              Response &amp; Satisfaction Trend
            </CardTitle>
            <CardDescription className="text-xs mt-1">
              {activePoint
                ? `${activePoint.pt.label}: ${activePoint.pt.count} ${
                    activePoint.pt.count === 1 ? "response" : "responses"
                  } • Avg ${activePoint.pt.avgSatisfaction.toFixed(2)} / 5.0`
                : "Submission volume and satisfaction score over time"}
            </CardDescription>
          </div>
          <div className="inline-flex rounded-lg border bg-muted/50 p-0.5 self-start">
            <button
              type="button"
              onClick={() => setMode("volume")}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                mode === "volume"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Volume
            </button>
            <button
              type="button"
              onClick={() => setMode("satisfaction")}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                mode === "satisfaction"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Avg Rating
            </button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-2">
        {points.length === 0 ? (
          <div className="h-56 flex items-center justify-center text-sm text-muted-foreground">
            No submission timeline data available.
          </div>
        ) : (
          <div className="w-full overflow-hidden">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-56 overflow-visible">
              <defs>
                <linearGradient id="trendAreaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor={mode === "volume" ? "var(--chart-1)" : "var(--chart-2)"}
                    stopOpacity="0.32"
                  />
                  <stop
                    offset="100%"
                    stopColor={mode === "volume" ? "var(--chart-1)" : "var(--chart-2)"}
                    stopOpacity="0.02"
                  />
                </linearGradient>
              </defs>

              {/* Horizontal grid lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((step) => {
                const y = padTop + plotH - step * plotH;
                return (
                  <line
                    key={step}
                    x1={padX}
                    x2={width - padX}
                    y1={y}
                    y2={y}
                    stroke="currentColor"
                    strokeDasharray="3 3"
                    className="text-border"
                  />
                );
              })}

              {/* Area fill */}
              {areaPath && <path d={areaPath} fill="url(#trendAreaGradient)" />}

              {/* Line stroke */}
              {linePath && (
                <path
                  d={linePath}
                  fill="none"
                  stroke={mode === "volume" ? "var(--chart-1)" : "var(--chart-2)"}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}

              {/* Hover guide line */}
              {hoveredIdx !== null && coords[hoveredIdx] && (
                <line
                  x1={coords[hoveredIdx].x}
                  x2={coords[hoveredIdx].x}
                  y1={padTop}
                  y2={padTop + plotH}
                  stroke="currentColor"
                  strokeDasharray="3 3"
                  className="text-muted-foreground/50"
                />
              )}

              {/* Data points & X labels */}
              {coords.map((c, idx) => {
                const isHovered = hoveredIdx === idx;
                const showLabel =
                  coords.length <= 10 ||
                  idx === 0 ||
                  idx === coords.length - 1 ||
                  idx % Math.ceil(coords.length / 7) === 0;

                return (
                  <g
                    key={c.pt.dateKey}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                  >
                    <circle
                      cx={c.x}
                      cy={c.y}
                      r={isHovered ? 6 : 4}
                      fill={mode === "volume" ? "var(--chart-1)" : "var(--chart-2)"}
                      stroke="var(--card)"
                      strokeWidth="2"
                      className="transition-all duration-150"
                    />
                    <rect
                      x={c.x - 16}
                      y={padTop}
                      width={32}
                      height={plotH + 10}
                      fill="transparent"
                    />
                    {showLabel && (
                      <text
                        x={c.x}
                        y={height - 6}
                        textAnchor="middle"
                        className="fill-muted-foreground text-[11px]"
                      >
                        {c.pt.label}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

interface TextResponsesCardProps {
  title: string;
  section: string;
  tone: "positive" | "neutral" | "warning" | "danger" | "info";
  responses: Array<{
    feedback: ServiceFeedback;
    text: string;
  }>;
  onSelectRespondent?: (feedbackId: string) => void;
}

const TONE_CLASSES: Record<TextResponsesCardProps["tone"], string> = {
  positive: "border-l-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/15",
  warning: "border-l-amber-500 bg-amber-50/40 dark:bg-amber-950/15",
  danger: "border-l-rose-500 bg-rose-50/40 dark:bg-rose-950/15",
  info: "border-l-sky-500 bg-sky-50/40 dark:bg-sky-950/15",
  neutral: "border-l-zinc-400 bg-muted/35",
};

export function TextResponsesCard({
  title,
  section,
  tone,
  responses,
  onSelectRespondent,
}: TextResponsesCardProps) {
  const [query, setQuery] = useState("");
  const visible = query.trim()
    ? responses.filter(
        (r) =>
          r.text.toLowerCase().includes(query.toLowerCase()) ||
          (r.feedback.customerName || "").toLowerCase().includes(query.toLowerCase()) ||
          (r.feedback.companyName || "").toLowerCase().includes(query.toLowerCase())
      )
    : responses;

  return (
    <Card className="shadow-xs">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <Badge variant="outline" className="text-[11px] font-normal">
                {section}
              </Badge>
              <Badge variant="secondary" className="text-[11px] font-normal tabular-nums">
                {responses.length} {responses.length === 1 ? "response" : "responses"}
              </Badge>
            </div>
            <CardTitle className="text-sm sm:text-base font-semibold tracking-tight leading-snug">
              {title}
            </CardTitle>
          </div>
          {responses.length > 4 && (
            <div className="relative w-full sm:w-48 shrink-0">
              <Search className="h-3.5 w-3.5 text-muted-foreground absolute left-2.5 top-2.5" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search answers..."
                className="h-8 pl-8 text-xs"
              />
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {responses.length === 0 ? (
          <p className="text-sm text-muted-foreground italic py-3">
            No written responses provided for this question yet.
          </p>
        ) : visible.length === 0 ? (
          <p className="text-sm text-muted-foreground py-3">
            No responses match &ldquo;{query}&rdquo;.
          </p>
        ) : (
          <div className="max-h-68 overflow-y-auto space-y-2.5 pr-1">
            {visible.map(({ feedback, text }) => (
              <div
                key={feedback.id}
                className={`rounded-lg border border-l-4 p-3 text-sm transition-colors ${TONE_CLASSES[tone]}`}
              >
                <p className="whitespace-pre-wrap leading-relaxed text-foreground">{text}</p>
                <div className="flex flex-wrap items-center justify-between gap-2 mt-2 pt-2 border-t border-border/50 text-xs text-muted-foreground">
                  <span>
                    {feedback.customerName || "Anonymous"}
                    {feedback.companyName ? ` • ${feedback.companyName}` : ""} •{" "}
                    {formatShortDate(feedback.createdAt)}
                  </span>
                  {onSelectRespondent && (
                    <button
                      type="button"
                      onClick={() => onSelectRespondent(feedback.id)}
                      className="text-foreground hover:underline font-medium inline-flex items-center gap-0.5 cursor-pointer"
                    >
                      Inspect
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
