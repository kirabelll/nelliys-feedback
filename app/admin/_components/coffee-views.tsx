"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowUpRight,
  Award,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Coffee,
  MessageSquareQuote,
  Smile,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import {
  DonutPieChart,
  HorizontalBarChart,
  RatingDistributionCard,
  ResponseTimelineChart,
} from "./charts";
import { formatDateTime, formatShortDate } from "./types";
import {
  COFFEE_DISCOVERY_KEYS,
  COFFEE_EXPERIENCE_KEYS,
  COFFEE_ITEM_KEYS,
  COFFEE_PURPOSE_KEYS,
  COFFEE_QUESTION_IDS,
  COFFEE_RATING_KEYS,
  CoffeeFeedback,
  CoffeeQuestionId,
  CoffeeRatingKey,
  computeCoffeeNps,
  computeCoffeeRatingStats,
  computeCoffeeTimeline,
} from "./coffee-types";

const PALETTE = ["#d97706", "#0ea5e9", "#10b981", "#6366f1"];
const EXP_COLORS: Record<string, string> = {
  loved_it: "#10b981",
  good: "#3b82f6",
  okay: "#f59e0b",
  needs_improvement: "#ef4444",
};

interface CoffeeSummaryProps {
  feedbacks: CoffeeFeedback[];
  onInspectQuestion: (id: CoffeeQuestionId) => void;
  onSelectRespondent: (id: string) => void;
}

