import type { CSSProperties } from "react";

/**
 * Calm warm palette pulled from Nae's portrait — applied via CSS-var override
 * on the calm route (`/`) so the brutalist palette in globals.css stays the
 * default for `/pop` and the live brutalist previews.
 */
export const calmPalette: CSSProperties = {
  ["--background" as string]: "#FAF4EA",
  ["--foreground" as string]: "#3A2A20",
  ["--ink" as string]: "#3A2A20",
  ["--card" as string]: "#FFFFFF",
  ["--card-foreground" as string]: "#3A2A20",
  ["--primary" as string]: "#E58A85",
  ["--primary-foreground" as string]: "#FFFFFF",
  ["--secondary" as string]: "#B5C8A0",
  ["--secondary-foreground" as string]: "#3A2A20",
  ["--accent" as string]: "#B5C8A0",
  ["--accent-foreground" as string]: "#3A2A20",
  ["--muted" as string]: "#F1EAD9",
  ["--muted-foreground" as string]: "#6B5848",
  ["--border" as string]: "#3A2A20",
};
