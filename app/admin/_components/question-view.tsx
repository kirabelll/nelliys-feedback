"use client";

import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { RatingDistributionCard } from "./charts";
import {
  ALL_QUESTIONS,
  QuestionDefinition,
  RatingFieldKey,
  ServiceFeedback,
  TextFieldKey,
  computeRatingStats,
  formatDateTime,
} from "./types";

interface QuestionViewProps {
  feedbacks: ServiceFeedback[];
  selectedQuestionId: string;
  onSelectQuestionId: (id: string) => void;
  onSelectRespondent: (feedbackId: string) => void;
}

const QUESTION_SECTIONS = Array.from(new Set(ALL_QUESTIONS.map((q) => q.section)));

export function QuestionView({
  feedbacks,
  selectedQuestionId,
  onSelectQuestionId,
  onSelectRespondent,
}: QuestionViewProps) {
  const { t } = useLanguage();

  const getQuestionLabel = (q: QuestionDefinition) => {
    if (q.kind === "rating") {
      return t.ratings[q.fieldKey as RatingFieldKey]?.label || q.label;
    }
    if (q.kind === "text") {
      return t.openEnded[q.fieldKey as TextFieldKey] || q.label;
    }
    if (q.id === "serviceType") return t.wizard.step1.serviceType;
    if (q.id === "followUpRequested") return t.wizard.step4.followUpLabel;
    if (q.id === "preferredContactMethod") return t.wizard.step4.preferredContactLabel;
    return q.label;
  };

  const getSectionLabel = (section: QuestionDefinition["section"]) => {
    switch (section) {
      case "Customer & Service":
        return t.wizard.steps[1].title;
      case "Quality Ratings":
        return t.wizard.steps[2].title;
      case "Your Feedback":
        return t.wizard.steps[3].title;
      case "Future Expectations":
      case "Follow-Up":
        return t.wizard.steps[4].title;
    }
  };

  const currentIndex = Math.max(
    0,
    ALL_QUESTIONS.findIndex((q) => q.id === selectedQuestionId)
  );
  const question = ALL_QUESTIONS[currentIndex] || ALL_QUESTIONS[0];
  const questionTitle = getQuestionLabel(question);

  const ratingStats = useMemo(() => {
    if (question.kind !== "rating") return null;
    const key = question.fieldKey as RatingFieldKey;
    return computeRatingStats(
      feedbacks,
      key,
      t.ratings[key]?.label || question.label,
      t.ratings[key]?.short || question.shortLabel
    );
  }, [feedbacks, question, t.ratings]);

  const groupedAnswers = useMemo(() => {
    if (question.kind === "rating") {
      const key = question.fieldKey as RatingFieldKey;
      return ([5, 4, 3, 2, 1] as const).map((score) => {
        const items = feedbacks.filter((fb) => fb[key] === score);
        return {
          groupKey: String(score),
          title: `${score} ${
            score === 1
              ? t.admin.questionView.starSingular
              : t.admin.questionView.starPlural
          }`,
          score,
          items,
        };
      });
    }

    if (question.id === "serviceType") {
      const map = new Map<string, ServiceFeedback[]>();
      for (const fb of feedbacks) {
        const types = fb.serviceType?.length ? fb.serviceType : ["unspecified"];
        for (const tp of types) {
          const list = map.get(tp) ?? [];
          list.push(fb);
          map.set(tp, list);
        }
      }
      return Array.from(map.entries())
        .sort((a, b) => b[1].length - a[1].length)
        .map(([key, items]) => ({
          groupKey: key,
          title:
            key === "unspecified"
              ? t.admin.questionView.notSpecified
              : t.wizard.step1.serviceTypes[
                  key as keyof typeof t.wizard.step1.serviceTypes
                ] || key,
          score: null as number | null,
          items,
        }));
    }

    if (question.id === "followUpRequested") {
      return [
        {
          groupKey: "yes",
          title: t.admin.questionView.followUpYes,
          score: null as number | null,
          items: feedbacks.filter((fb) => fb.followUpRequested),
        },
        {
          groupKey: "no",
          title: t.admin.questionView.followUpNo,
          score: null as number | null,
          items: feedbacks.filter((fb) => !fb.followUpRequested),
        },
      ];
    }

    if (question.id === "preferredContactMethod") {
      const map = new Map<string, ServiceFeedback[]>();
      for (const fb of feedbacks) {
        const key = fb.preferredContactMethod || "unspecified";
        const list = map.get(key) ?? [];
        list.push(fb);
        map.set(key, list);
      }
      return Array.from(map.entries())
        .sort((a, b) => b[1].length - a[1].length)
        .map(([key, items]) => ({
          groupKey: key,
          title:
            key === "unspecified"
              ? t.admin.questionView.notSpecified
              : t.wizard.step4.contactMethods[
                  key as keyof typeof t.wizard.step4.contactMethods
                ] || key,
          score: null as number | null,
          items,
        }));
    }

    return [];
  }, [feedbacks, question, t]);

  const textAnswers = useMemo(() => {
    if (question.kind !== "text") return [];
    const key = question.fieldKey as TextFieldKey;
    return feedbacks
      .map((fb) => ({
        feedback: fb,
        text: (fb[key] || "").trim(),
      }))
      .filter((item) => item.text.length > 0);
  }, [feedbacks, question]);

  const goPrev = () => {
    const prevIdx = (currentIndex - 1 + ALL_QUESTIONS.length) % ALL_QUESTIONS.length;
    onSelectQuestionId(ALL_QUESTIONS[prevIdx].id);
  };

  const goNext = () => {
    const nextIdx = (currentIndex + 1) % ALL_QUESTIONS.length;
    onSelectQuestionId(ALL_QUESTIONS[nextIdx].id);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1 min-w-0">
              <Select value={question.id} onValueChange={onSelectQuestionId}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder={t.admin.questionView.chooseQuestion} />
                </SelectTrigger>
                <SelectContent>
                  {QUESTION_SECTIONS.map((sec) => (
                    <SelectGroup key={sec}>
                      <SelectLabel>{getSectionLabel(sec)}</SelectLabel>
                      {ALL_QUESTIONS.filter((q) => q.section === sec).map((q) => (
                        <SelectItem key={q.id} value={q.id}>
                          {getQuestionLabel(q)}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-2 shrink-0">
              <Button
                variant="outline"
                size="icon-sm"
                onClick={goPrev}
                aria-label="Previous question"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-sm font-medium tabular-nums px-2">
                {currentIndex + 1} {t.admin.summary.table.of} {ALL_QUESTIONS.length}
              </span>
              <Button
                variant="outline"
                size="icon-sm"
                onClick={goNext}
                aria-label="Next question"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {feedbacks.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            {t.admin.summary.noFilterMatch}
          </CardContent>
        </Card>
      ) : (
        <>
          {question.kind === "rating" && ratingStats ? (
            <RatingDistributionCard stats={ratingStats} />
          ) : (
            <Card>
              <CardHeader>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <Badge variant="outline">{getSectionLabel(question.section)}</Badge>
                  <Badge variant="secondary">
                    {question.kind === "text"
                      ? `${textAnswers.length} ${
                          textAnswers.length === 1
                            ? t.admin.questionView.writtenResponseSingular
                            : t.admin.questionView.writtenResponsePlural
                        }`
                      : `${feedbacks.length} ${
                          feedbacks.length === 1
                            ? t.admin.responseSingular
                            : t.admin.responsePlural
                        }`}
                  </Badge>
                </div>
                <CardTitle className="text-xl">{questionTitle}</CardTitle>
              </CardHeader>
            </Card>
          )}

          {question.kind === "text" ? (
            <div className="space-y-3">
              {textAnswers.length === 0 ? (
                <Card>
                  <CardContent className="py-10 text-center text-muted-foreground">
                    {t.admin.questionView.noWrittenResponses}
                  </CardContent>
                </Card>
              ) : (
                textAnswers.map(({ feedback, text }) => (
                  <Card key={feedback.id}>
                    <CardContent className="pt-5">
                      <p className="text-sm whitespace-pre-wrap leading-relaxed">{text}</p>
                      <div className="flex flex-wrap items-center justify-between gap-2 mt-4 pt-3 border-t text-xs text-muted-foreground">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-medium text-foreground">
                            {feedback.customerName || t.admin.individualView.anonymous}
                          </span>
                          {feedback.companyName && <span>• {feedback.companyName}</span>}
                          <span>• {formatDateTime(feedback.createdAt)}</span>
                          <Badge variant="outline" className="text-[11px]">
                            {feedback.overallSatisfaction}/5
                          </Badge>
                        </div>
                        <Button
                          variant="ghost"
                          size="xs"
                          onClick={() => onSelectRespondent(feedback.id)}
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
              {groupedAnswers.map((group) => (
                <Card key={group.groupKey}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {group.score !== null && (
                          <div className="flex items-center gap-0.5">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star
                                key={s}
                                className={`h-4 w-4 ${
                                  s <= group.score!
                                    ? "fill-amber-400 text-amber-400"
                                    : "text-muted-foreground/30"
                                }`}
                              />
                            ))}
                          </div>
                        )}
                        <CardTitle className="text-base">{group.title}</CardTitle>
                      </div>
                      <Badge variant="secondary">
                        {group.items.length}{" "}
                        {group.items.length === 1
                          ? t.admin.responseSingular
                          : t.admin.responsePlural}{" "}
                        (
                        {feedbacks.length > 0
                          ? ((group.items.length / feedbacks.length) * 100).toFixed(1)
                          : 0}
                        %)
                      </Badge>
                    </div>
                  </CardHeader>
                  {group.items.length > 0 && (
                    <CardContent>
                      <div className="divide-y rounded-md border">
                        {group.items.map((fb) => (
                          <div
                            key={fb.id}
                            className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 text-sm hover:bg-muted/40 transition-colors"
                          >
                            <div className="min-w-0">
                              <span className="font-medium">
                                {fb.customerName || t.admin.individualView.anonymous}
                              </span>
                              {fb.companyName && (
                                <span className="text-muted-foreground">
                                  {" "}
                                  • {fb.companyName}
                                </span>
                              )}
                              {question.id === "serviceType" &&
                                fb.serviceTypeOther &&
                                group.groupKey === "other" && (
                                  <span className="text-muted-foreground">
                                    {" "}
                                    — &ldquo;{fb.serviceTypeOther}&rdquo;
                                  </span>
                                )}
                              {question.id === "preferredContactMethod" &&
                                fb.preferredContactOther &&
                                group.groupKey === "other" && (
                                  <span className="text-muted-foreground">
                                    {" "}
                                    — &ldquo;{fb.preferredContactOther}&rdquo;
                                  </span>
                                )}
                            </div>
                            <div className="flex items-center gap-3 text-xs text-muted-foreground shrink-0">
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
        </>
      )}
    </div>
  );
}