export function CoffeeSummaryView({
  feedbacks,
  onInspectQuestion,
  onSelectRespondent,
}: CoffeeSummaryProps) {
  const { t } = useLanguage();
  const cf = t.coffee.form;
  const ca = t.coffee.admin;

  const [donutMode, setDonutMode] = useState<"experience" | "purpose" | "discovery">(
    "experience"
  );
  const [tablePage, setTablePage] = useState(0);
  const pageSize = 6;

  const npsStats = useMemo(() => computeCoffeeNps(feedbacks), [feedbacks]);

  const ratingStats = useMemo(
    () =>
      COFFEE_RATING_KEYS.map((key) =>
        computeCoffeeRatingStats(feedbacks, key, cf.q4Aspects[key])
      ),
    [feedbacks, cf.q4Aspects]
  );

  const avgQuality5 = useMemo(() => {
    if (ratingStats.length === 0 || feedbacks.length === 0) return 0;
    return ratingStats.reduce((sum, r) => sum + r.average, 0) / ratingStats.length;
  }, [ratingStats, feedbacks.length]);

  const positivePct = useMemo(() => {
    if (feedbacks.length === 0) return 0;
    const pos = feedbacks.filter(
      (f) => f.overallExperience === "loved_it" || f.overallExperience === "good"
    ).length;
    return (pos / feedbacks.length) * 100;
  }, [feedbacks]);

  const experienceBuckets = useMemo(() => {
    const total = feedbacks.length;
    return COFFEE_EXPERIENCE_KEYS.map((key) => {
      const count = feedbacks.filter((f) => f.overallExperience === key).length;
      return {
        key,
        label: cf.q1Options[key],
        count,
        percentage: total > 0 ? (count / total) * 100 : 0,
        color: EXP_COLORS[key],
      };
    });
  }, [feedbacks, cf.q1Options]);

  const purposeBuckets = useMemo(() => {
    const total = feedbacks.length;
    return COFFEE_PURPOSE_KEYS.map((key, idx) => {
      const count = feedbacks.filter((f) => f.visitPurpose === key).length;
      return {
        key,
        label: cf.q2Options[key],
        count,
        percentage: total > 0 ? (count / total) * 100 : 0,
        color: PALETTE[idx % PALETTE.length],
      };
    }).sort((a, b) => b.count - a.count);
  }, [feedbacks, cf.q2Options]);

  const discoveryBuckets = useMemo(() => {
    const total = feedbacks.length;
    return COFFEE_DISCOVERY_KEYS.map((key, idx) => {
      const count = feedbacks.filter((f) => f.discoverySource === key).length;
      return {
        key,
        label: cf.q6Options[key],
        count,
        percentage: total > 0 ? (count / total) * 100 : 0,
        color: PALETTE[idx % PALETTE.length],
      };
    }).sort((a, b) => b.count - a.count);
  }, [feedbacks, cf.q6Options]);

  const orderedItemsBuckets = useMemo(() => {
    const total = feedbacks.length;
    return COFFEE_ITEM_KEYS.map((key, idx) => {
      const count = feedbacks.filter((f) => (f.orderedItems || []).includes(key)).length;
      return {
        key,
        label: cf.q3Options[key],
        count,
        percentage: total > 0 ? (count / total) * 100 : 0,
        color: PALETTE[idx % PALETTE.length],
      };
    }).sort((a, b) => b.count - a.count);
  }, [feedbacks, cf.q3Options]);

  const rankedQuality = useMemo(() => {
    return [...ratingStats]
      .sort((a, b) => b.average - a.average)
      .map((r) => ({
        key: r.key,
        label: r.label,
        count: r.count,
        percentage: (r.average / 5) * 100,
        valueText: `${r.average.toFixed(2)} / 5.0 • ${r.topTwoShare.toFixed(0)}% ${t.admin.summary.positiveBadge}`,
        color:
          r.average >= 4.2
            ? "#10b981"
            : r.average >= 3.5
              ? "#d97706"
              : "#ef4444",
      }));
  }, [ratingStats, t.admin.summary.positiveBadge]);

  const timelinePoints = useMemo(() => computeCoffeeTimeline(feedbacks), [feedbacks]);

  const improvements = useMemo(
    () =>
      feedbacks
        .map((fb) => ({ fb, text: (fb.improvementSuggestion || "").trim() }))
        .filter((x) => x.text.length > 0),
    [feedbacks]
  );

  const totalTablePages = Math.max(1, Math.ceil(feedbacks.length / pageSize));
  const safeTablePage = Math.min(tablePage, totalTablePages - 1);
  const pagedResponses = feedbacks.slice(
    safeTablePage * pageSize,
    safeTablePage * pageSize + pageSize
  );

  if (feedbacks.length === 0) {
    return (
      <Card className="shadow-xs">
        <CardContent className="py-12 text-center text-muted-foreground">
          {t.admin.summary.noFilterMatch}
        </CardContent>
      </Card>
    );
  }

  const maxNpsCount = Math.max(...npsStats.counts.map((c) => c.count), 1);

  return (
    <div className="space-y-6">
      {/* Row 1: NPS Spotlight + 4 KPI Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Card className="lg:col-span-4 shadow-xs flex flex-col justify-between bg-gradient-to-br from-card via-card to-amber-50/40 dark:to-amber-950/20">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between gap-2">
              <Badge variant="secondary" className="font-medium">
                {ca.dembelBranch}
              </Badge>
              <Award className="h-5 w-5 text-amber-600" />
            </div>
            <CardTitle className="text-lg font-semibold tracking-tight mt-2">
              {ca.npsScore}
            </CardTitle>
            <CardDescription className="text-xs">
              {feedbacks.length}{" "}
              {feedbacks.length === 1
                ? t.admin.responseSingular
                : t.admin.responsePlural}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-baseline gap-2.5">
              <span className="text-4xl font-bold tracking-tight tabular-nums">
                {npsStats.nps >= 0 ? `+${npsStats.nps}` : npsStats.nps}
              </span>
              <span className="text-xs text-muted-foreground">(-100 to +100)</span>
            </div>
            <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-muted">
              <div
                className="bg-emerald-500 h-full"
                style={{ width: `${npsStats.promoterPct}%` }}
                title={ca.promoters}
              />
              <div
                className="bg-amber-400 h-full"
                style={{ width: `${npsStats.passivePct}%` }}
                title={ca.passives}
              />
              <div
                className="bg-rose-500 h-full"
                style={{ width: `${npsStats.detractorPct}%` }}
                title={ca.detractors}
              />
            </div>
            <div className="grid grid-cols-3 gap-1 text-[11px] text-muted-foreground">
              <span>
                <strong className="text-emerald-600">{npsStats.promoters}</strong>{" "}
                {ca.promoters}
              </span>
              <span className="text-center">
                <strong className="text-amber-600">{npsStats.passives}</strong>{" "}
                {ca.passives}
              </span>
              <span className="text-right">
                <strong className="text-rose-600">{npsStats.detractors}</strong>{" "}
                {ca.detractors}
              </span>
            </div>
            <Button
              size="sm"
              className="w-full justify-between"
              onClick={() => onInspectQuestion("npsScore")}
            >
              {t.admin.summary.inspectQuestionCta}
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>

        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card className="shadow-xs justify-between">
            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {t.admin.summary.totalResponses}
              </CardTitle>
              <div className="h-8 w-8 rounded-lg border bg-muted/50 flex items-center justify-center">
                <Users className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold tracking-tight tabular-nums">
                {feedbacks.length}
              </div>
              <p className="text-xs text-muted-foreground mt-1.5">
                {ca.dembelBranch}
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-xs justify-between">
            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {ca.avgQuality5}
              </CardTitle>
              <div className="h-8 w-8 rounded-lg border bg-muted/50 flex items-center justify-center">
                <Star className="h-4 w-4 text-amber-500 fill-amber-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold tracking-tight tabular-nums">
                  {avgQuality5.toFixed(2)}
                </span>
                <span className="text-xs text-muted-foreground">/ 5.0</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1.5 truncate">
                {rankedQuality[0] ? `${t.admin.summary.topArea}: ${rankedQuality[0].label}` : ""}
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-xs justify-between">
            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {ca.positiveExperience}
              </CardTitle>
              <div className="h-8 w-8 rounded-lg border bg-muted/50 flex items-center justify-center">
                <Smile className="h-4 w-4 text-emerald-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold tracking-tight tabular-nums">
                {positivePct.toFixed(1)}%
              </div>
              <p className="text-xs text-muted-foreground mt-1.5">{ca.lovedAndGood}</p>
            </CardContent>
          </Card>

          <Card className="shadow-xs justify-between">
            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {ca.avgNps}
              </CardTitle>
              <div className="h-8 w-8 rounded-lg border bg-muted/50 flex items-center justify-center">
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold tracking-tight tabular-nums">
                  {npsStats.avgScore.toFixed(1)}
                </span>
                <span className="text-xs text-muted-foreground">/ 10</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1.5 truncate">
                {purposeBuckets[0] ? `${ca.topVisitPurpose}: ${purposeBuckets[0].label}` : ""}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Row 2: Trend + Multi-mode Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8">
          <ResponseTimelineChart points={timelinePoints} />
        </div>
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between px-1 gap-2">
            <span className="text-xs font-medium text-muted-foreground truncate">
              {t.admin.summary.distributionView}
            </span>
            <div className="inline-flex rounded-lg border bg-muted/50 p-0.5 shrink-0">
              <button
                type="button"
                onClick={() => setDonutMode("experience")}
                className={`px-2 py-0.5 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                  donutMode === "experience"
                    ? "bg-background text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Q1
              </button>
              <button
                type="button"
                onClick={() => setDonutMode("purpose")}
                className={`px-2 py-0.5 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                  donutMode === "purpose"
                    ? "bg-background text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Q2
              </button>
              <button
                type="button"
                onClick={() => setDonutMode("discovery")}
                className={`px-2 py-0.5 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                  donutMode === "discovery"
                    ? "bg-background text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Q6
              </button>
            </div>
          </div>

          {donutMode === "experience" && (
            <DonutPieChart
              title={ca.experienceBreakdown}
              data={experienceBuckets}
            />
          )}
          {donutMode === "purpose" && (
            <DonutPieChart
              title={ca.visitPurposeBreakdown}
              data={purposeBuckets}
            />
          )}
          {donutMode === "discovery" && (
            <DonutPieChart
              title={ca.discoveryBreakdown}
              data={discoveryBuckets}
            />
          )}
        </div>
      </div>

      {/* Row 3: Ordered Items + Quality Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5">
          <HorizontalBarChart
            title={ca.orderedItemsTitle}
            subtitle={ca.orderedItemsSubtitle}
            responseCount={feedbacks.length}
            items={orderedItemsBuckets}
            action={
              <Button
                variant="ghost"
                size="xs"
                onClick={() => onInspectQuestion("orderedItems")}
              >
                {t.admin.summary.inspect}
                <ArrowUpRight className="h-3 w-3" />
              </Button>
            }
          />
        </div>
        <div className="lg:col-span-7">
          <HorizontalBarChart
            title={ca.qualityRatingsTitle}
            subtitle={ca.qualityRatingsSubtitle}
            responseCount={feedbacks.length}
            items={rankedQuality}
          />
        </div>
      </div>

      {/* Row 4: NPS 0-10 Distribution */}
      <Card className="shadow-xs">
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between gap-2">
            <div>
              <CardTitle className="text-base font-semibold tracking-tight">
                {ca.npsDistributionTitle}
              </CardTitle>
              <CardDescription className="text-xs mt-1">
                {ca.npsDistributionSubtitle}
              </CardDescription>
            </div>
            <Badge variant="outline" className="text-xs tabular-nums">
              {npsStats.avgScore.toFixed(2)} / 10
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-11 gap-1.5 sm:gap-2 items-end h-36 pt-6 border-b px-1">
            {npsStats.counts.map((item) => {
              const hPct = (item.count / maxNpsCount) * 100;
              const barColor =
                item.score >= 9
                  ? "#10b981"
                  : item.score >= 7
                    ? "#f59e0b"
                    : "#ef4444";
              return (
                <div
                  key={item.score}
                  className="flex flex-col items-center justify-end h-full"
                >
                  <span className="text-[11px] tabular-nums text-muted-foreground mb-1">
                    {item.count}
                  </span>
                  <div
                    className="w-full max-w-10 rounded-t-md transition-all duration-300"
                    style={{
                      height: `${item.count > 0 ? Math.max(hPct, 8) : 3}%`,
                      backgroundColor:
                        item.count > 0 ? barColor : "rgba(148,163,184,0.25)",
                    }}
                  />
                </div>
              );
            })}
          </div>
          <div className="grid grid-cols-11 gap-1.5 sm:gap-2 text-center text-xs font-medium text-muted-foreground pt-2 px-1">
            {npsStats.counts.map((item) => (
              <span key={item.score}>{item.score}</span>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Row 5: Recent Café Table + Q7 Improvements Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Card className="lg:col-span-7 shadow-xs">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <CardTitle className="text-base font-semibold tracking-tight">
                  {ca.recentTitle}
                </CardTitle>
                <CardDescription className="text-xs mt-1">
                  {ca.recentSubtitle}
                </CardDescription>
              </div>
              <Badge variant="outline" className="text-xs tabular-nums">
                {feedbacks.length} {t.admin.totalWord}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto rounded-lg border">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 border-b text-xs text-muted-foreground">
                  <tr>
                    <th className="text-left font-medium py-2.5 px-3">
                      {t.admin.summary.table.customer}
                    </th>
                    <th className="text-left font-medium py-2.5 px-3">
                      {ca.experienceColumn}
                    </th>
                    <th className="text-left font-medium py-2.5 px-3">
                      {ca.purposeColumn}
                    </th>
                    <th className="text-left font-medium py-2.5 px-3">
                      {ca.npsColumn}
                    </th>
                    <th className="text-right font-medium py-2.5 px-3">
                      {t.admin.summary.table.date}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {pagedResponses.map((fb) => (
                    <tr
                      key={fb.id}
                      onClick={() => onSelectRespondent(fb.id)}
                      className="hover:bg-muted/40 transition-colors cursor-pointer"
                    >
                      <td className="py-2.5 px-3 font-medium truncate max-w-32">
                        {fb.customerName || ca.guestFallback}
                      </td>
                      <td className="py-2.5 px-3">
                        <Badge variant="secondary" className="text-[11px] font-normal">
                          {cf.q1Options[fb.overallExperience]}
                        </Badge>
                      </td>
                      <td className="py-2.5 px-3 text-xs text-muted-foreground truncate max-w-40">
                        {cf.q2Options[fb.visitPurpose]}
                      </td>
                      <td className="py-2.5 px-3">
                        <Badge
                          variant="outline"
                          className={`text-[11px] tabular-nums ${
                            fb.npsScore >= 9
                              ? "border-emerald-500/50 text-emerald-600"
                              : fb.npsScore >= 7
                                ? "border-amber-500/50 text-amber-600"
                                : "border-rose-500/50 text-rose-600"
                          }`}
                        >
                          {fb.npsScore}/10
                        </Badge>
                      </td>
                      <td className="py-2.5 px-3 text-right text-xs text-muted-foreground whitespace-nowrap">
                        {formatShortDate(fb.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {totalTablePages > 1 && (
              <div className="flex items-center justify-between pt-3 text-xs text-muted-foreground">
                <span>
                  {t.admin.summary.table.page} {safeTablePage + 1}{" "}
                  {t.admin.summary.table.of} {totalTablePages}
                </span>
                <div className="flex items-center gap-1.5">
                  <Button
                    variant="outline"
                    size="icon-xs"
                    onClick={() => setTablePage((p) => Math.max(0, p - 1))}
                    disabled={safeTablePage === 0}
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon-xs"
                    onClick={() =>
                      setTablePage((p) => Math.min(totalTablePages - 1, p + 1))
                    }
                    disabled={safeTablePage >= totalTablePages - 1}
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-5 shadow-xs flex flex-col">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <CardTitle className="text-base font-semibold tracking-tight">
                  {ca.improvementsTitle}
                </CardTitle>
                <CardDescription className="text-xs mt-1">
                  {ca.improvementsSubtitle}
                </CardDescription>
              </div>
              <MessageSquareQuote className="h-4 w-4 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent className="flex-1">
            {improvements.length === 0 ? (
              <div className="h-44 flex items-center justify-center text-sm text-muted-foreground text-center">
                {ca.noImprovements}
              </div>
            ) : (
              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                {improvements.map(({ fb, text }) => (
                  <div
                    key={fb.id}
                    onClick={() => onSelectRespondent(fb.id)}
                    className="rounded-lg border border-l-4 border-l-amber-500 p-3 text-sm hover:bg-muted/40 transition-colors cursor-pointer"
                  >
                    <p className="whitespace-pre-wrap leading-relaxed">{text}</p>
                    <div className="flex items-center justify-between mt-2 pt-2 border-t text-xs text-muted-foreground">
                      <span>
                        {fb.customerName || ca.guestFallback} •{" "}
                        {formatShortDate(fb.createdAt)}
                      </span>
                      <span className="font-medium text-foreground">
                        {cf.q1Options[fb.overallExperience]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Row 6: All 5 Q4 Rating Histograms */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-muted-foreground" />
          <div>
            <h2 className="text-lg font-semibold tracking-tight">
              {t.admin.summary.perQuestionTitle}
            </h2>
            <p className="text-xs text-muted-foreground">{cf.q4Title}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {ratingStats.map((stats) => (
            <RatingDistributionCard
              key={stats.key}
              stats={stats}
              onInspectQuestion={(id) => onInspectQuestion(id as CoffeeQuestionId)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

interface CoffeeQuestionViewProps {
  feedbacks: CoffeeFeedback[];
  selectedQuestionId: CoffeeQuestionId;
  onSelectQuestionId: (id: CoffeeQuestionId) => void;
  onSelectRespondent: (id: string) => void;
}

export function CoffeeQuestionView({
  feedbacks,
  selectedQuestionId,
  onSelectQuestionId,
  onSelectRespondent,
}: CoffeeQuestionViewProps) {
  const { t } = useLanguage();
  const cf = t.coffee.form;
  const ca = t.coffee.admin;

  const getQuestionTitle = (id: CoffeeQuestionId) => {
    switch (id) {
      case "overallExperience":
        return cf.q1Title;
      case "visitPurpose":
        return cf.q2Title;
      case "orderedItems":
        return cf.q3Title;
      case "npsScore":
        return cf.q5Title;
      case "discoverySource":
        return cf.q6Title;
      case "improvementSuggestion":
        return cf.q7Title;
      default:
        return cf.q4Aspects[id];
    }
  };

  const currentIndex = Math.max(
    0,
    COFFEE_QUESTION_IDS.indexOf(selectedQuestionId)
  );
  const activeId = COFFEE_QUESTION_IDS[currentIndex] || COFFEE_QUESTION_IDS[0];
  const isRating = (COFFEE_RATING_KEYS as readonly string[]).includes(activeId);

  const ratingStats = useMemo(() => {
    if (!isRating) return null;
    const key = activeId as CoffeeRatingKey;
    return computeCoffeeRatingStats(feedbacks, key, cf.q4Aspects[key]);
  }, [feedbacks, isRating, activeId, cf.q4Aspects]);

  const groups = useMemo(() => {
    if (activeId === "overallExperience") {
      return COFFEE_EXPERIENCE_KEYS.map((k) => ({
        key: k,
        title: cf.q1Options[k],
        items: feedbacks.filter((f) => f.overallExperience === k),
      }));
    }
    if (activeId === "visitPurpose") {
      return COFFEE_PURPOSE_KEYS.map((k) => ({
        key: k,
        title: cf.q2Options[k],
        items: feedbacks.filter((f) => f.visitPurpose === k),
      }));
    }
    if (activeId === "orderedItems") {
      return COFFEE_ITEM_KEYS.map((k) => ({
        key: k,
        title: cf.q3Options[k],
        items: feedbacks.filter((f) => (f.orderedItems || []).includes(k)),
      }));
    }
    if (activeId === "discoverySource") {
      return COFFEE_DISCOVERY_KEYS.map((k) => ({
        key: k,
        title: cf.q6Options[k],
        items: feedbacks.filter((f) => f.discoverySource === k),
      }));
    }
    if (activeId === "npsScore") {
      return Array.from({ length: 11 }, (_, idx) => 10 - idx).map((score) => ({
        key: String(score),
        title: `${score} / 10`,
        items: feedbacks.filter((f) => f.npsScore === score),
      }));
    }
    if (isRating) {
      const key = activeId as CoffeeRatingKey;
      return ([5, 4, 3, 2, 1] as const).map((score) => ({
        key: String(score),
        title: `${score} ${
          score === 1
            ? t.admin.questionView.starSingular
            : t.admin.questionView.starPlural
        }`,
        items: feedbacks.filter((f) => f[key] === score),
      }));
    }
    return [];
  }, [activeId, feedbacks, isRating, cf, t.admin.questionView]);

  const textItems = useMemo(() => {
    if (activeId !== "improvementSuggestion") return [];
    return feedbacks
      .map((fb) => ({ fb, text: (fb.improvementSuggestion || "").trim() }))
      .filter((x) => x.text.length > 0);
  }, [activeId, feedbacks]);

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1 min-w-0">
              <Select
                value={activeId}
                onValueChange={(val) => onSelectQuestionId(val as CoffeeQuestionId)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder={t.admin.questionView.chooseQuestion} />
                </SelectTrigger>
                <SelectContent>
                  {COFFEE_QUESTION_IDS.map((qid) => (
                    <SelectItem key={qid} value={qid}>
                      {getQuestionTitle(qid)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between md:justify-end gap-2 shrink-0">
              <Button
                variant="outline"
                size="icon-sm"
                onClick={() =>
                  onSelectQuestionId(
                    COFFEE_QUESTION_IDS[
                      (currentIndex - 1 + COFFEE_QUESTION_IDS.length) %
                        COFFEE_QUESTION_IDS.length
                    ]
                  )
                }
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-sm font-medium tabular-nums px-2">
                {currentIndex + 1} {t.admin.summary.table.of} {COFFEE_QUESTION_IDS.length}
              </span>
              <Button
                variant="outline"
                size="icon-sm"
                onClick={() =>
                  onSelectQuestionId(
                    COFFEE_QUESTION_IDS[(currentIndex + 1) % COFFEE_QUESTION_IDS.length]
                  )
                }
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {isRating && ratingStats ? (
        <RatingDistributionCard stats={ratingStats} />
      ) : (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">{getQuestionTitle(activeId)}</CardTitle>
          </CardHeader>
        </Card>
      )}

      {activeId === "improvementSuggestion" ? (
        <div className="space-y-3">
          {textItems.length === 0 ? (
            <Card>
              <CardContent className="py-10 text-center text-muted-foreground">
                {ca.noImprovements}
              </CardContent>
            </Card>
          ) : (
            textItems.map(({ fb, text }) => (
              <Card key={fb.id}>
                <CardContent className="pt-5">
                  <p className="text-sm whitespace-pre-wrap">{text}</p>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t text-xs text-muted-foreground">
                    <span>
                      {fb.customerName || ca.guestFallback} •{" "}
                      {formatDateTime(fb.createdAt)}
                    </span>
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => onSelectRespondent(fb.id)}
                    >
                      {t.admin.questionView.openIndividual}
                      <ArrowUpRight className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {groups.map((g) => (
            <Card key={g.key}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-base">{g.title}</CardTitle>
                  <Badge variant="secondary">
                    {g.items.length}{" "}
                    {g.items.length === 1
                      ? t.admin.responseSingular
                      : t.admin.responsePlural}{" "}
                    (
                    {feedbacks.length > 0
                      ? ((g.items.length / feedbacks.length) * 100).toFixed(1)
                      : 0}
                    %)
                  </Badge>
                </div>
              </CardHeader>
              {g.items.length > 0 && (
                <CardContent>
                  <div className="divide-y rounded-md border">
                    {g.items.map((fb) => (
                      <div
                        key={fb.id}
                        className="flex items-center justify-between gap-2 px-3 py-2 text-sm hover:bg-muted/40"
                      >
                        <span className="font-medium">
                          {fb.customerName || ca.guestFallback}
                        </span>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span>{formatDateTime(fb.createdAt)}</span>
                          <Button
                            variant="ghost"
                            size="xs"
                            onClick={() => onSelectRespondent(fb.id)}
                          >
                            {t.admin.questionView.view}
                            <ArrowUpRight className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

interface CoffeeIndividualViewProps {
  feedbacks: CoffeeFeedback[];
  selectedId: string | null;
  onSelectId: (id: string) => void;
}

export function CoffeeIndividualView({
  feedbacks,
  selectedId,
  onSelectId,
}: CoffeeIndividualViewProps) {
  const { t } = useLanguage();
  const cf = t.coffee.form;
  const ca = t.coffee.admin;

  const currentIndex = useMemo(() => {
    if (feedbacks.length === 0) return 0;
    const idx = feedbacks.findIndex((f) => f.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [feedbacks, selectedId]);

  const current = feedbacks[currentIndex];

  if (feedbacks.length === 0 || !current) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-muted-foreground">
          {t.admin.summary.noFilterMatch}
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex-1 min-w-0">
              <Select value={current.id} onValueChange={onSelectId}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder={t.admin.individualView.selectRespondent} />
                </SelectTrigger>
                <SelectContent>
                  {feedbacks.map((fb, idx) => (
                    <SelectItem key={fb.id} value={fb.id}>
                      #{idx + 1} — {fb.customerName || ca.guestFallback} •{" "}
                      {cf.q1Options[fb.overallExperience]} • NPS {fb.npsScore}/10
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
              <Button
                variant="outline"
                size="icon-sm"
                disabled={feedbacks.length <= 1}
                onClick={() =>
                  onSelectId(
                    feedbacks[(currentIndex - 1 + feedbacks.length) % feedbacks.length].id
                  )
                }
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-sm font-medium tabular-nums px-2">
                {currentIndex + 1} {t.admin.summary.table.of} {feedbacks.length}
              </span>
              <Button
                variant="outline"
                size="icon-sm"
                disabled={feedbacks.length <= 1}
                onClick={() =>
                  onSelectId(feedbacks[(currentIndex + 1) % feedbacks.length].id)
                }
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <Badge variant="outline" className="mb-2 gap-1">
                <Coffee className="h-3 w-3" />
                {ca.dembelBranch}
              </Badge>
              <CardTitle className="text-2xl">
                {current.customerName || ca.guestFallback}
              </CardTitle>
              <CardDescription className="mt-1">
                {t.admin.individualView.submitted} {formatDateTime(current.createdAt)}
              </CardDescription>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">{cf.q1Options[current.overallExperience]}</Badge>
              <Badge variant="outline">NPS: {current.npsScore}/10</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="rounded-lg border p-3">
            <div className="text-xs text-muted-foreground">{ca.purposeColumn}</div>
            <div className="font-medium mt-0.5">
              {cf.q2Options[current.visitPurpose]}
            </div>
          </div>
          <div className="rounded-lg border p-3">
            <div className="text-xs text-muted-foreground">{ca.discoveryColumn}</div>
            <div className="font-medium mt-0.5">
              {cf.q6Options[current.discoverySource]}
            </div>
          </div>
          <div className="rounded-lg border p-3 sm:col-span-2">
            <div className="text-xs text-muted-foreground mb-1.5">{ca.itemsColumn}</div>
            <div className="flex flex-wrap gap-1.5">
              {(current.orderedItems || []).map((item) => (
                <Badge key={item} variant="secondary" className="text-xs">
                  {cf.q3Options[item as keyof typeof cf.q3Options] || item}
                </Badge>
              ))}
            </div>
          </div>
          {current.contactInfo && (
            <div className="rounded-lg border p-3 sm:col-span-2">
              <div className="text-xs text-muted-foreground">
                {t.admin.individualView.contactInfo}
              </div>
              <div className="font-medium mt-0.5">{current.contactInfo}</div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">{cf.q4Title}</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {COFFEE_RATING_KEYS.map((key) => {
            const val = current[key];
            return (
              <div
                key={key}
                className="flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-sm"
              >
                <span className="font-medium">{cf.q4Aspects[key]}</span>
                <div className="flex items-center gap-1 shrink-0">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`h-4 w-4 ${
                        s <= val
                          ? "fill-amber-400 text-amber-400"
                          : "text-muted-foreground/30"
                      }`}
                    />
                  ))}
                  <span className="text-xs text-muted-foreground tabular-nums ml-1">
                    {val}/5
                  </span>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">{ca.improvementColumn}</CardTitle>
        </CardHeader>
        <CardContent>
          {current.improvementSuggestion?.trim() ? (
            <p className="text-sm whitespace-pre-wrap leading-relaxed">
              {current.improvementSuggestion}
            </p>
          ) : (
            <p className="text-sm italic text-muted-foreground">
              {t.admin.individualView.noResponse}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

interface CoffeeResponsesListProps {
  feedbacks: CoffeeFeedback[];
  hasActiveFilters: boolean;
  onClearFilters: () => void;
  onSelectRespondent: (id: string) => void;
}

export function CoffeeResponsesListView({
  feedbacks,
  hasActiveFilters,
  onClearFilters,
  onSelectRespondent,
}: CoffeeResponsesListProps) {
  const { t } = useLanguage();
  const cf = t.coffee.form;
  const ca = t.coffee.admin;

  if (feedbacks.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <p className="text-muted-foreground">
            {hasActiveFilters
              ? t.admin.responsesList.noMatches
              : t.admin.responsesList.noFeedback}
          </p>
          {hasActiveFilters && (
            <Button onClick={onClearFilters} variant="outline" className="mt-3">
              {t.admin.responsesList.clearFilters}
            </Button>
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4">
      {feedbacks.map((fb) => (
        <Card key={fb.id}>
          <CardHeader>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <CardTitle className="text-xl">
                  {fb.customerName || ca.guestFallback}
                </CardTitle>
                <CardDescription>
                  {ca.dembelBranch} • {cf.q2Options[fb.visitPurpose]}
                </CardDescription>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{cf.q1Options[fb.overallExperience]}</Badge>
                <Badge variant="outline">NPS {fb.npsScore}/10</Badge>
                <Badge variant="outline">{formatDateTime(fb.createdAt)}</Badge>
                <Button
                  variant="outline"
                  size="xs"
                  onClick={() => onSelectRespondent(fb.id)}
                >
                  {t.admin.responsesList.individualView}
                  <ArrowUpRight className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {(fb.orderedItems || []).map((item) => (
                <Badge key={item} variant="outline">
                  {cf.q3Options[item as keyof typeof cf.q3Options] || item}
                </Badge>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5 text-sm">
              {COFFEE_RATING_KEYS.map((key) => (
                <div
                  key={key}
                  className="flex items-center justify-between gap-2 rounded-md border px-2.5 py-1.5"
                >
                  <span className="truncate">{cf.q4Aspects[key]}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium shrink-0">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {fb[key]}/5
                  </span>
                </div>
              ))}
            </div>

            {fb.improvementSuggestion?.trim() && (
              <div className="rounded-md bg-muted/40 border p-3">
                <div className="text-xs font-medium text-muted-foreground mb-1">
                  {ca.improvementColumn}
                </div>
                <p className="text-sm whitespace-pre-wrap">{fb.improvementSuggestion}</p>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
