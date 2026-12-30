import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

export async function POST() {
  // === NOTE: === expire: 0 drops the cache at once, so a publish shows on the next visit
  revalidateTag("prismic", { expire: 0 });

  return NextResponse.json({ revalidated: true, now: Date.now() });
}
