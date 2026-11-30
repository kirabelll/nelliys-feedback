"use client";

import { useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import {
  RATING_QUESTIONS,
  ServiceFeedback,
  TEXT_QUESTIONS,
  formatDateTime,
} from "./types";

interface IndividualViewProps {
  feedbacks: ServiceFeedback[];
  selectedFeedbackId: string | null;
  onSelectFeedbackId: (id: string) => void;
}

export function IndividualView({
  feedbacks,
  selectedFeedbackId,
  onSelectFeedbackId,
}: IndividualViewProps) {
  const { t } = useLanguage();

  const currentIndex = useMemo(() => {
    if (feedbacks.length === 0) return 0;
    const idx = feedbacks.findIndex((f) => f.id === selectedFeedbackId);
    return idx >= 0 ? idx : 0;
  }, [feedbacks, selectedFeedbackId]);

  const current = feedbacks[currentIndex];

  const respondentAverage = useMemo(() => {
    if (!current) return 0;
    const sum = RATING_QUESTIONS.reduce((acc, q) => acc + (current[q.key] || 0), 0);
    return sum / RATING_QUESTIONS.length;
  }, [current]);

  if (feedbacks.length === 0 || !current) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-muted-foreground">
          {t.admin.summary.noFilterMatch}
        </CardContent>
      </Card>
    );
  }

  const goPrev = () => {
    const prevIdx = (currentIndex - 1 + feedbacks.length) % feedbacks.length;
    onSelectFeedbackId(feedbacks[prevIdx].id);
  };

  const goNext = () => {
    const nextIdx = (currentIndex + 1) % feedbacks.length;
    onSelectFeedbackId(feedbacks[nextIdx].id);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex-1 min-w-0">
              <Select value={current.id} onValueChange={onSelectFeedbackId}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder={t.admin.individualView.selectRespondent} />
                </SelectTrigger>
                <SelectContent>
                  {feedbacks.map((fb, idx) => (
                    <SelectItem key={fb.id} value={fb.id}>
                      #{idx + 1} — {fb.customerName || t.admin.individualView.anonymous}
                      {fb.companyName ? ` (${fb.companyName})` : ""} •{" "}
                      {fb.overallSatisfaction}★
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
              <Button
                variant="outline"
                size="icon-sm"
                onClick={goPrev}
                disabled={feedbacks.length <= 1}
                aria-label="Previous response"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-sm font-medium tabular-nums px-2">
                {currentIndex + 1} {t.admin.summary.table.of} {feedbacks.length}
              </span>
              <Button
                variant="outline"
                size="icon-sm"
                onClick={goNext}
                disabled={feedbacks.length <= 1}
                aria-label="Next response"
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
              <Badge variant="outline" className="mb-2">
                {t.admin.individualView.section1Badge}
              </Badge>
              <CardTitle className="text-2xl">
                {current.customerName || t.admin.individualView.anonymous}
              </CardTitle>
              <CardDescription className="mt-1">
                {current.companyName ? `${current.companyName} • ` : ""}
                {t.admin.individualView.submitted} {formatDateTime(current.createdAt)}
              </CardDescription>
            </div>
            <div className="flex flex-wrap gap-2 items-center">
              {current.followUpRequested && (
                <Badge variant="secondary">{t.admin.filters.followUpRequested}</Badge>
              )}
              <Badge variant="outline">
                {t.admin.individualView.avgRating}: {respondentAverage.toFixed(2)} / 5
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div className="rounded-lg border p-3">
            <div className="text-xs text-muted-foreground">
              {t.admin.individualView.company}
            </div>
            <div className="font-medium mt-0.5">{current.companyName || "—"}</div>
          </div>
          <div className="rounded-lg border p-3">
            <div className="text-xs text-muted-foreground">
              {t.admin.individualView.contactInfo}
            </div>
            <div className="font-medium mt-0.5 break-all">
              {current.contactInfo || "—"}
            </div>
          </div>
          <div className="rounded-lg border p-3">
            <div className="text-xs text-muted-foreground">
              {t.admin.individualView.serviceDate}
            </div>
            <div className="font-medium mt-0.5">{current.serviceDate}</div>
          </div>
          <div className="rounded-lg border p-3">
            <div className="text-xs text-muted-foreground">
              {t.admin.individualView.servicesUsed}
            </div>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {(current.serviceType || []).map((serviceId) => (
                <Badge key={serviceId} variant="secondary" className="text-xs">
                  {t.wizard.step1.serviceTypes[
                    serviceId as keyof typeof t.wizard.step1.serviceTypes
                  ] || serviceId}
                </Badge>
              ))}
              {current.serviceTypeOther && (
                <Badge variant="outline" className="text-xs">
                  {current.serviceTypeOther}
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <Badge variant="outline" className="w-fit mb-1">
            {t.admin.individualView.section2Badge}
          </Badge>
          <CardTitle className="text-lg">{t.admin.individualView.section2Title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {RATING_QUESTIONS.map((q) => {
              const value = current[q.key];
              return (
                <div
                  key={q.key}
                  className="flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-sm"
                >
                  <span className="font-medium">{t.ratings[q.key].label}</span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-4 w-4 ${
                            star <= value
                              ? "fill-amber-400 text-amber-400"
                              : "text-muted-foreground/30"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground tabular-nums w-8 text-right">
                      {value}/5
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <Badge variant="outline" className="w-fit mb-1">
            {t.admin.individualView.section34Badge}
          </Badge>
          <CardTitle className="text-lg">{t.admin.individualView.section34Title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {TEXT_QUESTIONS.map((q) => {
            const answer = current[q.key]?.trim();
            return (
              <div key={q.key} className="rounded-lg border p-3.5">
                <div className="text-xs font-medium text-muted-foreground mb-1.5">
                  {t.openEnded[q.key]}
                </div>
                {answer ? (
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">{answer}</p>
                ) : (
                  <p className="text-sm italic text-muted-foreground/70">
                    {t.admin.individualView.noResponse}
                  </p>
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <Badge variant="outline" className="w-fit mb-1">
            {t.admin.individualView.section5Badge}
          </Badge>
          <CardTitle className="text-lg">{t.admin.individualView.section5Title}</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="rounded-lg border p-3">
            <div className="text-xs text-muted-foreground">
              {t.admin.individualView.followUpRequested}
            </div>
            <div className="font-medium mt-0.5">
              {current.followUpRequested ? t.admin.filters.yes : t.admin.filters.no}
            </div>
          </div>
          <div className="rounded-lg border p-3">
            <div className="text-xs text-muted-foreground">
              {t.admin.individualView.preferredContactMethod}
            </div>
            <div className="font-medium mt-0.5">
              {current.preferredContactMethod
                ? t.wizard.step4.contactMethods[
                    current.preferredContactMethod as keyof typeof t.wizard.step4.contactMethods
                  ] || current.preferredContactMethod
                : t.admin.questionView.notSpecified}
            </div>
          </div>
          <div className="rounded-lg border p-3">
            <div className="text-xs text-muted-foreground">
              {t.admin.individualView.otherContactDetails}
            </div>
            <div className="font-medium mt-0.5">
              {current.preferredContactOther || "—"}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
