import { NextResponse } from "next/server";
import { applicationStore } from "@/lib/applicationStore";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const application = applicationStore.get(id);

  if (!application) {
    return NextResponse.json(
      { message: "Application not found." },
      { status: 404 },
    );
  }

  return NextResponse.json(application);
}
