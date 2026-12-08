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

export const LanguageLabel = {
  EN: "English",
  ES: "Spanish",
  FR: "French",
  DE: "German",
  IT: "Italian",
  PT: "Portuguese",
  JA: "Japanese",
  KO: "Korean",
  RU: "Russian",
  ZHS: "Simplified Chinese",
  ZHT: "Traditional Chinese",
  HE: "Hebrew",
  LA: "Latin",
  GRC: "Ancient Greek",
  AR: "Arabic",
  SA: "Sanskrit",
  PH: "Phyrexian",
} as const;

export const ColorLabel = {
  W: "White",
  U: "Blu",
  B: "Black",
  R: "Red",
  G: "Green",
} as const;

export enum Color {
  W = "W",
  U = "U",
  B = "B",
  R = "R",
  G = "G",
}

export const RarityLabel = {
  COMMON: "Common",
  UNCOMMON: "Uncommon",
  RARE: "Rare",
  SPECIAL: "Special",
  MYTHIC: "Mythic",
  BONUS: "Bonus",
} as const;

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
