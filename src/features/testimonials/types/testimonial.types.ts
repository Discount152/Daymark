export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  /** Organization or project attribution (shown as “source”). */
  company: string;
  /** Optional city or region string for display. */
  location?: string;
  /** When true, card shows verified badge; omit/false for demo starter quotes. */
  verified?: boolean;
  /** Optional 1–5 star display (rounded for UI). */
  rating?: number;
  /** Optional ISO date string for display (e.g. `2024-06-01`). */
  publishedAt?: string;
};
