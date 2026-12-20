import { NextResponse } from "next/server";
import { getV18ScheduleMetadata } from "@/lib/learning-metadata";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = getV18ScheduleMetadata();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Unable to load v18.1 locked schedule metadata", error);
    return NextResponse.json(
      { error: "Unable to load v18.1 locked schedule metadata." },
      { status: 500 }
    );
  }
}
