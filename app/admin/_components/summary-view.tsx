"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowUpRight,
  Award,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  MessageSquareQuote,
  MessageSquareText,
  PhoneCall,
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
  TextResponsesCard,
} from "./charts";
import {
  RATING_QUESTIONS,
  ServiceFeedback,
  TEXT_QUESTIONS,
  TextFieldKey,
  computeContactMethodStats,
  computeFollowUpStats,
  computeRatingStats,
  computeServiceTypeStats,
  computeTimelineStats,
  formatShortDate,
} from "./types";

interface SummaryViewProps {
  feedbacks: ServiceFeedback[];
  onInspectQuestion: (questionId: string) => void;
  onSelectRespondent: (feedbackId: string) => void;
}

const FEED_TABS: TextFieldKey[] = [
  "mostLiked",
  "improvementAreas",
  "issuesExperienced",
  "serviceQualityRecommendations",
];

export function SummaryView({
  feedbacks,
  onInspectQuestion,
  onSelectRespondent,
}: SummaryViewProps) {
  const { t } = useLanguage();
  const [donutMode, setDonutMode] = useState<"followup" | "contact">("followup");
  const [feedKey, setFeedKey] = useState<TextFieldKey>("mostLiked");
  const [tablePage, setTablePage] = useState(0);
  const pageSize = 6;

  const ratingStats = useMemo(
    () =>
      RATING_QUESTIONS.map((q) =>
        computeRatingStats(
          feedbacks,
          q.key,
          t.ratings[q.key].label,
          t.ratings[q.key].short
        )
      ),
    [feedbacks, t.ratings]
  );

  const overallStats = useMemo(() => {
    const total = feedbacks.length;
    if (total === 0) {
      return {
        avgOverallSatisfaction: 0,
        avgAllDimensions: 0,
        followUpCount: 0,
        followUpRate: 0,
        positiveSatisfactionRate: 0,
        uniqueCompanies: 0,
        textCommentCount: 0,
      };
    }

    const overallSat =
      feedbacks.reduce((sum, f) => sum + (f.overallSatisfaction || 0), 0) / total;

    const allDimensionAvg =
      ratingStats.reduce((sum, r) => sum + r.average, 0) / ratingStats.length;

    const followUpCount = feedbacks.filter((f) => f.followUpRequested).length;
    const positiveCount = feedbacks.filter((f) => f.overallSatisfaction >= 4).length;

    const companies = new Set(
      feedbacks
        .map((f) => f.companyName?.trim().toLowerCase())
        .filter((v): v is string => Boolean(v))
    );

    const textCommentCount = feedbacks.filter((f) =>
      TEXT_QUESTIONS.some((q) => Boolean(f[q.key]?.trim()))
    ).length;

    return {
      avgOverallSatisfaction: overallSat,
      avgAllDimensions: allDimensionAvg,
      followUpCount,
      followUpRate: (followUpCount / total) * 100,
      positiveSatisfactionRate: (positiveCount / total) * 100,
      uniqueCompanies: companies.size,
      textCommentCount,
    };
  }, [feedbacks, ratingStats]);

  const serviceTypeStats = useMemo(() => {
    return computeServiceTypeStats(feedbacks).map((item) => ({
      ...item,
      label:
        t.wizard.step1.serviceTypes[
          item.key as keyof typeof t.wizard.step1.serviceTypes
        ] || item.label,
    }));
  }, [feedbacks, t]);

  const followUpStats = useMemo(() => {
    return computeFollowUpStats(feedbacks).map((item) => ({
      ...item,
      label:
        item.key === "yes"
          ? t.admin.questionView.followUpYes
          : t.admin.questionView.followUpNo,
    }));
  }, [feedbacks, t]);

  const contactMethodStats = useMemo(() => {
    return computeContactMethodStats(feedbacks).map((item) => ({
      ...item,
      label:
        item.key === "unspecified"
          ? t.admin.questionView.notSpecified
          : t.wizard.step4.contactMethods[
              item.key as keyof typeof t.wizard.step4.contactMethods
            ] || item.label,
    }));
  }, [feedbacks, t]);

  const timelinePoints = useMemo(() => computeTimelineStats(feedbacks), [feedbacks]);

  const rankedDimensions = useMemo(() => {
    return [...ratingStats]
      .sort((a, b) => b.average - a.average)
      .map((r) => ({
        key: r.key,
        label: r.shortLabel,
        count: r.count,
        percentage: (r.average / 5) * 100,
        valueText: `${r.average.toFixed(2)} / 5.0 • ${r.topTwoShare.toFixed(0)}% ${t.admin.summary.positiveBadge}`,
        color:
          r.average >= 4.2
            ? "#10b981"
            : r.average >= 3.5
              ? "var(--chart-1)"
              : r.average >= 2.5
                ? "#f59e0b"
                : "#ef4444",
      }));
  }, [ratingStats, t.admin.summary.positiveBadge]);

  const topDimension = rankedDimensions[0];
  const lowestDimension = rankedDimensions[rankedDimensions.length - 1];

  const feedItems = useMemo(() => {
    return feedbacks
      .map((fb) => ({ fb, text: (fb[feedKey] || "").trim() }))
      .filter((item) => item.text.length > 0)
      .slice(0, 5);
  }, [feedbacks, feedKey]);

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

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Card className="lg:col-span-4 shadow-xs flex flex-col justify-between bg-gradient-to-br from-card via-card to-muted/40">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between gap-2">
              <Badge variant="secondary" className="font-medium">
                {t.admin.summary.qualityIndex}
              </Badge>
              <Award className="h-5 w-5 text-amber-500" />
            </div>
            <CardTitle className="text-lg font-semibold tracking-tight mt-2">
              {t.admin.summary.spotlightTitle}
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
                {overallStats.avgOverallSatisfaction.toFixed(2)}
              </span>
              <span className="text-sm text-muted-foreground">/ 5.0</span>
              <Badge
                variant="outline"
                className="ml-auto text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/40"
              >
                {overallStats.positiveSatisfactionRate.toFixed(0)}%{" "}
                {t.admin.summary.positiveBadge}
              </Badge>
            </div>
            <div className="text-xs text-muted-foreground space-y-1">
              {topDimension && (
                <p className="truncate">
                  {t.admin.summary.topArea}:{" "}
                  <span className="font-medium text-foreground">{topDimension.label}</span>
                </p>
              )}
              {lowestDimension && (
                <p className="truncate">
                  {t.admin.summary.focusArea}:{" "}
                  <span className="font-medium text-foreground">
                    {lowestDimension.label}
                  </span>
                </p>
              )}
            </div>
            <Button
              size="sm"
              className="w-full justify-between"
              onClick={() => onInspectQuestion("overallSatisfaction")}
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
                {overallStats.uniqueCompanies > 0
                  ? `${overallStats.uniqueCompanies} ${t.admin.summary.uniqueCompanies}`
                  : t.admin.summary.submittedRecords}
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-xs justify-between">
            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {t.admin.summary.meanScore13}
              </CardTitle>
              <div className="h-8 w-8 rounded-lg border bg-muted/50 flex items-center justify-center">
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold tracking-tight tabular-nums">
                  {overallStats.avgAllDimensions.toFixed(2)}
                </span>
                <span className="text-xs text-muted-foreground">/ 5.0</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1.5">
                {t.admin.summary.meanScoreDesc}
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-xs justify-between">
            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {t.admin.summary.positiveExp}
              </CardTitle>
              <div className="h-8 w-8 rounded-lg border bg-muted/50 flex items-center justify-center">
                <Star className="h-4 w-4 text-amber-500 fill-amber-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold tracking-tight tabular-nums">
                {overallStats.positiveSatisfactionRate.toFixed(1)}%
              </div>
              <p className="text-xs text-muted-foreground mt-1.5">
                {feedbacks.filter((f) => f.overallSatisfaction >= 4).length} /{" "}
                {feedbacks.length} {t.admin.summary.respondentsSatisfied}
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-xs justify-between">
            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {t.admin.summary.followUpQueue}
              </CardTitle>
              <div className="h-8 w-8 rounded-lg border bg-muted/50 flex items-center justify-center">
                <PhoneCall className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold tracking-tight tabular-nums">
                  {overallStats.followUpCount}
                </span>
                <Badge variant="secondary" className="text-xs tabular-nums">
                  {overallStats.followUpRate.toFixed(0)}%
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-1.5">
                {overallStats.textCommentCount} {t.admin.summary.writtenNotesCount}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8">
          <ResponseTimelineChart points={timelinePoints} />
        </div>
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-medium text-muted-foreground">
              {t.admin.summary.distributionView}
            </span>
            <div className="inline-flex rounded-lg border bg-muted/50 p-0.5">
              <button
                type="button"
                onClick={() => setDonutMode("followup")}
                className={`px-2 py-0.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  donutMode === "followup"
                    ? "bg-background text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t.admin.summary.followUpTab}
              </button>
              <button
                type="button"
                onClick={() => setDonutMode("contact")}
                className={`px-2 py-0.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  donutMode === "contact"
                    ? "bg-background text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t.admin.summary.contactTab}
              </button>
            </div>
          </div>

          {donutMode === "followup" ? (
            <DonutPieChart
              title={t.admin.summary.followUpCardTitle}
              subtitle={t.admin.summary.followUpCardSubtitle}
              data={followUpStats}
            />
          ) : (
            <DonutPieChart
              title={t.admin.summary.contactCardTitle}
              subtitle={t.admin.summary.contactCardSubtitle}
              data={contactMethodStats}
              emptyText={t.admin.questionView.notSpecified}
            />
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5">
          <HorizontalBarChart
            title={t.admin.summary.serviceTypeTitle}
            subtitle={t.admin.summary.serviceTypeSubtitle}
            responseCount={feedbacks.length}
            items={serviceTypeStats}
            action={
              <Button
                variant="ghost"
                size="xs"
                onClick={() => onInspectQuestion("serviceType")}
              >
                {t.admin.summary.inspect}
                <ArrowUpRight className="h-3 w-3" />
              </Button>
            }
          />
        </div>
        <div className="lg:col-span-7">
          <HorizontalBarChart
            title={t.admin.summary.leaderboardTitle}
            subtitle={t.admin.summary.leaderboardSubtitle}
            responseCount={feedbacks.length}
            items={rankedDimensions}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Card className="lg:col-span-7 shadow-xs">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <CardTitle className="text-base font-semibold tracking-tight">
                  {t.admin.summary.recentResponsesTitle}
                </CardTitle>
                <CardDescription className="text-xs mt-1">
                  {t.admin.summary.recentResponsesSubtitle}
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
                      {t.admin.summary.table.services}
                    </th>
                    <th className="text-left font-medium py-2.5 px-3">
                      {t.admin.summary.table.rating}
                    </th>
                    <th className="text-left font-medium py-2.5 px-3">
                      {t.admin.summary.table.followUp}
                    </th>
                    <th className="text-right font-medium py-2.5 px-3">
                      {t.admin.summary.table.date}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {pagedResponses.map((fb) => {
                    const name = fb.customerName || t.admin.individualView.anonymous;
                    const initials = name
                      .split(/\s+/)
                      .slice(0, 2)
                      .map((p) => p[0]?.toUpperCase() || "")
                      .join("");

                    return (
                      <tr
                        key={fb.id}
                        onClick={() => onSelectRespondent(fb.id)}
                        className="hover:bg-muted/40 transition-colors cursor-pointer"
                      >
                        <td className="py-2.5 px-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs font-semibold shrink-0">
                              {initials || "?"}
                            </div>
                            <div className="min-w-0">
                              <div className="font-medium truncate max-w-36">{name}</div>
                              <div className="text-xs text-muted-foreground truncate max-w-36">
                                {fb.companyName || t.admin.summary.table.individual}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="flex flex-wrap gap-1">
                            {(fb.serviceType || []).slice(0, 2).map((serviceId) => (
                              <Badge
                                key={serviceId}
                                variant="secondary"
                                className="text-[11px] font-normal"
                              >
                                {t.wizard.step1.serviceTypes[
                                  serviceId as keyof typeof t.wizard.step1.serviceTypes
                                ] || serviceId}
                              </Badge>
                            ))}
                            {(fb.serviceType || []).length > 2 && (
                              <Badge variant="outline" className="text-[11px]">
                                +{fb.serviceType.length - 2}
                              </Badge>
                            )}
                          </div>
                        </td>
                        <td className="py-2.5 px-3">
                          <span className="inline-flex items-center gap-1 font-medium tabular-nums text-xs">
                            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                            {fb.overallSatisfaction}/5
                          </span>
                        </td>
                        <td className="py-2.5 px-3">
                          {fb.followUpRequested ? (
                            <Badge variant="default" className="text-[11px]">
                              {t.admin.summary.table.requested}
                            </Badge>
                          ) : (
                            <Badge
                              variant="outline"
                              className="text-[11px] text-muted-foreground"
                            >
                              {t.admin.filters.no}
                            </Badge>
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-right text-xs text-muted-foreground whitespace-nowrap">
                          {formatShortDate(fb.createdAt)}
                        </td>
                      </tr>
                    );
                  })}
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
                    aria-label="Previous table page"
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
                    aria-label="Next table page"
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
                  {t.admin.summary.highlightsTitle}
                </CardTitle>
                <CardDescription className="text-xs mt-1">
                  {t.admin.summary.highlightsSubtitle}
                </CardDescription>
              </div>
              <MessageSquareQuote className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="flex flex-wrap gap-1 pt-2">
              {FEED_TABS.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFeedKey(key)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                    feedKey === key
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {
                    t.admin.summary.feedTabs[
                      key as keyof typeof t.admin.summary.feedTabs
                    ]
                  }
                </button>
              ))}
            </div>
          </CardHeader>
          <CardContent className="flex-1">
            {feedItems.length === 0 ? (
              <div className="h-48 flex items-center justify-center text-sm text-muted-foreground text-center">
                {t.admin.questionView.noWrittenResponses}
              </div>
            ) : (
              <div className="space-y-2.5">
                {feedItems.map(({ fb, text }) => (
                  <div
                    key={fb.id}
                    onClick={() => onSelectRespondent(fb.id)}
                    className="rounded-lg border p-3 text-sm hover:bg-muted/40 transition-colors cursor-pointer"
                  >
                    <p className="line-clamp-3 text-foreground leading-relaxed">{text}</p>
                    <div className="flex items-center justify-between mt-2 pt-2 border-t text-xs text-muted-foreground">
                      <span className="truncate">
                        {fb.customerName || t.admin.individualView.anonymous}
                        {fb.companyName ? ` • ${fb.companyName}` : ""}
                      </span>
                      <span className="inline-flex items-center gap-1 shrink-0 font-medium text-foreground">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        {fb.overallSatisfaction}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-muted-foreground" />
            <div>
              <h2 className="text-lg font-semibold tracking-tight">
                {t.admin.summary.perQuestionTitle}
              </h2>
              <p className="text-xs text-muted-foreground">
                {t.admin.summary.perQuestionSubtitle}
              </p>
            </div>
          </div>
          <Badge variant="outline" className="text-xs">
            13
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {ratingStats.map((stats) => (
            <RatingDistributionCard
              key={stats.key}
              stats={stats}
              onInspectQuestion={onInspectQuestion}
            />
          ))}
        </div>
      </div>

      <div className="space-y-4 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MessageSquareText className="h-5 w-5 text-muted-foreground" />
            <div>
              <h2 className="text-lg font-semibold tracking-tight">
                {t.admin.summary.openEndedTitle}
              </h2>
              <p className="text-xs text-muted-foreground">
                {t.admin.summary.openEndedSubtitle}
              </p>
            </div>
          </div>
          <Badge variant="outline" className="text-xs">
            {TEXT_QUESTIONS.length}
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {TEXT_QUESTIONS.map((q) => {
            const answers = feedbacks
              .map((fb) => ({
                feedback: fb,
                text: (fb[q.key] || "").trim(),
              }))
              .filter((item) => item.text.length > 0);

            return (
              <TextResponsesCard
                key={q.key}
                title={t.openEnded[q.key]}
                section={
                  q.section === "Your Feedback"
                    ? t.wizard.steps[3].title
                    : t.wizard.steps[4].title
                }
                tone={q.tone}
                responses={answers}
                onSelectRespondent={onSelectRespondent}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
