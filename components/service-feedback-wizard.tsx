"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import {
  ArrowRight,
  Check,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Mail,
  MessageSquare,
  Phone,
  Sparkles,
  Star,
  Target,
  User,
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";

const createServiceFeedbackSchema = (messages: {
  serviceDateRequired: string;
  serviceTypeMin: string;
  ratingRequired: string;
}) => {
  const ratingField = z
    .number({ error: messages.ratingRequired })
    .min(1, messages.ratingRequired)
    .max(5, messages.ratingRequired);

  return z.object({
    customerName: z.string().optional(),
    companyName: z.string().optional(),
    contactInfo: z.string().optional(),
    serviceDate: z.string().min(1, messages.serviceDateRequired),
    serviceType: z.array(z.string()).min(1, messages.serviceTypeMin),
    serviceTypeOther: z.string().optional(),

    easeOfOrdering: ratingField,
    orderProcessingAccuracy: ratingField,
    orderChannelKnowledge: ratingField,
    serviceTimeliness: ratingField,
    orderAccuracy: ratingField,
    productQuality: ratingField,
    quantityAccuracy: ratingField,
    staffProfessionalism: ratingField,
    responsiveness: ratingField,
    overallSatisfaction: ratingField,
    priceCompetitiveness: ratingField,
    stockAvailability: ratingField,
    technicalInstruction: ratingField,

    mostLiked: z.string().optional(),
    overallExperience: z.string().optional(),
    expectationsMet: z.string().optional(),
    improvementAreas: z.string().optional(),
    issuesExperienced: z.string().optional(),
    wouldRecommend: z.string().optional(),

    additionalServices: z.string().optional(),
    futureExpectations: z.string().optional(),
    serviceQualityRecommendations: z.string().optional(),

    followUpRequested: z.boolean(),
    preferredContactMethod: z.string().optional(),
    preferredContactOther: z.string().optional(),
  });
};

type ServiceFeedbackFormData = z.infer<ReturnType<typeof createServiceFeedbackSchema>>;

const SERVICE_TYPE_IDS = [
  "fuel-delivery",
  "lubricant-supply",
  "technical-support",
  "other",
] as const;

const CONTACT_METHOD_VALUES = ["email", "phone", "other"] as const;

const RATING_FIELDS = [
  "easeOfOrdering",
  "orderProcessingAccuracy",
  "orderChannelKnowledge",
  "serviceTimeliness",
  "orderAccuracy",
  "productQuality",
  "quantityAccuracy",
  "staffProfessionalism",
  "responsiveness",
  "overallSatisfaction",
  "priceCompetitiveness",
  "stockAvailability",
  "technicalInstruction",
] as const;

