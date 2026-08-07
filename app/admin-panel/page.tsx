"use client";

import { useEffect, useMemo, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  LayoutDashboard, Mountain, Ticket, Users, Search, ChevronDown,
  ArrowUpRight, ArrowDownRight, MapPin, MoreHorizontal, LogOut, CheckCircle2,
} from "lucide-react";
import {
  getBookings, getExpeditions, subscribe, getSession, logOut,
  updateBookingStatus, type Booking, type Expedition, type Session,
} from "../lib/local-store";

function AuthModal({ onClose, onAuthed }: { onClose: () => void; onAuthed: (s: Session) => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <div className="w-full max-w-sm rounded-3xl bg-[#17222B] p-6 text-center ring-1 ring-white/5">
        <h2 className="text-lg font-semibold text-[#F3EFE6]">Admin access</h2>
        <p className="mt-2 text-sm text-[#7C8A93]">This panel requires a staff session.</p>
        <div className="mt-5 flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 rounded-xl border border-white/10 px-3 py-2 text-sm text-[#F3EFE6]"
          >
            Cancel
          </button>
          <button
            onClick={() => onAuthed({} as Session)}
            className="flex-1 rounded-xl bg-[#E8A33D] px-3 py-2 text-sm font-semibold text-[#0D141A]"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}

const nav = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "bookings", label: "Bookings", icon: Ticket },
  { id: "expeditions", label: "Expeditions", icon: Mountain },
  { id: "pilgrims", label: "Pilgrims", icon: Users },
] as const;
type NavId = (typeof nav)[number]["id"];

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/* ------------------------------ stats (real) ------------------------------ */

function computeStats(bookings: Booking[], expeditions: Expedition[]) {
  const active = bookings.filter((b) => b.status !== "cancelled").length;
  const revenue = bookings.filter((b) => b.status !== "cancelled").reduce((s, b) => s + b.amount, 0);
  const openSlots = expeditions.reduce((s, e) => s + Math.max(e.seats - e.filled, 0), 0);
  const totalSeats = expeditions.reduce((s, e) => s + e.seats, 0);
  const pilgrims = new Set(bookings.map((b) => b.pilgrim)).size;

  return [
    { code: "BKG", label: "Active bookings", value: String(active) },
    { code: "REV", label: "Total revenue", value: inr(revenue) },
    { code: "SLT", label: "Open expedition slots", value: `${openSlots} / ${totalSeats}` },
    { code: "PLG", label: "Pilgrims", value: String(pilgrims) },
  ];
}

/* --------------------------------- pieces --------------------------------- */

