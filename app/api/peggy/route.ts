import { NextRequest, NextResponse } from "next/server";
import { peggyReply } from "@/lib/peggy";
import type { PetProfile } from "@/lib/profile";

export async function POST(req: NextRequest) {
  const body = (await req.json()) as { message?: string; profile?: PetProfile };
  const text = peggyReply(body.message || "", body.profile);
  return NextResponse.json({ text });
}
