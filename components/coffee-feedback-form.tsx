"use client";

import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { CheckCircle, Coffee, MapPin, Star } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

const EXPERIENCE_KEYS = [
  "loved_it",
  "good",
  "okay",
  "needs_improvement",
] as const;

const PURPOSE_KEYS = [
  "quick_takeaway",
  "work_study",
  "meeting",
  "meal_snack",
] as const;

const ORDERED_ITEM_KEYS = [
  "espresso_specialty",
  "jebena_tea",
  "iced_smoothies",
  "pastries_food",
] as const;

const RATING_ASPECT_KEYS = [
  "tasteQuality",
  "serviceSpeed",
  "staffFriendliness",
  "seatingCleanliness",
  "wifiAmbiance",
] as const;

const DISCOVERY_KEYS = [
  "walked_by",
  "social_media",
  "google_maps",
  "word_of_mouth",
] as const;

function createCoffeeSchema(v: {
  q1Required: string;
  q2Required: string;
  q3Min: string;
  q4Required: string;
  q5Required: string;
  q6Required: string;
}) {
  const starRating = z
    .number({ error: v.q4Required })
    .int()
    .min(1, v.q4Required)
    .max(5, v.q4Required);

  return z.object({
    branch: z.string().min(1),
    customerName: z.string().optional(),
    contactInfo: z.string().optional(),
    overallExperience: z.enum(EXPERIENCE_KEYS, { error: v.q1Required }),
    visitPurpose: z.enum(PURPOSE_KEYS, { error: v.q2Required }),
    orderedItems: z.array(z.enum(ORDERED_ITEM_KEYS)).min(1, v.q3Min),
    tasteQuality: starRating,
    serviceSpeed: starRating,
    staffFriendliness: starRating,
    seatingCleanliness: starRating,
    wifiAmbiance: starRating,
    npsScore: z
      .number({ error: v.q5Required })
      .int()
      .min(0, v.q5Required)
      .max(10, v.q5Required),
    discoverySource: z.enum(DISCOVERY_KEYS, { error: v.q6Required }),
    improvementSuggestion: z.string().optional(),
  });
}

type CoffeeFormData = z.infer<ReturnType<typeof createCoffeeSchema>>;