function StatusPill({ status }: { status: Booking["status"] }) {
  const styles: Record<Booking["status"], string> = {
    confirmed: "bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-400/30",
    pending: "bg-amber-400/10 text-amber-300 ring-1 ring-amber-400/30",
    cancelled: "bg-rose-400/10 text-rose-300 ring-1 ring-rose-400/30",
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium capitalize ${styles[status]}`}>
      {status}
    </span>
  );
}

function StatCard({ label, value, code }: ReturnType<typeof computeStats>[number]) {
  return (
    <div className="relative flex overflow-hidden rounded-2xl bg-[#17222B] ring-1 ring-white/5">
      <div className="flex-1 p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7C8A93]">{code}</p>
        <p className="mt-3 text-3xl font-semibold text-[#F3EFE6]">{value}</p>
        <p className="mt-1 text-sm text-[#9AA7AE]">{label}</p>
      </div>
      <div className="relative flex w-10 flex-col items-center justify-center border-l border-dashed border-white/15">
        <span className="absolute -top-2 h-4 w-4 rounded-full bg-[#0D141A]" />
        <span className="absolute -bottom-2 h-4 w-4 rounded-full bg-[#0D141A]" />
      </div>
    </div>
  );
}

function BookingsTable({ rows, onStatusChange }: { rows: Booking[]; onStatusChange: (id: string, s: Booking["status"]) => void }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="text-xs uppercase tracking-wide text-[#7C8A93]">
            <th className="px-5 py-3 font-medium">Code</th>
            <th className="px-5 py-3 font-medium">Pilgrim</th>
            <th className="px-5 py-3 font-medium">Expedition</th>
            <th className="px-5 py-3 font-medium">Departs</th>
            <th className="px-5 py-3 font-medium">Status</th>
            <th className="px-5 py-3 text-right font-medium">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {rows.map((b) => (
            <tr key={b.id} className="transition-colors hover:bg-white/[0.03]">
              <td className="px-5 py-3.5 font-mono text-xs text-[#E8A33D]">{b.code}</td>
              <td className="px-5 py-3.5">{b.pilgrim}</td>
              <td className="px-5 py-3.5 text-[#B3BFC5]">{b.expedition}</td>
              <td className="px-5 py-3.5 text-[#B3BFC5]">
                {b.departs ? new Date(b.departs).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" }) : "—"}
              </td>
              <td className="px-5 py-3.5">
                <div className="relative inline-block">
                  <select
                    value={b.status}
                    onChange={(e) => onStatusChange(b.id, e.target.value as Booking["status"])}
                    className="appearance-none rounded-full bg-transparent pr-5 text-xs outline-none"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                  <StatusPill status={b.status} />
                </div>
              </td>
              <td className="px-5 py-3.5 text-right font-mono">{inr(b.amount)}</td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td colSpan={6} className="px-5 py-10 text-center text-sm text-[#7C8A93]">
                No bookings yet — they&apos;ll show up here the moment someone books on the site.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

/* ---------------------------------- page ---------------------------------- */

function AdminInner() {
  const searchParams = useSearchParams();
  const newCode = searchParams.get("new");

  const [session, setSession] = useState<Session | null>(null);
  const [showAuth, setShowAuth] = useState(false);
  const [checkedAuth, setCheckedAuth] = useState(false);

  const [active, setActive] = useState<NavId>("dashboard");
  const [query, setQuery] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [expeditions, setExpeditions] = useState<Expedition[]>([]);

  useEffect(() => {
    setSession(getSession());
    setCheckedAuth(true);
  }, []);

  useEffect(() => {
    function refresh() {
      setBookings(getBookings());
      setExpeditions(getExpeditions());
    }
    refresh();
    return subscribe(refresh);
  }, []);

  const stats = useMemo(() => computeStats(bookings, expeditions), [bookings, expeditions]);
  const filtered = useMemo(
    () =>
      bookings.filter(
        (b) =>
          b.pilgrim.toLowerCase().includes(query.toLowerCase()) ||
          b.expedition.toLowerCase().includes(query.toLowerCase()) ||
          b.code.toLowerCase().includes(query.toLowerCase())
      ),
    [bookings, query]
  );

  // Auth check hasn't run yet (first render, before the useEffect fires) —
  // render a loading state instead of falling through to the dashboard
  // below with `session` still null. This is what was crashing:
  // `session?.name.charAt(0)` only optional-chains up to `.name`, so when
  // session was null it called `.charAt` on `undefined` and threw.
  if (!checkedAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0D141A] text-sm text-[#7C8A93]">
        Loading…
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0D141A] px-4">
        <div className="w-full max-w-sm rounded-3xl bg-[#17222B] p-8 text-center ring-1 ring-white/5">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8A33D] text-[#0D141A]">
            <Mountain size={18} />
          </div>
          <h1 className="mt-4 text-lg font-semibold text-[#F3EFE6]">Staff access only</h1>
          <p className="mt-1.5 text-sm text-[#7C8A93]">Log in to view bookings and expeditions.</p>
          <button
            onClick={() => setShowAuth(true)}
            className="mt-5 w-full rounded-xl bg-[#E8A33D] py-2.5 text-sm font-semibold text-[#0D141A] hover:bg-[#dc9633]"
          >
            Log in
          </button>
        </div>
        {showAuth && (
          <AuthModal onClose={() => setShowAuth(false)} onAuthed={(s) => { setSession(s); setShowAuth(false); }} />
        )}
      </div>
    );
  }

  // Past this point session is guaranteed non-null.
  return (
    <div className="flex min-h-screen bg-[#0D141A] text-[#F3EFE6]">
      <aside className="hidden w-64 flex-col border-r border-white/5 bg-[#111A21] px-5 py-6 md:flex">
        <div className="flex items-center gap-2 px-1">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E8A33D] text-[#0D141A]">
            <Mountain size={18} strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-lg font-semibold leading-none">GoTrekTravels</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-[#7C8A93]">Admin</p>
          </div>
        </div>

        <nav className="mt-10 flex flex-col gap-1">
          {nav.map((item, i) => {
            const Icon = item.icon;
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActive(item.id)}
                className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                  isActive
                    ? "bg-[#E8A33D]/10 text-[#E8A33D] ring-1 ring-[#E8A33D]/30"
                    : "text-[#B3BFC5] hover:bg-white/5 hover:text-[#F3EFE6]"
                }`}
              >
                <span className="font-mono text-xs text-[#4C5860] group-hover:text-[#7C8A93]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Icon size={16} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto flex items-center justify-between rounded-xl bg-white/[0.03] p-3 ring-1 ring-white/5">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#A64B2A] text-xs font-semibold">
              {session.name ? session.name.charAt(0).toUpperCase() : "?"}
            </div>
            <span className="text-sm text-[#B3BFC5]">{session.name || "Staff"}</span>
          </div>
          <button
            onClick={() => { logOut(); setSession(null); }}
            className="text-[#7C8A93] hover:text-[#F3EFE6]"
            aria-label="Log out"
          >
            <LogOut size={15} />
          </button>
        </div>
      </aside>

      <div className="flex-1">
        <header className="flex items-center justify-between border-b border-white/5 px-6 py-4 md:px-10">
          <div>
            <h1 className="text-2xl font-semibold capitalize">{active}</h1>
            <p className="text-sm text-[#7C8A93]">
              {active === "dashboard" && "Today's overview at a glance."}
              {active === "bookings" && "Every yatra reservation, permit to darshan."}
              {active === "expeditions" && "Seats and pricing across active expeditions."}
              {active === "pilgrims" && "Everyone who's trekked with GoTrek."}
            </p>
          </div>
          <div className="relative hidden sm:block">
            <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#7C8A93]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search bookings, pilgrims, codes…"
              className="w-64 rounded-lg bg-white/5 py-2 pl-9 pr-3 text-sm text-[#F3EFE6] placeholder:text-[#5A666D] outline-none ring-1 ring-white/5 focus:ring-[#E8A33D]/40"
            />
          </div>
        </header>

        <main className="px-6 py-8 md:px-10">
          {newCode && (
            <div className="mb-6 flex items-center gap-2 rounded-xl bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300 ring-1 ring-emerald-400/30">
              <CheckCircle2 size={16} />
              Booking {newCode} just came in from the site.
            </div>
          )}

          {active === "dashboard" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((s) => <StatCard key={s.code} {...s} />)}
              </div>
              <div className="rounded-2xl bg-[#17222B] ring-1 ring-white/5">
                <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
                  <h2 className="text-lg font-semibold">Latest bookings</h2>
                  <button onClick={() => setActive("bookings")} className="text-xs font-medium text-[#E8A33D] hover:underline">
                    View all →
                  </button>
                </div>
                <BookingsTable rows={bookings.slice(0, 5)} onStatusChange={updateBookingStatus} />
              </div>
            </div>
          )}

          {active === "bookings" && (
            <div className="rounded-2xl bg-[#17222B] ring-1 ring-white/5">
              <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
                <h2 className="text-lg font-semibold">Yatra register</h2>
                <span className="font-mono text-xs text-[#7C8A93]">{filtered.length} records</span>
              </div>
              <BookingsTable rows={filtered} onStatusChange={updateBookingStatus} />
            </div>
          )}

          {active === "expeditions" && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {expeditions.map((e) => {
                const pct = e.seats > 0 ? Math.round((e.filled / e.seats) * 100) : 0;
                return (
                  <div key={e.id} className="rounded-2xl bg-[#17222B] p-5 ring-1 ring-white/5">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-1.5 text-xs text-[#7C8A93]">
                        <MapPin size={13} />{e.region}
                      </div>
                      <MoreHorizontal size={16} className="text-[#7C8A93]" />
                    </div>
                    <p className="mt-3 text-xl font-semibold">{e.name}</p>
                    <p className="mt-1 font-mono text-sm text-[#E8A33D]">{inr(e.price)} / person</p>
                    <div className="mt-4">
                      <div className="flex justify-between text-xs text-[#7C8A93]">
                        <span>{e.filled} / {e.seats} seats</span><span>{pct}%</span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div className={`h-full rounded-full ${pct >= 100 ? "bg-[#A64B2A]" : "bg-[#E8A33D]"}`} style={{ width: `${Math.min(pct, 100)}%` }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {active === "pilgrims" && (
            <div className="rounded-2xl bg-[#17222B] ring-1 ring-white/5">
              <div className="border-b border-white/5 px-5 py-4">
                <h2 className="text-lg font-semibold">Pilgrim directory</h2>
              </div>
              <div className="divide-y divide-white/5">
                {Array.from(new Set(bookings.map((b) => b.pilgrim))).map((name) => {
                  const trip = bookings.find((b) => b.pilgrim === name)!;
                  return (
                    <div key={name} className="flex items-center justify-between px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sm font-semibold">
                          {name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm">{name}</p>
                          <p className="text-xs text-[#7C8A93]">Last yatra: {trip.expedition}</p>
                        </div>
                      </div>
                      <StatusPill status={trip.status} />
                    </div>
                  );
                })}
                {bookings.length === 0 && (
                  <p className="px-5 py-10 text-center text-sm text-[#7C8A93]">No pilgrims yet.</p>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-[#0D141A] text-sm text-[#7C8A93]">Loading…</div>}>
      <AdminInner />
    </Suspense>
  );
}