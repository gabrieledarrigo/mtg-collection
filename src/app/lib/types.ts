export const ConditionTag = {
  MINT: "MT",
  NEAR_MINT: "NM",
  EXCELLENT: "EX",
  GOOD: "GD",
  LIGHT_PLAYED: "LP",
  PLAYED: "PL",
  POOR: "PO",
} as const;

export const ConditionLabel = {
  MINT: "Mint",
  NEAR_MINT: "Near mint",
  EXCELLENT: "Excellent",
  GOOD: "Good",
  LIGHT_PLAYED: "Light played",
  PLAYED: "Played",
  POOR: "Poor",
} as const;

export enum ViewToggle {
  GRID = "grid",
  TABLE = "table",
}

export enum Color {
  W = "W",
  U = "U",
  B = "B",
  R = "R",
  G = "G",
}

export enum SortField {
  name = "name",
  quantity = "quantity",
  set = "set",
}

export enum SortDirection {
  ASC = "asc",
  DESC = "desc",
}

export type SortCriteria = Partial<Record<SortField, SortDirection>>;
