const BOOKINGS_KEY_PREFIX = "flyaway_booking_ids_";

function storageKey(userId: number): string {
  return `${BOOKINGS_KEY_PREFIX}${userId}`;
}

export function getBookingIds(userId: number): number[] {
  try {
    const raw = localStorage.getItem(storageKey(userId));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id) => typeof id === "number")
      : [];
  } catch {
    return [];
  }
}

export function addBookingId(userId: number, id: number): void {
  const ids = getBookingIds(userId);
  if (!ids.includes(id)) {
    localStorage.setItem(storageKey(userId), JSON.stringify([...ids, id]));
  }
}
