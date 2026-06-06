export interface Candidate {
  id: number;
  name: string;
  party: string;
  partyAbbr: string;
  status: "In race" | "Runoff" | "Eliminated";
  polling: number;
  projectedSeats: number;
  date: string;
  source: string;
}

export const candidates: Candidate[] = [
  {
    id: 1,
    name: "Keiko Fujimori",
    party: "Fuerza Popular",
    partyAbbr: "FP",
    status: "Runoff",
    polling: 28.3,
    projectedSeats: 39,
    date: "Apr 12, 2026",
    source: "NPR",
  },
  {
    id: 2,
    name: "Roberto Sánchez",
    party: "Juntos por el Perú",
    partyAbbr: "JP",
    status: "Runoff",
    polling: 24.1,
    projectedSeats: 32,
    date: "Apr 12, 2026",
    source: "NPR",
  },
  {
    id: 3,
    name: "Jorge Nieto",
    party: "Perú Bicentenario",
    partyAbbr: "PBG",
    status: "In race",
    polling: 12.5,
    projectedSeats: 18,
    date: "Apr 12, 2026",
    source: "NPR",
  },
  {
    id: 4,
    name: "Rafael López Aliaga",
    party: "Renovación Popular",
    partyAbbr: "RP",
    status: "In race",
    polling: 10.2,
    projectedSeats: 16,
    date: "Apr 12, 2026",
    source: "NPR",
  },
  {
    id: 5,
    name: "Ricardo Belmont",
    party: "Obras",
    partyAbbr: "OBRAS",
    status: "In race",
    polling: 8.7,
    projectedSeats: 14,
    date: "Apr 12, 2026",
    source: "NPR",
  },
  {
    id: 6,
    name: "Alfonso López-Chau",
    party: "Alianza Nacional",
    partyAbbr: "AN",
    status: "In race",
    polling: 6.4,
    projectedSeats: 11,
    date: "Apr 12, 2026",
    source: "NPR",
  },
];
// works
// trying
// idk
// tweak
// recheck this
