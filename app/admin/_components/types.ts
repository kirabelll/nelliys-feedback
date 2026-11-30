export interface ServiceFeedback {
  id: string;
  customerName?: string | null;
  companyName?: string | null;
  contactInfo?: string | null;
  serviceDate: string;
  serviceType: string[];
  serviceTypeOther?: string | null;

  // Service Quality Ratings (1-5)
  easeOfOrdering: number;
  orderProcessingAccuracy: number;
  orderChannelKnowledge: number;
  serviceTimeliness: number;
  orderAccuracy: number;
  productQuality: number;
  quantityAccuracy: number;
  staffProfessionalism: number;
  responsiveness: number;
  overallSatisfaction: number;
  priceCompetitiveness: number;
  stockAvailability: number;
  technicalInstruction: number;

  // Open-ended responses
  mostLiked?: string | null;
  overallExperience?: string | null;
  expectationsMet?: string | null;
  improvementAreas?: string | null;
  issuesExperienced?: string | null;
  wouldRecommend?: string | null;

  // Future expectations
  additionalServices?: string | null;
  futureExpectations?: string | null;
  serviceQualityRecommendations?: string | null;

  // Follow-up
  followUpRequested: boolean;
  preferredContactMethod?: string | null;
  preferredContactOther?: string | null;

  submissionDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface Filters {
  search: string;
  serviceType: string;
  followUp: string;
  dateFrom: string;
  dateTo: string;
  overallSatisfaction: string;
}

export type AdminTab = "summary" | "question" | "individual" | "responses";

export type RatingFieldKey =
  | "easeOfOrdering"
  | "orderProcessingAccuracy"
  | "orderChannelKnowledge"
  | "serviceTimeliness"
  | "orderAccuracy"
  | "productQuality"
  | "quantityAccuracy"
  | "staffProfessionalism"
  | "responsiveness"
  | "overallSatisfaction"
  | "priceCompetitiveness"
  | "stockAvailability"
  | "technicalInstruction";

export type TextFieldKey =
  | "mostLiked"
  | "overallExperience"
  | "expectationsMet"
  | "improvementAreas"
  | "issuesExperienced"
  | "wouldRecommend"
  | "additionalServices"
  | "futureExpectations"
  | "serviceQualityRecommendations";

export type QuestionKind = "categorical" | "rating" | "text" | "boolean";

export interface QuestionDefinition {
  id: string;
  label: string;
  shortLabel: string;
  section: "Customer & Service" | "Quality Ratings" | "Your Feedback" | "Future Expectations" | "Follow-Up";
  kind: QuestionKind;
  fieldKey: keyof ServiceFeedback;
}

export const SERVICE_TYPE_OPTIONS = [
  { value: "fuel-delivery", label: "Fuel Delivery" },
  { value: "lubricant-supply", label: "Lubricant Supply" },
  { value: "technical-support", label: "Technical Support" },
  { value: "other", label: "Other" },
] as const;

export const CONTACT_METHOD_OPTIONS = [
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone" },
  { value: "other", label: "Other" },
] as const;

export const RATING_QUESTIONS: Array<{
  key: RatingFieldKey;
  label: string;
  shortLabel: string;
}> = [
  { key: "overallSatisfaction", label: "Overall satisfaction", shortLabel: "Overall Satisfaction" },
  { key: "easeOfOrdering", label: "Ease of placing an order", shortLabel: "Ease of Ordering" },
  { key: "orderProcessingAccuracy", label: "Processes orders accurately", shortLabel: "Order Processing" },
  { key: "orderChannelKnowledge", label: "Order channel is well known", shortLabel: "Order Channel" },
  { key: "serviceTimeliness", label: "Timeliness of service delivery", shortLabel: "Timeliness" },
  { key: "orderAccuracy", label: "Accuracy of order fulfillment", shortLabel: "Fulfillment Accuracy" },
  { key: "productQuality", label: "Quality of products received", shortLabel: "Product Quality" },
  { key: "quantityAccuracy", label: "Delivered quantities match invoiced", shortLabel: "Quantity Accuracy" },
  { key: "staffProfessionalism", label: "Professionalism & courtesy of staff", shortLabel: "Staff Professionalism" },
  { key: "responsiveness", label: "Responsiveness to inquiries", shortLabel: "Responsiveness" },
  { key: "priceCompetitiveness", label: "Price competitiveness", shortLabel: "Price Competitiveness" },
  { key: "stockAvailability", label: "Stock availability", shortLabel: "Stock Availability" },
  { key: "technicalInstruction", label: "Technical instruction provided", shortLabel: "Technical Instruction" },
];

export const TEXT_QUESTIONS: Array<{
  key: TextFieldKey;
  label: string;
  section: "Your Feedback" | "Future Expectations";
  tone: "positive" | "neutral" | "warning" | "danger" | "info";
}> = [
  {
    key: "mostLiked",
    label: "What did you like most about our service?",
    section: "Your Feedback",
    tone: "positive",
  },
  {
    key: "overallExperience",
    label: "How would you describe your overall experience?",
    section: "Your Feedback",
    tone: "info",
  },
  {
    key: "expectationsMet",
    label: "Did our product/service meet your expectations?",
    section: "Your Feedback",
    tone: "neutral",
  },
  {
    key: "improvementAreas",
    label: "What areas do you think need improvement?",
    section: "Your Feedback",
    tone: "warning",
  },
  {
    key: "issuesExperienced",
    label: "Have you experienced any issues? If yes, please describe.",
    section: "Your Feedback",
    tone: "danger",
  },
  {
    key: "wouldRecommend",
    label: "Would you recommend our services to others? Why or why not?",
    section: "Your Feedback",
    tone: "info",
  },
  {
    key: "additionalServices",
    label: "What additional services or products would you like us to provide?",
    section: "Future Expectations",
    tone: "neutral",
  },
  {
    key: "futureExpectations",
    label: "How can we better meet your expectations in the future?",
    section: "Future Expectations",
    tone: "neutral",
  },
  {
    key: "serviceQualityRecommendations",
    label: "What do you recommend to increase service quality?",
    section: "Future Expectations",
    tone: "neutral",
  },
];

export const ALL_QUESTIONS: QuestionDefinition[] = [
  {
    id: "serviceType",
    label: "Type of Service Used",
    shortLabel: "Service Type",
    section: "Customer & Service",
    kind: "categorical",
    fieldKey: "serviceType",
  },
  ...RATING_QUESTIONS.map((q) => ({
    id: q.key,
    label: q.label,
    shortLabel: q.shortLabel,
    section: "Quality Ratings" as const,
    kind: "rating" as const,
    fieldKey: q.key as keyof ServiceFeedback,
  })),
  ...TEXT_QUESTIONS.map((q) => ({
    id: q.key,
    label: q.label,
    shortLabel: q.label,
    section: q.section,
    kind: "text" as const,
    fieldKey: q.key as keyof ServiceFeedback,
  })),
  {
    id: "followUpRequested",
    label: "Would you like us to follow up regarding your feedback?",
    shortLabel: "Follow-up Requested",
    section: "Follow-Up",
    kind: "boolean",
    fieldKey: "followUpRequested",
  },
  {
    id: "preferredContactMethod",
    label: "Preferred contact method",
    shortLabel: "Preferred Contact Method",
    section: "Follow-Up",
    kind: "categorical",
    fieldKey: "preferredContactMethod",
  },
];

export function formatServiceTypeLabel(value: string): string {
  return SERVICE_TYPE_OPTIONS.find((opt) => opt.value === value)?.label || value;
}

export function formatContactMethodLabel(value?: string | null): string {
  if (!value) return "Not specified";
  return CONTACT_METHOD_OPTIONS.find((opt) => opt.value === value)?.label || value;
}

export function formatDateTime(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatShortDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export interface RatingDistributionItem {
  rating: 1 | 2 | 3 | 4 | 5;
  count: number;
  percentage: number;
}

export interface RatingStats {
  key: RatingFieldKey;
  label: string;
  shortLabel: string;
  count: number;
  average: number;
  distribution: RatingDistributionItem[];
  topTwoShare: number; // % of 4 or 5 ratings
}

export function computeRatingStats(
  feedbacks: ServiceFeedback[],
  key: RatingFieldKey,
  label: string,
  shortLabel: string
): RatingStats {
  const counts: Record<1 | 2 | 3 | 4 | 5, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let sum = 0;
  let validCount = 0;

  for (const fb of feedbacks) {
    const val = fb[key];
    if (typeof val === "number" && val >= 1 && val <= 5) {
      const rounded = Math.round(val) as 1 | 2 | 3 | 4 | 5;
      counts[rounded] += 1;
      sum += val;
      validCount += 1;
    }
  }

  const distribution: RatingDistributionItem[] = ([1, 2, 3, 4, 5] as const).map((rating) => ({
    rating,
    count: counts[rating],
    percentage: validCount > 0 ? (counts[rating] / validCount) * 100 : 0,
  }));

  const topTwoCount = counts[4] + counts[5];

  return {
    key,
    label,
    shortLabel,
    count: validCount,
    average: validCount > 0 ? sum / validCount : 0,
    distribution,
    topTwoShare: validCount > 0 ? (topTwoCount / validCount) * 100 : 0,
  };
}

export interface CategoryBucket {
  key: string;
  label: string;
  count: number;
  percentage: number;
  color: string;
}

const PALETTE = [
  "#6366f1", // indigo
  "#0ea5e9", // sky
  "#10b981", // emerald
  "#f59e0b", // amber
  "#ec4899", // pink
  "#8b5cf6", // violet
];

export function computeServiceTypeStats(feedbacks: ServiceFeedback[]): CategoryBucket[] {
  const total = feedbacks.length;
  const counts = new Map<string, number>();

  for (const opt of SERVICE_TYPE_OPTIONS) {
    counts.set(opt.value, 0);
  }

  for (const fb of feedbacks) {
    for (const type of fb.serviceType || []) {
      counts.set(type, (counts.get(type) ?? 0) + 1);
    }
  }

  return Array.from(counts.entries())
    .map(([key, count], idx) => ({
      key,
      label: formatServiceTypeLabel(key),
      count,
      percentage: total > 0 ? (count / total) * 100 : 0,
      color: PALETTE[idx % PALETTE.length],
    }))
    .sort((a, b) => b.count - a.count);
}

export function computeFollowUpStats(feedbacks: ServiceFeedback[]): CategoryBucket[] {
  const total = feedbacks.length;
  const yesCount = feedbacks.filter((f) => f.followUpRequested).length;
  const noCount = total - yesCount;

  return [
    {
      key: "yes",
      label: "Follow-up Requested",
      count: yesCount,
      percentage: total > 0 ? (yesCount / total) * 100 : 0,
      color: "#6366f1",
    },
    {
      key: "no",
      label: "No Follow-up Needed",
      count: noCount,
      percentage: total > 0 ? (noCount / total) * 100 : 0,
      color: "#cbd5e1",
    },
  ];
}

export function computeContactMethodStats(feedbacks: ServiceFeedback[]): CategoryBucket[] {
  const relevant = feedbacks.filter((f) => f.followUpRequested || f.preferredContactMethod);
  const total = relevant.length;
  const counts = new Map<string, number>();

  for (const fb of relevant) {
    const method = fb.preferredContactMethod || "unspecified";
    counts.set(method, (counts.get(method) ?? 0) + 1);
  }

  const colorMap: Record<string, string> = {
    email: "#6366f1",
    phone: "#10b981",
    other: "#f59e0b",
    unspecified: "#94a3b8",
  };

  return Array.from(counts.entries())
    .map(([key, count], idx) => ({
      key,
      label: key === "unspecified" ? "Not specified" : formatContactMethodLabel(key),
      count,
      percentage: total > 0 ? (count / total) * 100 : 0,
      color: colorMap[key] || PALETTE[idx % PALETTE.length],
    }))
    .sort((a, b) => b.count - a.count);
}

export interface TimelinePoint {
  dateKey: string;
  label: string;
  count: number;
  avgSatisfaction: number;
}

export function computeTimelineStats(feedbacks: ServiceFeedback[]): TimelinePoint[] {
  if (feedbacks.length === 0) return [];

  const sorted = [...feedbacks].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );

  const first = new Date(sorted[0].createdAt).getTime();
  const last = new Date(sorted[sorted.length - 1].createdAt).getTime();
  const spanDays = (last - first) / (1000 * 60 * 60 * 24);
  const groupByMonth = spanDays > 60;

  const buckets = new Map<string, { label: string; count: number; satSum: number }>();

  for (const fb of sorted) {
    const dt = new Date(fb.createdAt);
    const dateKey = groupByMonth
      ? `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}`
      : `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;

    const label = groupByMonth
      ? dt.toLocaleDateString("en-US", { month: "short", year: "2-digit" })
      : dt.toLocaleDateString("en-US", { month: "short", day: "numeric" });

    const existing = buckets.get(dateKey) ?? { label, count: 0, satSum: 0 };
    existing.count += 1;
    existing.satSum += fb.overallSatisfaction || 0;
    buckets.set(dateKey, existing);
  }

  return Array.from(buckets.entries()).map(([dateKey, val]) => ({
    dateKey,
    label: val.label,
    count: val.count,
    avgSatisfaction: val.count > 0 ? val.satSum / val.count : 0,
  }));
}

function escapeCsvCell(value: unknown): string {
  const str = value === null || value === undefined ? "" : String(value);
  if (str.includes(",") || str.includes('"') || str.includes("\n") || str.includes("\r")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function exportFeedbacksToCsv(feedbacks: ServiceFeedback[]): void {
  const headers = [
    "ID",
    "Submitted At",
    "Customer Name",
    "Company Name",
    "Contact Info",
    "Service Date",
    "Service Types",
    "Service Type Other",
    ...RATING_QUESTIONS.map((q) => q.shortLabel),
    ...TEXT_QUESTIONS.map((q) => q.label),
    "Follow-up Requested",
    "Preferred Contact Method",
    "Preferred Contact Other",
  ];

  const rows = feedbacks.map((fb) => [
    fb.id,
    fb.createdAt,
    fb.customerName ?? "",
    fb.companyName ?? "",
    fb.contactInfo ?? "",
    fb.serviceDate,
    (fb.serviceType || []).map(formatServiceTypeLabel).join("; "),
    fb.serviceTypeOther ?? "",
    ...RATING_QUESTIONS.map((q) => fb[q.key]),
    ...TEXT_QUESTIONS.map((q) => fb[q.key] ?? ""),
    fb.followUpRequested ? "Yes" : "No",
    fb.preferredContactMethod ?? "",
    fb.preferredContactOther ?? "",
  ]);

  const csvContent =
    [headers, ...rows].map((row) => row.map(escapeCsvCell).join(",")).join("\r\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute(
    "download",
    `service-feedback-responses-${new Date().toISOString().slice(0, 10)}.csv`
  );
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
