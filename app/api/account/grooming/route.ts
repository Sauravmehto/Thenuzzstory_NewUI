import { NextResponse, type NextRequest } from "next/server";
import { accountGroomingSlots } from "@/lib/grooming/account-slots";
import { accountError, authAvailable, sessionUser } from "@/lib/server/auth";
import { listBookings } from "@/lib/server/grooming-bookings";
import { groomingStore } from "@/lib/server/grooming-store";

export const dynamic = "force-dynamic";

/** The signed-in customer's upcoming grooming appointments, soonest first. */
export async function GET(req: NextRequest) {
  const user = authAvailable() ? await sessionUser(req) : null;
  if (!user) return accountError(401, { code: "unauthorized", message: "Sign in to see your grooming bookings." });
  const slots = accountGroomingSlots(await listBookings(await groomingStore()), user.id);
  return NextResponse.json({ ok: true, slots }, { headers: { "Cache-Control": "no-store" } });
}
