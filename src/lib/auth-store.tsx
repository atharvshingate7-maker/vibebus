import * as React from "react";

export type Booking = {
  id: string;
  from: string;
  to: string;
  date: string;
  operator: string;
  busType: string;
  departure: string;
  arrival: string;
  seats: string[];
  total: number;
  createdAt: string;
};

export type User = { email: string; fullName: string };

type Ctx = {
  user: User | null;
  bookings: Booking[];
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, fullName: string, password: string) => Promise<void>;
  logout: () => void;
  addBooking: (b: Omit<Booking, "id" | "createdAt">) => Booking;
  cancelBooking: (id: string) => void;
};


const AuthCtx = React.createContext<Ctx | null>(null);

const STORAGE = "vibebus_state_v1";

type Stored = { user: User | null; bookings: Booking[]; users: Record<string, { fullName: string; password: string }> };

const read = (): Stored => {
  if (typeof window === "undefined") return { user: null, bookings: [], users: {} };
  try {
    const raw = localStorage.getItem(STORAGE);
    return raw ? JSON.parse(raw) : { user: null, bookings: [], users: {} };
  } catch {
    return { user: null, bookings: [], users: {} };
  }
};

const write = (s: Stored) => {
  if (typeof window !== "undefined") localStorage.setItem(STORAGE, JSON.stringify(s));
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<Stored>({ user: null, bookings: [], users: {} });

  React.useEffect(() => {
    setState(read());
  }, []);

  const persist = (next: Stored) => {
    setState(next);
    write(next);
  };

  const login: Ctx["login"] = async (email, password) => {
    const e = email.trim().toLowerCase();
    if (!e || !password) throw new Error("Email and password are required");
    const s = read();
    const record = s.users[e];
    if (!record) throw new Error("No account found with that email");
    if (record.password !== password) throw new Error("Incorrect password. Please try again.");
    persist({ ...s, user: { email: e, fullName: record.fullName } });
  };

  const signup: Ctx["signup"] = async (email, fullName, password) => {
    const e = email.trim().toLowerCase();
    if (!e || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) throw new Error("Please enter a valid email address");
    if (!fullName.trim()) throw new Error("Full name is required");
    if (password.length < 6) throw new Error("Password should be at least 6 characters");
    const s = read();
    if (s.users[e]) throw new Error("An account with this email already exists");
    const next: Stored = {
      ...s,
      users: { ...s.users, [e]: { fullName: fullName.trim(), password } },
      user: { email: e, fullName: fullName.trim() },
    };
    persist(next);
  };

  const logout = () => {
    const s = read();
    persist({ ...s, user: null });
  };

  const addBooking: Ctx["addBooking"] = (b) => {
    const booking: Booking = { ...b, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
    const s = read();
    const next = { ...s, bookings: [booking, ...s.bookings] };
    persist(next);
    return booking;
  };

  const cancelBooking: Ctx["cancelBooking"] = (id) => {
    const s = read();
    const next = { ...s, bookings: s.bookings.filter((b) => b.id !== id) };
    persist(next);
  };

  return (
    <AuthCtx.Provider value={{ user: state.user, bookings: state.bookings, login, signup, logout, addBooking, cancelBooking }}>
      {children}
    </AuthCtx.Provider>
  );
}


export function useAuth() {
  const ctx = React.useContext(AuthCtx);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
