import { NextRequest, NextResponse } from "next/server";
import { explainTopic } from "@/lib/aiClient";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { topic } = body;

    if (!topic || typeof topic !== "string" || topic.trim().length === 0) {
      return NextResponse.json(
        { error: "Please enter a topic to continue." },
        { status: 400 }
      );
    }

    if (topic.trim().length > 200) {
      return NextResponse.json(
        { error: "Topic is too long. Please keep it under 200 characters." },
        { status: 400 }
      );
    }

    const explanation = await explainTopic(topic.trim());

    return NextResponse.json({ explanation });
  } catch (error) {
    console.error("Error generating explanation:", error);
    return NextResponse.json(
      {
        error:
          "Something went wrong while generating the explanation. Please try again.",
      },
      { status: 500 }
    );
  }
}