export default function CoffeeFeedbackForm() {
  const { t } = useLanguage();
  const cf = t.coffee.form;
  const [submitted, setSubmitted] = useState(false);

  const schema = useMemo(
    () => createCoffeeSchema(cf.validation),
    [cf.validation]
  );

  const form = useForm<CoffeeFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      branch: "dembel",
      customerName: "",
      contactInfo: "",
      overallExperience: undefined,
      visitPurpose: undefined,
      orderedItems: [],
      tasteQuality: undefined,
      serviceSpeed: undefined,
      staffFriendliness: undefined,
      seatingCleanliness: undefined,
      wifiAmbiance: undefined,
      npsScore: undefined,
      discoverySource: undefined,
      improvementSuggestion: "",
    },
    mode: "onChange",
  });

  const onSubmit = async (data: CoffeeFormData) => {
    try {
      const response = await fetch("/api/coffee-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result?.error || cf.toastErrorTitle);
      }

      setSubmitted(true);
      toast.success(cf.toastSuccessTitle, {
        description: cf.toastSuccessDesc,
      });
    } catch (err) {
      toast.error(cf.toastErrorTitle, {
        description: err instanceof Error ? err.message : cf.toastErrorTitle,
      });
    }
  };

  const handleReset = () => {
    form.reset();
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="w-full max-w-3xl mx-auto">
        <Card className="shadow-xl border-amber-200/70 dark:border-amber-900/40">
          <CardContent className="py-14 px-6 text-center space-y-4">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-900/30">
              <CheckCircle className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold">{cf.successTitle}</h2>
            <p className="text-muted-foreground max-w-md mx-auto">{cf.successSubtitle}</p>
            <Button onClick={handleReset} variant="outline" className="mt-4">
              {cf.successButton}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 px-3 py-1 text-xs font-medium text-amber-800 dark:text-amber-200">
          <MapPin className="h-3.5 w-3.5" />
          <span>{cf.badge}</span>
        </div>
        <div className="flex justify-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-700 text-white shadow-md">
            <Coffee className="w-7 h-7" />
          </div>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{cf.title}</h1>
        <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
          {cf.subtitle}
        </p>
      </div>

      <Card className="shadow-xl border-amber-200/60 dark:border-zinc-800">
        <CardContent className="p-5 sm:p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              {/* Q1: Emoji Overall Experience */}
              <FormField
                control={form.control}
                name="overallExperience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base font-semibold block mb-3">
                      {cf.q1Title}
                    </FormLabel>
                    <FormControl>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {EXPERIENCE_KEYS.map((key) => {
                          const selected = field.value === key;
                          return (
                            <button
                              key={key}
                              type="button"
                              onClick={() => field.onChange(key)}
                              className={`rounded-xl border-2 p-3.5 text-center text-sm font-medium transition-all cursor-pointer ${
                                selected
                                  ? "border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-foreground shadow-sm"
                                  : "border-border hover:border-amber-400/70"
                              }`}
                            >
                              {cf.q1Options[key]}
                            </button>
                          );
                        })}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Q2: Visit Purpose */}
              <FormField
                control={form.control}
                name="visitPurpose"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base font-semibold block mb-3">
                      {cf.q2Title}
                    </FormLabel>
                    <FormControl>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {PURPOSE_KEYS.map((key) => {
                          const selected = field.value === key;
                          return (
                            <button
                              key={key}
                              type="button"
                              onClick={() => field.onChange(key)}
                              className={`flex items-center gap-3 rounded-xl border-2 px-4 py-3 text-left text-sm font-medium transition-all cursor-pointer ${
                                selected
                                  ? "border-amber-600 bg-amber-50 dark:bg-amber-950/40"
                                  : "border-border hover:border-amber-400/70"
                              }`}
                            >
                              <span
                                className={`h-4 w-4 rounded-full border-2 shrink-0 flex items-center justify-center ${
                                  selected ? "border-amber-600" : "border-muted-foreground/50"
                                }`}
                              >
                                {selected && (
                                  <span className="h-2 w-2 rounded-full bg-amber-600" />
                                )}
                              </span>
                              <span>{cf.q2Options[key]}</span>
                            </button>
                          );
                        })}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Q3: Ordered Items */}
              <FormField
                control={form.control}
                name="orderedItems"
                render={() => (
                  <FormItem>
                    <div className="mb-3">
                      <FormLabel className="text-base font-semibold block">
                        {cf.q3Title}
                      </FormLabel>
                      <p className="text-xs text-muted-foreground mt-0.5">{cf.q3Hint}</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {ORDERED_ITEM_KEYS.map((itemKey) => (
                        <FormField
                          key={itemKey}
                          control={form.control}
                          name="orderedItems"
                          render={({ field }) => {
                            const isChecked = field.value?.includes(itemKey);
                            return (
                              <label
                                className={`flex items-start gap-3 rounded-xl border-2 px-4 py-3 cursor-pointer transition-all ${
                                  isChecked
                                    ? "border-amber-600 bg-amber-50 dark:bg-amber-950/40"
                                    : "border-border hover:border-amber-400/70"
                                }`}
                              >
                                <Checkbox
                                  checked={isChecked}
                                  onCheckedChange={(checked) => {
                                    field.onChange(
                                      checked
                                        ? [...(field.value || []), itemKey]
                                        : (field.value || []).filter((v) => v !== itemKey)
                                    );
                                  }}
                                  className="mt-0.5"
                                />
                                <span className="text-sm font-medium leading-snug">
                                  {cf.q3Options[itemKey]}
                                </span>
                              </label>
                            );
                          }}
                        />
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Q4: 1-5 Ratings */}
              <div className="space-y-3">
                <div>
                  <h3 className="text-base font-semibold">{cf.q4Title}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{cf.q4Hint}</p>
                </div>
                <div className="space-y-3">
                  {RATING_ASPECT_KEYS.map((aspectKey) => (
                    <FormField
                      key={aspectKey}
                      control={form.control}
                      name={aspectKey}
                      render={({ field }) => (
                        <FormItem className="rounded-xl border bg-muted/25 p-3.5">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <FormLabel className="text-sm font-medium">
                              {cf.q4Aspects[aspectKey]}
                            </FormLabel>
                            <FormControl>
                              <div className="flex items-center gap-1.5">
                                {[1, 2, 3, 4, 5].map((score) => {
                                  const active = field.value === score;
                                  return (
                                    <Button
                                      key={score}
                                      type="button"
                                      variant={active ? "default" : "outline"}
                                      size="sm"
                                      onClick={() => field.onChange(score)}
                                      className="h-9 w-9 p-0"
                                      aria-label={`${cf.q4Aspects[aspectKey]} ${score}/5`}
                                    >
                                      <Star
                                        className={`h-4 w-4 ${
                                          active
                                            ? "fill-current"
                                            : "text-muted-foreground"
                                        }`}
                                      />
                                    </Button>
                                  );
                                })}
                              </div>
                            </FormControl>
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  ))}
                </div>
              </div>

              {/* Q5: NPS 0-10 */}
              <FormField
                control={form.control}
                name="npsScore"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base font-semibold block mb-3">
                      {cf.q5Title}
                    </FormLabel>
                    <FormControl>
                      <div className="space-y-2">
                        <div className="grid grid-cols-11 gap-1 sm:gap-1.5">
                          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
                            const selected = field.value === num;
                            return (
                              <button
                                key={num}
                                type="button"
                                onClick={() => field.onChange(num)}
                                className={`h-10 rounded-lg border text-xs sm:text-sm font-semibold tabular-nums transition-all cursor-pointer ${
                                  selected
                                    ? num >= 9
                                      ? "bg-emerald-600 text-white border-emerald-600"
                                      : num >= 7
                                        ? "bg-amber-500 text-white border-amber-500"
                                        : "bg-rose-600 text-white border-rose-600"
                                    : "bg-background hover:bg-muted border-border"
                                }`}
                              >
                                {num}
                              </button>
                            );
                          })}
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>{cf.q5LowLabel}</span>
                          <span>{cf.q5HighLabel}</span>
                        </div>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Q6: Discovery Source */}
              <FormField
                control={form.control}
                name="discoverySource"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base font-semibold block mb-3">
                      {cf.q6Title}
                    </FormLabel>
                    <FormControl>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {DISCOVERY_KEYS.map((key) => {
                          const selected = field.value === key;
                          return (
                            <button
                              key={key}
                              type="button"
                              onClick={() => field.onChange(key)}
                              className={`flex items-center gap-3 rounded-xl border-2 px-4 py-3 text-left text-sm font-medium transition-all cursor-pointer ${
                                selected
                                  ? "border-amber-600 bg-amber-50 dark:bg-amber-950/40"
                                  : "border-border hover:border-amber-400/70"
                              }`}
                            >
                              <span
                                className={`h-4 w-4 rounded-full border-2 shrink-0 flex items-center justify-center ${
                                  selected ? "border-amber-600" : "border-muted-foreground/50"
                                }`}
                              >
                                {selected && (
                                  <span className="h-2 w-2 rounded-full bg-amber-600" />
                                )}
                              </span>
                              <span>{cf.q6Options[key]}</span>
                            </button>
                          );
                        })}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Q7: Optional Short Text */}
              <FormField
                control={form.control}
                name="improvementSuggestion"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base font-semibold block">
                      {cf.q7Title}
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        rows={3}
                        placeholder={cf.q7Placeholder}
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Optional Guest Details */}
              <div className="rounded-xl border bg-muted/20 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{cf.optionalTitle}</span>
                  <Badge variant="outline" className="text-[11px]">
                    Dembel
                  </Badge>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormField
                    control={form.control}
                    name="customerName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs">{cf.customerNameLabel}</FormLabel>
                        <FormControl>
                          <Input placeholder={cf.customerNamePlaceholder} {...field} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="contactInfo"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs">{cf.contactInfoLabel}</FormLabel>
                        <FormControl>
                          <Input placeholder={cf.contactInfoPlaceholder} {...field} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={form.formState.isSubmitting}
                className="w-full bg-amber-700 hover:bg-amber-800 text-white"
              >
                {form.formState.isSubmitting ? cf.submitting : cf.submit}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <p className="text-center text-xs text-muted-foreground">{cf.footerNote}</p>
    </div>
  );
}
