import { RatingDistributionItem, TimelinePoint } from "./types";

export interface CoffeeFeedback {
  id: string;
  branch: string;
  customerName?: string | null;
  contactInfo?: string | null;
  overallExperience: "loved_it" | "good" | "okay" | "needs_improvement";
  visitPurpose: "quick_takeaway" | "work_study" | "meeting" | "meal_snack";
  orderedItems: string[];
  tasteQuality: number;
  serviceSpeed: number;
  staffFriendliness: number;
  seatingCleanliness: number;
  wifiAmbiance: number;
  npsScore: number;
  discoverySource: "walked_by" | "social_media" | "google_maps" | "word_of_mouth";
  improvementSuggestion?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CoffeeFilters {
  search: string;
  overallExperience: string;
  visitPurpose: string;
  orderedItem: string;
  discoverySource: string;
  dateFrom: string;
  dateTo: string;
}

export type CoffeeRatingKey =
  | "tasteQuality"
  | "serviceSpeed"
  | "staffFriendliness"
  | "seatingCleanliness"
  | "wifiAmbiance";

export const COFFEE_EXPERIENCE_KEYS = [
  "loved_it",
  "good",
  "okay",
  "needs_improvement",
] as const;

export const COFFEE_PURPOSE_KEYS = [
  "quick_takeaway",
  "work_study",
  "meeting",
  "meal_snack",
] as const;

export const COFFEE_ITEM_KEYS = [
  "espresso_specialty",
  "jebena_tea",
  "iced_smoothies",
  "pastries_food",
] as const;

export const COFFEE_RATING_KEYS: CoffeeRatingKey[] = [
  "tasteQuality",
  "serviceSpeed",
  "staffFriendliness",
  "seatingCleanliness",
  "wifiAmbiance",
];

export const COFFEE_DISCOVERY_KEYS = [
  "walked_by",
  "social_media",
  "google_maps",
  "word_of_mouth",
] as const;

export type CoffeeQuestionId =
  | "overallExperience"
  | "visitPurpose"
  | "orderedItems"
  | CoffeeRatingKey
  | "npsScore"
  | "discoverySource"
  | "improvementSuggestion";

export const COFFEE_QUESTION_IDS: CoffeeQuestionId[] = [
  "overallExperience",
  "visitPurpose",
  "orderedItems",
  ...COFFEE_RATING_KEYS,
  "npsScore",
  "discoverySource",
  "improvementSuggestion",
];

export function computeCoffeeRatingStats(
  feedbacks: CoffeeFeedback[],
  key: CoffeeRatingKey,
  label: string
) {
  const counts: Record<1 | 2 | 3 | 4 | 5, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let sum = 0;
  let count = 0;

  for (const fb of feedbacks) {
    const val = fb[key];
    if (typeof val === "number" && val >= 1 && val <= 5) {
      const r = Math.round(val) as 1 | 2 | 3 | 4 | 5;
      counts[r] += 1;
      sum += val;
      count += 1;
    }
  }

  const distribution: RatingDistributionItem[] = ([1, 2, 3, 4, 5] as const).map(
    (rating) => ({
      rating,
      count: counts[rating],
      percentage: count > 0 ? (counts[rating] / count) * 100 : 0,
    })
  );

  return {
    key,
    label,
    shortLabel: label,
    count,
    average: count > 0 ? sum / count : 0,
    distribution,
    topTwoShare: count > 0 ? ((counts[4] + counts[5]) / count) * 100 : 0,
  };
}

export function computeCoffeeNps(feedbacks: CoffeeFeedback[]) {
  const total = feedbacks.length;
  const counts = Array.from({ length: 11 }, (_, score) => ({
    score,
    count: feedbacks.filter((fb) => fb.npsScore === score).length,
  }));

  const promoters = feedbacks.filter((fb) => fb.npsScore >= 9).length;
  const passives = feedbacks.filter((fb) => fb.npsScore >= 7 && fb.npsScore <= 8).length;
  const detractors = feedbacks.filter((fb) => fb.npsScore <= 6).length;
  const avgScore =
    total > 0 ? feedbacks.reduce((acc, fb) => acc + fb.npsScore, 0) / total : 0;

  const promoterPct = total > 0 ? (promoters / total) * 100 : 0;
  const detractorPct = total > 0 ? (detractors / total) * 100 : 0;
  const nps = total > 0 ? Math.round(promoterPct - detractorPct) : 0;

  return {
    total,
    nps,
    avgScore,
    promoters,
    passives,
    detractors,
    promoterPct,
    passivePct: total > 0 ? (passives / total) * 100 : 0,
    detractorPct,
    counts,
  };
}

export function computeCoffeeTimeline(feedbacks: CoffeeFeedback[]): TimelinePoint[] {
  if (feedbacks.length === 0) return [];
  const sorted = [...feedbacks].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );

  const buckets = new Map<string, { label: string; count: number; satSum: number }>();

  for (const fb of sorted) {
    const dt = new Date(fb.createdAt);
    const dateKey = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(
      dt.getDate()
    ).padStart(2, "0")}`;
    const label = dt.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    const avg5 =
      (fb.tasteQuality +
        fb.serviceSpeed +
        fb.staffFriendliness +
        fb.seatingCleanliness +
        fb.wifiAmbiance) /
      5;

    const existing = buckets.get(dateKey) ?? { label, count: 0, satSum: 0 };
    existing.count += 1;
    existing.satSum += avg5;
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

export function exportCoffeeFeedbacksToCsv(feedbacks: CoffeeFeedback[]): void {
  const headers = [
    "ID",
    "Submitted At",
    "Branch",
    "Customer Name",
    "Contact Info",
    "Q1 Overall Experience",
    "Q2 Visit Purpose",
    "Q3 Ordered Items",
    "Q4 Taste & Quality",
    "Q4 Speed of Service",
    "Q4 Staff Friendliness",
    "Q4 Seating & Cleanliness",
    "Q4 Wi-Fi & Ambiance",
    "Q5 NPS Score (0-10)",
    "Q6 Discovery Source",
    "Q7 Improvement Suggestion",
  ];

  const rows = feedbacks.map((fb) => [
    fb.id,
    fb.createdAt,
    fb.branch,
    fb.customerName ?? "",
    fb.contactInfo ?? "",
    fb.overallExperience,
    fb.visitPurpose,
    (fb.orderedItems || []).join("; "),
    fb.tasteQuality,
    fb.serviceSpeed,
    fb.staffFriendliness,
    fb.seatingCleanliness,
    fb.wifiAmbiance,
    fb.npsScore,
    fb.discoverySource,
    fb.improvementSuggestion ?? "",
  ]);

  const csvContent =
    [headers, ...rows].map((row) => row.map(escapeCsvCell).join(",")).join("\r\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute(
    "download",
    `nelliys-coffee-dembel-feedback-${new Date().toISOString().slice(0, 10)}.csv`
  );
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
