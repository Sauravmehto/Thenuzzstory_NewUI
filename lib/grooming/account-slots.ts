import { formatRupees } from "./money";
import type { BookingStatus, GroomingBooking } from "./types";

/** What the account menu and the grooming page may show. No phone, token, or notes. */
export interface AccountGroomingSlot {
  bookingId: string;
  petName: string;
  breedName: string;
  serviceName: string;
  /** Rupee estimate, or "Custom quote" when the booking has no price. */
  estimateText: string;
  date: string;
  start: string;
  status: Extract<BookingStatus, "pending_confirmation" | "confirmed">;
}

const UPCOMING = new Set<BookingStatus>(["pending_confirmation", "confirmed"]);
const MAX_SLOTS = 3;

/**
 * Upcoming appointments for one signed-in customer, soonest first.
 * Bookings with no user id (older saves) stay hidden from every account.
 */
export function accountGroomingSlots(bookings: readonly GroomingBooking[], userId: string): AccountGroomingSlot[] {
  return bookings
    .filter((b): b is GroomingBooking & { status: AccountGroomingSlot["status"] } => b.userId === userId && UPCOMING.has(b.status))
    .sort(
      (a, b) =>
        a.appointment.date.localeCompare(b.appointment.date) ||
        a.appointment.start.localeCompare(b.appointment.start) ||
        a.bookingId.localeCompare(b.bookingId),
    )
    .slice(0, MAX_SLOTS)
    .map((b) => ({
      bookingId: b.bookingId,
      petName: b.pet.name,
      breedName: b.pet.breedOther || b.pet.breedName,
      serviceName: b.estimate?.lines.map((line) => line.name).join(" + ") || "Grooming",
      estimateText: b.estimate ? `${formatRupees(b.estimate.totalCents)} (final price confirmed with you)` : "Custom quote",
      date: b.appointment.date,
      start: b.appointment.start,
      status: b.status,
    }));
}
