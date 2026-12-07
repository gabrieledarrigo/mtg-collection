import { Badge, BadgeVariant } from "@app/components/Badge/Badge";
import { useUpdateSearchParams } from "@app/hooks/useUpdateSearchParams";
import { useSearchParams } from "next/navigation";
import styles from "./AppliedFilters.module.css";
import { CollectionSearchParamKey } from "@app/collection/schemas/searchParams.schema";

export type FilterKey = Exclude<
  CollectionSearchParamKey,
  "page" | "size" | "view" | "search" | "sort"
>;

export const ApplicableFilterLabels: Record<FilterKey, string> = {
  setCode: "Set Code",
  color: "Color",
  rarity: "Rarity",
  condition: "Condition",
  language: "Language",
  foil: "Foil",
};

const isApplicableFilter = (param: string): param is FilterKey => {
  return Object.hasOwn(ApplicableFilterLabels, param);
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
    const entries = appliedFilters.map(([filter]) => [filter, null]);
    const params = Object.fromEntries(entries);

    setSearchParams(params);
  };

  return (
    <div className={styles["applied-filters"]}>
      {appliedFilters.map(([filter, value]) => (
        <Badge
          key={`filter-${filter}-${value}`}
          variant={BadgeVariant.PRIMARY}
          text={`${ApplicableFilterLabels[filter]} ${value}`}
          title={`${ApplicableFilterLabels[filter]} ${value}`}
          onClose={onFilterClose(filter, value)}
        />
      ))}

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
