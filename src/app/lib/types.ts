import { Condition, Language, Rarity } from "@database/models";

export const ConditionTag: Record<Condition, string> = {
  MINT: "MT",
  NEAR_MINT: "NM",
  EXCELLENT: "EX",
  GOOD: "GD",
  LIGHT_PLAYED: "LP",
  PLAYED: "PL",
  POOR: "PO",
};

export const ConditionLabel: Record<Condition, string> = {
  MINT: "Mint",
  NEAR_MINT: "Near mint",
  EXCELLENT: "Excellent",
  GOOD: "Good",
  LIGHT_PLAYED: "Light played",
  PLAYED: "Played",
  POOR: "Poor",
};

export const LanguageLabel: Record<Language, string> = {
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
};

export const ColorLabel: Record<Color, string> = {
  W: "White",
  U: "Blue",
  B: "Black",
  R: "Red",
  G: "Green",
};

export const RarityLabel: Record<Rarity, string> = {
  COMMON: "Common",
  UNCOMMON: "Uncommon",
  RARE: "Rare",
  SPECIAL: "Special",
  MYTHIC: "Mythic",
  BONUS: "Bonus",
};

export enum Color {
  W = "W",
  U = "U",
  B = "B",
  R = "R",
  G = "G",
}

export enum ViewToggle {
  GRID = "grid",
  TABLE = "table",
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
