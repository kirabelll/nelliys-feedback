"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, Star } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import {
  RATING_QUESTIONS,
  ServiceFeedback,
  TEXT_QUESTIONS,
  formatDateTime,
} from "./types";

interface ResponsesListViewProps {
  feedbacks: ServiceFeedback[];
  hasActiveFilters: boolean;
  onClearFilters: () => void;
  onSelectRespondent: (feedbackId: string) => void;
}

export function ResponsesListView({
  feedbacks,
  hasActiveFilters,
  onClearFilters,
  onSelectRespondent,
}: ResponsesListViewProps) {
  const { t } = useLanguage();

  const renderStars = (rating: number) => (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-3.5 w-3.5 ${
            star <= rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"
          }`}
        />
      ))}
      <span className="ml-1 text-xs text-muted-foreground tabular-nums">({rating}/5)</span>
    </div>
  );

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
      {feedbacks.map((feedback) => (
        <Card key={feedback.id} className="w-full">
          <CardHeader>
            <div className="flex flex-wrap justify-between items-start gap-3">
              <div>
                <CardTitle className="text-xl">
                  {feedback.customerName || t.admin.individualView.anonymous}
                </CardTitle>
                <CardDescription>
                  {feedback.companyName && `${feedback.companyName} • `}
                  {t.admin.individualView.serviceDate}: {feedback.serviceDate}
                </CardDescription>
              </div>
              <div className="flex gap-2 flex-col items-end">
                <div className="flex flex-wrap items-center gap-2 justify-end">
                  {feedback.followUpRequested && (
                    <Badge variant="secondary">{t.admin.filters.followUpRequested}</Badge>
                  )}
                  <Badge variant="outline">{formatDateTime(feedback.createdAt)}</Badge>
                  <Button
                    variant="outline"
                    size="xs"
                    onClick={() => onSelectRespondent(feedback.id)}
                  >
                    {t.admin.responsesList.individualView}
                    <ArrowUpRight className="h-3 w-3" />
                  </Button>
                </div>
                <div>{renderStars(feedback.overallSatisfaction)}</div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-xs uppercase tracking-wide text-muted-foreground mb-2">
                {t.admin.responsesList.servicesUsed}
              </h4>
              <div className="flex flex-wrap gap-2">
                {(feedback.serviceType || []).map((serviceId, index) => (
                  <Badge key={index} variant="outline">
                    {t.wizard.step1.serviceTypes[
                      serviceId as keyof typeof t.wizard.step1.serviceTypes
                    ] || serviceId}
                  </Badge>
                ))}
                {feedback.serviceTypeOther && (
                  <Badge variant="outline">{feedback.serviceTypeOther}</Badge>
                )}
              </div>
            </div>

            {feedback.contactInfo && (
              <div>
                <h4 className="font-semibold text-xs uppercase tracking-wide text-muted-foreground mb-1">
                  {t.admin.responsesList.contact}
                </h4>
                <p className="text-sm">{feedback.contactInfo}</p>
              </div>
            )}

            <div>
              <h4 className="font-semibold text-xs uppercase tracking-wide text-muted-foreground mb-2">
                {t.admin.responsesList.all13Metrics}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5 text-sm">
                {RATING_QUESTIONS.map((q) => (
                  <div
                    key={q.key}
                    className="flex items-center justify-between gap-2 rounded-md border px-2.5 py-1.5"
                  >
                    <span className="truncate">{t.ratings[q.key].short}</span>
                    {renderStars(feedback[q.key])}
                  </div>
                ))}
              </div>
            </div>

            {TEXT_QUESTIONS.some((q) => Boolean(feedback[q.key]?.trim())) && (
              <div className="space-y-2.5">
                <h4 className="font-semibold text-xs uppercase tracking-wide text-muted-foreground">
                  {t.admin.responsesList.writtenResponses}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {TEXT_QUESTIONS.map((q) => {
                    const text = feedback[q.key]?.trim();
                    if (!text) return null;
                    return (
                      <div key={q.key} className="rounded-md bg-muted/40 border p-3">
                        <div className="text-xs font-medium text-muted-foreground mb-1">
                          {t.openEnded[q.key]}
                        </div>
                        <p className="text-sm whitespace-pre-wrap">{text}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {feedback.followUpRequested && (
              <div className="pt-3 border-t text-sm flex flex-wrap gap-4">
                <span>
                  <span className="font-medium">
                    {t.admin.responsesList.preferredContact}:
                  </span>{" "}
                  {feedback.preferredContactMethod
                    ? t.wizard.step4.contactMethods[
                        feedback.preferredContactMethod as keyof typeof t.wizard.step4.contactMethods
                      ] || feedback.preferredContactMethod
                    : t.admin.questionView.notSpecified}
                </span>
                {feedback.preferredContactOther && (
                  <span>
                    <span className="font-medium">
                      {t.admin.responsesList.otherContactMethod}:
                    </span>{" "}
                    {feedback.preferredContactOther}
                  </span>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
