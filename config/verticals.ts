/**
 * Trade-typical numbers per niche — the SINGLE source of truth for every
 * hedged dollar range the scan produces.
 *
 * THE SCAN USES INDUSTRY TYPICALS ON PURPOSE. Nobody types a number into
 * the scan: they pick their trade and answer six questions, and the page
 * prices the leaks against what a business of that trade typically sees.
 * Their REAL enquiry volume and job value go in on the Zoom call, where
 * the Leak Calculator reruns the same arithmetic on their figures (see
 * SOPs/Zoom SOP.pdf §5.3). That gap is deliberate — the scan shows the
 * shape of the problem, the call prices it exactly.
 *
 * All values are ROUND, conservative ballparks — never precise — and the
 * copy that consumes them always hedges ("roughly", "typically", "at
 * roofing-typical job values"). A precise invented figure is banned
 * sitewide.
 *
 * Fields:
 *   jobLo/jobHi     — rough value of ONE booked job.
 *   leadsLo/leadsHi — conservative monthly inbound-enquiry volume for a
 *                     typical single-location business of this trade.
 *
 * The scan works from ONE typical figure out of each band, not the band
 * itself (see lib/quizMath.ts): volume × the leak's rate × job value. Only
 * the rate varies, so the range stays explicable — compounding all three
 * bands produced a $9k–$119k spread nobody would believe. The bands are
 * still what those typicals are derived from, so widening one moves the
 * middle where you'd expect.
 *
 * KEVIN'S TUNING SURFACE: adjust any number here and the scan recomputes.
 * The leak rates live in config/quiz.ts.
 */
export interface Vertical {
  /** Short human label — the scan's trade picker shows these. */
  label: string;
  /** Reads inside copy as `at ${phrase}` — e.g. "at roofing-typical job values". */
  phrase: string;
  jobLo: number;
  jobHi: number;
  leadsLo: number;
  leadsHi: number;
}

/**
 * THE NICHE: home exterior and emergency service businesses, in the same
 * order as the home page's "Built for" ticker (config/trades.ts).
 */
export const VERTICALS: Record<string, Vertical> = {
  roofing: {
    label: "Roofing",
    phrase: "roofing-typical job values",
    jobLo: 4_000, jobHi: 12_000, leadsLo: 25, leadsHi: 60,
  },
  pest_control: {
    label: "Pest control",
    phrase: "pest-control-typical job values",
    jobLo: 250, jobHi: 700, leadsLo: 60, leadsHi: 150,
  },
  water_restoration: {
    label: "Water restoration",
    phrase: "restoration-typical job values",
    jobLo: 3_000, jobHi: 9_000, leadsLo: 20, leadsHi: 50,
  },
  garage_door: {
    label: "Garage door repair",
    phrase: "garage-door-typical job values",
    jobLo: 300, jobHi: 1_200, leadsLo: 40, leadsHi: 90,
  },
  siding: {
    label: "Siding",
    phrase: "siding-typical job values",
    jobLo: 6_000, jobHi: 16_000, leadsLo: 15, leadsHi: 40,
  },
  gutters: {
    label: "Gutters",
    phrase: "gutter-typical job values",
    jobLo: 800, jobHi: 2_500, leadsLo: 30, leadsHi: 70,
  },
  windows_doors: {
    label: "Windows & doors",
    phrase: "window-and-door-typical job values",
    jobLo: 3_000, jobHi: 10_000, leadsLo: 20, leadsHi: 50,
  },
  fencing: {
    label: "Fencing",
    phrase: "fencing-typical job values",
    jobLo: 2_500, jobHi: 7_000, leadsLo: 25, leadsHi: 60,
  },
  concrete: {
    label: "Concrete & masonry",
    phrase: "concrete-typical job values",
    jobLo: 3_000, jobHi: 9_000, leadsLo: 20, leadsHi: 45,
  },
  pressure_washing: {
    label: "Pressure washing",
    phrase: "pressure-washing-typical job values",
    jobLo: 300, jobHi: 900, leadsLo: 40, leadsHi: 100,
  },
  tree_service: {
    label: "Tree service",
    phrase: "tree-service-typical job values",
    jobLo: 800, jobHi: 3_000, leadsLo: 30, leadsHi: 70,
  },
  fire_restoration: {
    label: "Fire & smoke restoration",
    phrase: "restoration-typical job values",
    jobLo: 5_000, jobHi: 20_000, leadsLo: 10, leadsHi: 30,
  },
  mold: {
    label: "Mold remediation",
    phrase: "remediation-typical job values",
    jobLo: 2_000, jobHi: 6_000, leadsLo: 20, leadsHi: 50,
  },
  plumbing: {
    label: "Plumbing",
    phrase: "plumbing-typical job values",
    jobLo: 350, jobHi: 1_500, leadsLo: 60, leadsHi: 140,
  },
  hvac: {
    label: "HVAC",
    phrase: "HVAC-typical job values",
    jobLo: 500, jobHi: 6_000, leadsLo: 50, leadsHi: 120,
  },
  electrical: {
    label: "Electrical",
    phrase: "electrical-typical job values",
    jobLo: 300, jobHi: 1_500, leadsLo: 50, leadsHi: 120,
  },
  locksmith: {
    label: "Locksmith",
    phrase: "locksmith-typical job values",
    jobLo: 150, jobHi: 500, leadsLo: 60, leadsHi: 150,
  },
};

/** Anything in the niche we don't carry a profile for. */
export const GENERIC: Vertical = {
  label: "Another home service",
  phrase: "typical home-service job values",
  jobLo: 500, jobHi: 2_500, leadsLo: 30, leadsHi: 70,
};

/** The scan's trade picker, in ticker order, with the catch-all last. */
export const TRADE_CHOICES: Array<{ key: string; label: string }> = [
  ...Object.entries(VERTICALS).map(([key, v]) => ({ key, label: v.label })),
  { key: "", label: GENERIC.label },
];

export function verticalFor(key: string | undefined | null): Vertical {
  return (key && VERTICALS[key]) || GENERIC;
}
