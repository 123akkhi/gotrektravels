"use client";

/**
 * Frontend-only persistence — no backend, no database.
 * Bookings and sessions live in localStorage. The admin panel stays in
 * sync across tabs using the native `storage` event (fires in OTHER tabs
 * automatically) plus a custom event (so the SAME tab that writes also
 * re-renders, since `storage` doesn't fire in its tab of origin).
 *
 * Note: the mock auth below stores passwords in plain text in
 * localStorage. That's fine for a local demo / prototype, but do not
 * ship it as-is for real user accounts — swap in a real auth provider
 * before this touches real people's data.
 */

export type BookingStatus = "confirmed" | "pending" | "cancelled";

export type Booking = {
  id: string;
  code: string;
  pilgrim: string;
  expedition: string;
  departs: string;
  guests: string;
  status: BookingStatus;
  amount: number;
  notes?: string;
  createdAt: string;
};

export type Expedition = {
  id: string;
  name: string;
  region: string;
  seats: number;
  filled: number;
  price: number;
};

export type Session = { name: string; email: string };
type StoredUser = Session & { password: string };

const KEYS = {
  bookings: "gotrek_bookings",
  expeditions: "gotrek_expeditions",
  users: "gotrek_users",
  session: "gotrek_session",
} as const;

const seedExpeditions: Expedition[] = [
  { id: "e1", name: "Adi Kailash Yatra", region: "Vyas Valley, Pithoragarh", seats: 20, filled: 17, price: 38000 },
  { id: "e2", name: "Om Parvat Darshan", region: "Dharchula · Nabhidhang", seats: 20, filled: 20, price: 35000 },
  { id: "e3", name: "Kailash Mansarovar", region: "Tibet Border · Lipulekh Pass", seats: 15, filled: 6, price: 250000 },
  { id: "e4", name: "Darma Valley", region: "Kumaon · Panchachuli", seats: 12, filled: 5, price: 25000 },
];

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent("gotrek-storage", { detail: key }));
}

/* ------------------------------- bookings ------------------------------ */

export function getBookings(): Booking[] {
  return read<Booking[]>(KEYS.bookings, []);
}

export function addBooking(input: {
  pilgrim: string;
  expedition: string;
  departs: string;
  guests: string;
  amount: number;
  notes?: string;
}): Booking {
  const bookings = getBookings();
  const code = `GTK-${Math.floor(1000 + Math.random() * 9000)}`;
  const booking: Booking = {
    ...input,
    id: crypto.randomUUID(),
    code,
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  write(KEYS.bookings, [booking, ...bookings]);
  return booking;
}

export function updateBookingStatus(id: string, status: BookingStatus) {
  const bookings = getBookings().map((b) => (b.id === id ? { ...b, status } : b));
  write(KEYS.bookings, bookings);
}

/* ------------------------------ expeditions ----------------------------- */

export function getExpeditions(): Expedition[] {
  return read<Expedition[]>(KEYS.expeditions, seedExpeditions);
}

/* --------------------------- live updates (local) ------------------------ */

export function subscribe(callback: () => void) {
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener("gotrek-storage", handler as EventListener);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener("gotrek-storage", handler as EventListener);
  };
}

/* -------------------------- mock auth (local only) ----------------------- */

export function signUp(name: string, email: string, password: string): Session {
  const users = read<StoredUser[]>(KEYS.users, []);
  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error("An account with that email already exists.");
  }
  write(KEYS.users, [...users, { name, email, password }]);
  const session: Session = { name, email };
  window.localStorage.setItem(KEYS.session, JSON.stringify(session));
  window.dispatchEvent(new CustomEvent("gotrek-storage", { detail: KEYS.session }));
  return session;
}

export function logIn(email: string, password: string): Session {
  const users = read<StoredUser[]>(KEYS.users, []);
  const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!found) throw new Error("Incorrect email or password.");
  const session: Session = { name: found.name, email: found.email };
  window.localStorage.setItem(KEYS.session, JSON.stringify(session));
  window.dispatchEvent(new CustomEvent("gotrek-storage", { detail: KEYS.session }));
  return session;
}

export function logOut() {
  window.localStorage.removeItem(KEYS.session);
  window.dispatchEvent(new CustomEvent("gotrek-storage", { detail: KEYS.session }));
}

export function getSession(): Session | null {
  return read<Session | null>(KEYS.session, null);
}