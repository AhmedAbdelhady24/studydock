import { NextResponse } from "next/server";
import { getFdeMetadata } from "@/lib/learning-metadata";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = getFdeMetadata();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Unable to load FDE elective metadata", error);
    return NextResponse.json(
      { error: "Unable to load FDE elective metadata." },
      { status: 500 }
    );
  }
}