export default function ServiceFeedbackWizard() {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [showSuccess, setShowSuccess] = useState(false);

  const serviceFeedbackSchema = useMemo(
    () => createServiceFeedbackSchema(t.wizard.validation),
    [t.wizard.validation]
  );

  const steps = useMemo(
    () => [
      {
        id: 1 as const,
        title: t.wizard.steps[1].title,
        description: t.wizard.steps[1].description,
        fields: [
          "customerName",
          "companyName",
          "contactInfo",
          "serviceDate",
          "serviceType",
          "serviceTypeOther",
        ] as const,
      },
      {
        id: 2 as const,
        title: t.wizard.steps[2].title,
        description: t.wizard.steps[2].description,
        fields: RATING_FIELDS,
      },
      {
        id: 3 as const,
        title: t.wizard.steps[3].title,
        description: t.wizard.steps[3].description,
        fields: [
          "mostLiked",
          "overallExperience",
          "expectationsMet",
          "improvementAreas",
          "issuesExperienced",
          "wouldRecommend",
        ] as const,
      },
      {
        id: 4 as const,
        title: t.wizard.steps[4].title,
        description: t.wizard.steps[4].description,
        fields: [
          "additionalServices",
          "futureExpectations",
          "serviceQualityRecommendations",
          "followUpRequested",
          "preferredContactMethod",
          "preferredContactOther",
        ] as const,
      },
    ],
    [t.wizard.steps]
  );

  const form = useForm<ServiceFeedbackFormData>({
    resolver: zodResolver(serviceFeedbackSchema),
    defaultValues: {
      customerName: "",
      companyName: "",
      contactInfo: "",
      serviceDate: "",
      serviceType: [],
      serviceTypeOther: "",
      easeOfOrdering: undefined,
      orderProcessingAccuracy: undefined,
      orderChannelKnowledge: undefined,
      serviceTimeliness: undefined,
      orderAccuracy: undefined,
      productQuality: undefined,
      quantityAccuracy: undefined,
      staffProfessionalism: undefined,
      responsiveness: undefined,
      overallSatisfaction: undefined,
      priceCompetitiveness: undefined,
      stockAvailability: undefined,
      technicalInstruction: undefined,
      mostLiked: "",
      overallExperience: "",
      expectationsMet: "",
      improvementAreas: "",
      issuesExperienced: "",
      wouldRecommend: "",
      additionalServices: "",
      futureExpectations: "",
      serviceQualityRecommendations: "",
      followUpRequested: false,
      preferredContactMethod: "",
      preferredContactOther: "",
    },
    mode: "onChange",
  });

  const onSubmit = async (data: ServiceFeedbackFormData) => {
    try {
      const feedbackData = {
        ...data,
        submissionDate: new Date().toISOString(),
      };

      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(feedbackData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result?.error || t.wizard.toast.errorTitle);
      }

      setShowSuccess(true);
      setTimeout(() => {
        form.reset();
        setCurrentStep(1);
        setCompletedSteps(new Set());
        setShowSuccess(false);
      }, 5000);

      toast.success(t.wizard.toast.successTitle, {
        description: t.wizard.toast.successDescription,
      });
    } catch (error) {
      console.error("Submission error:", error);
      toast.error(t.wizard.toast.errorTitle, {
        description:
          error instanceof Error ? error.message : t.wizard.toast.errorFallback,
      });
    }
  };

  const nextStep = async () => {
    const currentStepConfig = steps[currentStep - 1];
    const fieldsToValidate = currentStepConfig.fields;

    const isValid = await form.trigger(fieldsToValidate);
    if (isValid) {
      setCompletedSteps((prev) => new Set([...prev, currentStep]));
      if (currentStep < steps.length) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const SuccessScreen = () => (
    <div className="text-center py-16 animate-fade-in">
      <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-100 dark:bg-green-900/30 mb-6">
        <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
      </div>
      <h2 className="text-3xl font-bold tracking-tight mb-3">{t.wizard.success.title}</h2>
      <p className="text-lg text-muted-foreground mb-2">{t.wizard.success.subtitle}</p>
      <p className="text-sm text-muted-foreground">{t.wizard.success.description}</p>
      <div className="mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground">
        <div className="w-32 h-1 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-green-500 animate-success-bar"
            style={{ animationDuration: "5s" }}
          />
        </div>
        <span>{t.wizard.success.resetting}</span>
      </div>
    </div>
  );

  const progress = (currentStep / steps.length) * 100;

  const RatingField = ({
    name,
    label,
  }: {
    name: (typeof RATING_FIELDS)[number];
    label: string;
  }) => (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className="group">
          <FormLabel className="text-sm font-medium mb-3 block">{label}</FormLabel>
          <FormControl>
            <div className="flex gap-2 items-center">
              {[1, 2, 3, 4, 5].map((rating) => (
                <Button
                  key={rating}
                  type="button"
                  variant={field.value === rating ? "default" : "outline"}
                  size="sm"
                  onClick={() => field.onChange(rating)}
                  className="w-11 h-11 transition-all duration-200 hover:scale-105 active:scale-95"
                  aria-label={t.wizard.step2.rateAria.replace("{rating}", String(rating))}
                >
                  <Star
                    className={`w-5 h-5 transition-colors ${
                      field.value === rating
                        ? "fill-current text-primary-foreground"
                        : "text-muted-foreground"
                    }`}
                  />
                </Button>
              ))}
            </div>
          </FormControl>
          <FormDescription className="text-xs text-muted-foreground mt-2">
            {t.wizard.step2.rateHelp}
          </FormDescription>
          <FormMessage />
        </FormItem>
      )}
    />
  );

  const TextareaField = ({
    name,
    label,
    placeholder,
    rows = 3,
  }: {
    name: keyof ServiceFeedbackFormData;
    label: string;
    placeholder: string;
    rows?: number;
  }) => (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <Textarea
              placeholder={placeholder}
              className="resize-none"
              rows={rows}
              value={typeof field.value === "string" ? field.value : ""}
              onChange={(e) => field.onChange(e.target.value)}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );

  const StepIndicator = () => (
    <div className="mb-8">
      <div className="relative">
        <div className="relative h-3 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden mb-4">
          {steps.map((_, index) => {
            const stepNumber = index + 1;
            const isCompleted = completedSteps.has(stepNumber);
            const isCurrent = stepNumber === currentStep;

            if (stepNumber === 1) {
              return (
                <div
                  key={stepNumber}
                  className={`absolute left-0 top-0 h-full transition-all duration-500 ease-out ${
                    isCompleted || isCurrent ? "bg-primary" : "bg-gray-100 dark:bg-gray-800"
                  }`}
                  style={{
                    width: `${(100 / steps.length) * (isCompleted || isCurrent ? 1 : 0)}%`,
                  }}
                />
              );
            }

            const prevCompleted =
              completedSteps.has(stepNumber - 1) || stepNumber - 1 === currentStep;

            return (
              <div
                key={stepNumber}
                className={`absolute top-0 h-full transition-all duration-500 ease-out ${
                  (isCompleted || isCurrent) && prevCompleted
                    ? "bg-primary"
                    : "bg-gray-100 dark:bg-gray-800"
                }`}
                style={{
                  left: `${(100 / steps.length) * (stepNumber - 1)}%`,
                  width: `${
                    (100 / steps.length) *
                    ((isCompleted || isCurrent) && prevCompleted ? 1 : 0)
                  }%`,
                }}
              />
            );
          })}

          {currentStep < steps.length && (
            <div
              className="absolute top-0 h-full bg-primary/30 transition-all duration-500 ease-out"
              style={{
                left: `${(100 / steps.length) * (currentStep - 1)}%`,
                width: `${
                  (100 / steps.length) *
                  ((progress % (100 / steps.length)) / (100 / steps.length))
                }%`,
              }}
            />
          )}
        </div>

        <div className="flex justify-between -mt-px">
          {steps.map((step, index) => {
            const stepNumber = index + 1;
            const isCompleted = completedSteps.has(stepNumber);
            const isCurrent = stepNumber === currentStep;

            return (
              <div
                key={step.id}
                className="flex flex-col items-center relative z-10"
                style={{ width: `${100 / steps.length}%` }}
              >
                <div
                  className={`relative flex items-center justify-center w-10 h-10 rounded-full border-3 transition-all duration-300 mx-auto ${
                    isCompleted
                      ? "bg-primary border-primary text-primary-foreground shadow-lg shadow-primary/25"
                      : isCurrent
                        ? "bg-background border-primary text-primary ring-4 ring-primary/20"
                        : "bg-background border-gray-200 dark:border-gray-700 text-gray-400 dark:text-gray-500 hover:border-primary/50 hover:text-primary transition-colors"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <span className="text-sm font-semibold">{stepNumber}</span>
                  )}
                </div>
                <div className="mt-2 text-center w-full px-1">
                  <p
                    className={`text-sm font-medium transition-colors ${
                      isCurrent || isCompleted ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {step.title}
                  </p>
                  <p className="text-xs text-muted-foreground">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-6 animate-fade-in" data-step="1">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <User className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-semibold">{t.wizard.step1.heading}</h3>
          <p className="text-sm text-muted-foreground">{t.wizard.step1.subheading}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="customerName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t.wizard.step1.customerName}</FormLabel>
              <FormControl>
                <Input
                  placeholder={t.wizard.step1.customerNamePlaceholder}
                  {...field}
                  className="transition-colors"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="companyName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t.wizard.step1.companyName}</FormLabel>
              <FormControl>
                <Input
                  placeholder={t.wizard.step1.companyNamePlaceholder}
                  {...field}
                  className="transition-colors"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="contactInfo"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t.wizard.step1.contactInfo}</FormLabel>
              <FormControl>
                <Input
                  placeholder={t.wizard.step1.contactInfoPlaceholder}
                  {...field}
                  className="transition-colors"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="serviceDate"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t.wizard.step1.serviceDate}</FormLabel>
              <FormControl>
                <Input type="date" {...field} className="transition-colors" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={form.control}
        name="serviceType"
        render={() => (
          <FormItem>
            <FormLabel>{t.wizard.step1.serviceType}</FormLabel>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SERVICE_TYPE_IDS.map((serviceId) => (
                <FormField
                  key={serviceId}
                  control={form.control}
                  name="serviceType"
                  render={({ field }) => {
                    const isChecked = field.value?.includes(serviceId);
                    return (
                      <label
                        className={`relative flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                          isChecked
                            ? "border-primary bg-primary/5"
                            : "border-gray-200 dark:border-gray-700 hover:border-primary/50"
                        }`}
                      >
                        <Checkbox
                          checked={isChecked}
                          onCheckedChange={(checked) => {
                            field.onChange(
                              checked
                                ? [...(field.value || []), serviceId]
                                : (field.value || []).filter((v) => v !== serviceId)
                            );
                          }}
                          className="mr-3 mt-0.5"
                        />
                        <span className="font-medium text-sm">
                          {t.wizard.step1.serviceTypes[serviceId]}
                        </span>
                      </label>
                    );
                  }}
                />
              ))}
            </div>
            <FormMessage className="mt-2" />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="serviceTypeOther"
        render={({ field }) => (
          <FormItem>
            <FormLabel>{t.wizard.step1.serviceTypeOther}</FormLabel>
            <FormControl>
              <Input
                placeholder={t.wizard.step1.serviceTypeOtherPlaceholder}
                {...field}
                className="transition-colors"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6 animate-fade-in" data-step="2">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Star className="w-5 h-5 text-primary fill-current" />
        </div>
        <div>
          <h3 className="text-xl font-semibold">{t.wizard.step2.heading}</h3>
          <p className="text-sm text-muted-foreground">{t.wizard.step2.subheading}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {RATING_FIELDS.map((ratingKey) => (
          <div
            key={ratingKey}
            className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700"
          >
            <RatingField name={ratingKey} label={t.ratings[ratingKey].label} />
          </div>
        ))}
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6 animate-fade-in" data-step="3">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <MessageSquare className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-semibold">{t.wizard.step3.heading}</h3>
          <p className="text-sm text-muted-foreground">{t.wizard.step3.subheading}</p>
        </div>
      </div>

      <div className="space-y-5">
        <TextareaField
          name="mostLiked"
          label={t.openEnded.mostLiked}
          placeholder={t.wizard.step3.placeholders.mostLiked}
          rows={3}
        />
        <TextareaField
          name="overallExperience"
          label={t.openEnded.overallExperience}
          placeholder={t.wizard.step3.placeholders.overallExperience}
          rows={3}
        />
        <TextareaField
          name="expectationsMet"
          label={t.openEnded.expectationsMet}
          placeholder={t.wizard.step3.placeholders.expectationsMet}
          rows={3}
        />
        <TextareaField
          name="improvementAreas"
          label={t.openEnded.improvementAreas}
          placeholder={t.wizard.step3.placeholders.improvementAreas}
          rows={3}
        />
        <TextareaField
          name="issuesExperienced"
          label={t.openEnded.issuesExperienced}
          placeholder={t.wizard.step3.placeholders.issuesExperienced}
          rows={3}
        />
        <TextareaField
          name="wouldRecommend"
          label={t.openEnded.wouldRecommend}
          placeholder={t.wizard.step3.placeholders.wouldRecommend}
          rows={3}
        />
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6 animate-fade-in" data-step="4">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Target className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-semibold">{t.wizard.step4.heading}</h3>
          <p className="text-sm text-muted-foreground">{t.wizard.step4.subheading}</p>
        </div>
      </div>

      <div className="space-y-5">
        <TextareaField
          name="additionalServices"
          label={t.openEnded.additionalServices}
          placeholder={t.wizard.step4.placeholders.additionalServices}
          rows={3}
        />
        <TextareaField
          name="futureExpectations"
          label={t.openEnded.futureExpectations}
          placeholder={t.wizard.step4.placeholders.futureExpectations}
          rows={3}
        />
        <TextareaField
          name="serviceQualityRecommendations"
          label={t.openEnded.serviceQualityRecommendations}
          placeholder={t.wizard.step4.placeholders.serviceQualityRecommendations}
          rows={3}
        />
      </div>

      <div className="border-t pt-6 mt-6 space-y-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary" />
          </div>
          <h4 className="font-semibold">{t.wizard.step4.followUpTitle}</h4>
        </div>

        <FormField
          control={form.control}
          name="followUpRequested"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  className="mt-0.5"
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel className="font-medium">
                  {t.wizard.step4.followUpLabel}
                </FormLabel>
                <p className="text-sm text-muted-foreground">
                  {t.wizard.step4.followUpDescription}
                </p>
              </div>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="preferredContactMethod"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t.wizard.step4.preferredContactLabel}</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="transition-colors">
                    <SelectValue placeholder={t.wizard.step4.preferredContactPlaceholder} />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {CONTACT_METHOD_VALUES.map((method) => (
                    <SelectItem
                      key={method}
                      value={method}
                      className="flex items-center gap-2"
                    >
                      {method === "email" && <Mail className="w-4 h-4" />}
                      {method === "phone" && <Phone className="w-4 h-4" />}
                      {t.wizard.step4.contactMethods[method]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="preferredContactOther"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t.wizard.step4.preferredContactOtherLabel}</FormLabel>
              <FormControl>
                <Input
                  placeholder={t.wizard.step4.preferredContactOtherPlaceholder}
                  {...field}
                  className="transition-colors"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return renderStep1();
      case 2:
        return renderStep2();
      case 3:
        return renderStep3();
      case 4:
        return renderStep4();
      default:
        return renderStep1();
    }
  };

  if (showSuccess) {
    return (
      <div className="w-full max-w-4xl mx-auto">
        <Card className="shadow-xl border-gray-100 dark:border-gray-800 overflow-hidden">
          <CardContent className="p-6 md:p-8">
            <SuccessScreen />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/80 mb-4">
          <MessageSquare className="w-8 h-8 text-primary-foreground" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight">{t.wizard.title}</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          {t.wizard.subtitle}
        </p>
      </div>

      <Card className="shadow-xl border-gray-100 dark:border-gray-800 overflow-hidden">
        <CardContent className="p-6 md:p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <StepIndicator />

              <div className="min-h-[350px] transition-all duration-300 ease-out">
                {renderCurrentStep()}
              </div>

              <div className="flex justify-between items-center pt-6 border-t mt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className="gap-2 px-6 py-2.5 transition-all duration-200 hover:shadow-md"
                >
                  <ChevronLeft className="w-4 h-4" />
                  {t.wizard.nav.back}
                </Button>

                <div className="flex gap-3">
                  {currentStep < steps.length ? (
                    <Button
                      type="button"
                      onClick={nextStep}
                      disabled={form.formState.isSubmitting}
                      className="gap-2 px-8 py-2.5 text-lg transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
                    >
                      {t.wizard.nav.next}
                      <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      className="gap-2 px-8 py-2.5 text-lg bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
                      disabled={form.formState.isSubmitting}
                    >
                      {form.formState.isSubmitting ? (
                        <>
                          <svg
                            className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                          </svg>
                          {t.wizard.nav.submitting}
                        </>
                      ) : (
                        <>
                          {t.wizard.nav.submit}
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </div>

              <div className="text-center text-sm text-muted-foreground flex items-center justify-center gap-2">
                <span>
                  {t.wizard.nav.stepCounter
                    .replace("{current}", String(currentStep))
                    .replace("{total}", String(steps.length))}
                </span>
                <div className="w-24 h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-500 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="font-medium text-primary">{Math.round(progress)}%</span>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="text-center mt-6 text-sm text-muted-foreground">
        <p>{t.wizard.nav.footerNote}</p>
      </div>
    </div>
  );
}
