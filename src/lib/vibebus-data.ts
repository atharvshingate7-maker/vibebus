export const CITIES = [
  "Bangalore", "Mumbai", "Delhi", "Hyderabad", "Chennai", "Pune",
  "Goa", "Jaipur", "Kolkata", "Ahmedabad", "Kochi", "Mysore",
];

export type Bus = {
  id: string;
  operator: string;
  busType: string;
  layout: "2x2" | "sleeper";
  departure: string;
  arrival: string;
  duration: string;
  price: number;
  rating: number;
  totalSeats: number;
  bookedSeats: string[];
};

export type Trip = {
  id: string;
  from: string;
  to: string;
  date: string;
  bus: Bus;
};

const seedBookedSeats = (count: number, total: number) => {
  const rows = Math.ceil(total / 4);
  const all: string[] = [];
  for (let r = 1; r <= rows; r++) {
    for (const c of ["A", "B", "C", "D"]) all.push(`${r}${c}`);
  }
  const out = new Set<string>();
  while (out.size < count) out.add(all[Math.floor(Math.random() * all.length)]);
  return [...out];
};

export const generateBuses = (from: string, to: string): Bus[] => {
  const operators = [
    { name: "Vapor Express", type: "AC Sleeper (2+1)", layout: "sleeper" as const },
    { name: "Aurora Travels", type: "AC Seater (2+2)", layout: "2x2" as const },
    { name: "Iridescent Lines", type: "Volvo Multi-Axle AC", layout: "2x2" as const },
    { name: "Neon Coaches", type: "AC Sleeper (2+1)", layout: "sleeper" as const },
    { name: "Chrome Roads", type: "Non-AC Seater (2+2)", layout: "2x2" as const },
    { name: "Lavender Liners", type: "AC Semi-Sleeper", layout: "2x2" as const },
  ];
  const times = [
    ["21:30", "06:45", "9h 15m"],
    ["22:15", "08:00", "9h 45m"],
    ["19:00", "05:30", "10h 30m"],
    ["23:45", "09:10", "9h 25m"],
    ["20:10", "07:20", "11h 10m"],
    ["18:30", "04:50", "10h 20m"],
  ];
  return operators.map((op, i) => {
    const total = op.layout === "sleeper" ? 32 : 40;
    return {
      id: `bus-${i}-${from}-${to}`,
      operator: op.name,
      busType: op.type,
      layout: op.layout,
      departure: times[i][0],
      arrival: times[i][1],
      duration: times[i][2],
      price: 699 + i * 120 + Math.floor(Math.random() * 80),
      rating: 4.1 + (i % 5) * 0.15,
      totalSeats: total,
      bookedSeats: seedBookedSeats(8 + i * 2, total),
    };
  });
};
