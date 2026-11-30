import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const coffeeFeedbackSchema = z.object({
  branch: z.string().min(1).default("dembel"),
  customerName: z.string().optional(),
  contactInfo: z.string().optional(),
  overallExperience: z.enum(["loved_it", "good", "okay", "needs_improvement"]),
  visitPurpose: z.enum(["quick_takeaway", "work_study", "meeting", "meal_snack"]),
  orderedItems: z
    .array(
      z.enum(["espresso_specialty", "jebena_tea", "iced_smoothies", "pastries_food"])
    )
    .min(1, "Please select at least one item"),
  tasteQuality: z.number().int().min(1).max(5),
  serviceSpeed: z.number().int().min(1).max(5),
  staffFriendliness: z.number().int().min(1).max(5),
  seatingCleanliness: z.number().int().min(1).max(5),
  wifiAmbiance: z.number().int().min(1).max(5),
  npsScore: z.number().int().min(0).max(10),
  discoverySource: z.enum([
    "walked_by",
    "social_media",
    "google_maps",
    "word_of_mouth",
  ]),
  improvementSuggestion: z.string().optional(),
});

async function withRetry<T>(operation: () => Promise<T>, maxRetries = 3): Promise<T> {
  let lastError: Error;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error as Error;
      if (
        attempt < maxRetries &&
        (lastError.message.includes("Can't reach database server") ||
          lastError.message.includes("Connection terminated") ||
          lastError.message.includes("Connection refused"))
      ) {
        await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
        continue;
      }
      throw lastError;
    }
  }

  throw lastError!;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = coffeeFeedbackSchema.parse(body);

    const created = await withRetry(() =>
      prisma.coffeeFeedback.create({
        data: {
          branch: validated.branch,
          customerName: validated.customerName?.trim() || null,
          contactInfo: validated.contactInfo?.trim() || null,
          overallExperience: validated.overallExperience,
          visitPurpose: validated.visitPurpose,
          orderedItems: validated.orderedItems,
          tasteQuality: validated.tasteQuality,
          serviceSpeed: validated.serviceSpeed,
          staffFriendliness: validated.staffFriendliness,
          seatingCleanliness: validated.seatingCleanliness,
          wifiAmbiance: validated.wifiAmbiance,
          npsScore: validated.npsScore,
          discoverySource: validated.discoverySource,
          improvementSuggestion: validated.improvementSuggestion?.trim() || null,
        },
      })
    );

    return NextResponse.json(
      {
        message: "Coffee feedback submitted successfully",
        id: created.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Coffee feedback submission error:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: error.issues,
        },
        { status: 400 }
      );
    }

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const coffeeFeedback = await withRetry(() =>
      prisma.coffeeFeedback.findMany({
        orderBy: { createdAt: "desc" },
      })
    );

    return NextResponse.json({ coffeeFeedback });
  } catch (error) {
    console.error("Error fetching coffee feedback:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
