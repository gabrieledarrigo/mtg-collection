import { Badge, BadgeVariant } from "@app/components/Badge/Badge";
import { useUpdateSearchParams } from "@app/hooks/useUpdateSearchParams";
import { useSearchParams } from "next/navigation";
import styles from "./AppliedFilters.module.css";
import { CollectionSearchParamKey } from "@app/collection/schemas/searchParams.schema";
import {
  Color,
  ColorLabel,
  ConditionLabel,
  LanguageLabel,
  RarityLabel,
} from "@app/lib/types";
import { Condition, Language, Rarity } from "@database/models";

export type FilterKey = Exclude<
  CollectionSearchParamKey,
  "page" | "size" | "view" | "search" | "sort"
>;

export const ApplicableFilterLabel: Record<FilterKey, string> = {
  setCode: "Set Code",
  color: "Color",
  rarity: "Rarity",
  condition: "Condition",
  language: "Language",
  foil: "Foil",
};

export const ApplicableFilterValue: Record<
  FilterKey,
  (value: string) => string
> = {
  setCode: (value) => value.toLocaleUpperCase(),
  color: (value) => ColorLabel[value as Color] ?? value,
  rarity: (value) => RarityLabel[value as Rarity] ?? value,
  condition: (value) => ConditionLabel[value as Condition] ?? value,
  language: (value) => LanguageLabel[value as Language] ?? value,
  foil: (value) => (value === "true" ? "Yes" : "No"),
};

const isApplicableFilter = (param: string): param is FilterKey => {
  return Object.hasOwn(ApplicableFilterLabel, param);
};

export function AppliedFilters() {
  const searchParams = useSearchParams();
  const setSearchParams = useUpdateSearchParams();

  const appliedFilters = searchParams
    .entries()
    .filter((entry): entry is [FilterKey, string] =>
      isApplicableFilter(entry[0]),
    )
    .toArray();

  const onFilterClose = (filter: FilterKey, value: string) => () => {
    const remaining = searchParams
      .getAll(filter)
      .filter((current) => current !== value);

    setSearchParams({
      [filter]: remaining.length > 0 ? remaining : null,
    });
  };

  const onClearAll = () => {
    const entries = appliedFilters.map(([filter]) => [filter, null] as const);
    const params = Object.fromEntries(entries);

    setSearchParams(params);
  };

  return (
    <div className={styles["applied-filters"]}>
      {appliedFilters.map(([filter, value]) => {
        const title = `${ApplicableFilterLabel[filter]}: ${ApplicableFilterValue[filter](value)}`;

        return (
          <Badge
            key={`filter-${filter}-${value}`}
            variant={BadgeVariant.NEUTRAL}
            text={title}
            title={title}
            onClose={onFilterClose(filter, value)}
          />
        );
      })}

      {appliedFilters.length >= 2 && (
        <button
          type="button"
          title="Clear all"
          className={styles["applied-filters__clear"]}
          onClick={onClearAll}
        >
          Clear all
        </button>
      )}
    </div>
  );
}
