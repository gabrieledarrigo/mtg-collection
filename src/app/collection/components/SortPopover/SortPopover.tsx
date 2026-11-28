import { Button, ButtonVariant } from "@app/components/Button/Button";
import { Icon, IconName } from "@app/components/Icon/Icon";
import { Popover } from "@app/components/Popover/Popover";
import { Toggle, ToggleVariant } from "@app/components/Toggle/Toggle";
import { SortCriteria, SortDirection, SortField } from "@app/lib/types";
import styles from "./SortPopover.module.css";

export type SortPopoverValue = {
  field: SortField;
  direction: SortDirection | null;
};

export type SortPopoverProps = {
  sortCriteria?: SortCriteria;
  onChange: (value: SortPopoverValue) => void;
};

export const SortPopoverLabel: Record<SortField, string> = {
  [SortField.name]: "Name",
  [SortField.set]: "Set",
  [SortField.quantity]: "Quantity",
};

export function SortPopover({ sortCriteria, onChange }: SortPopoverProps) {
  const sortFields = Object.values(SortField) as SortField[];

  const toggleValue = (field: SortField) => {
    return sortCriteria?.[field] ?? "none";
  };

  const onInternalChange =
    (field: SortField) => (direction: SortDirection | "none") => {
      if (direction === "none") {
        return onChange({
          field,
          direction: null,
        });
      }

      onChange({
        field,
        direction,
      });
    };

  return (
    <Popover
      renderTrigger={
        <Button
          variant={ButtonVariant.NEUTRAL}
          className={styles["sort-popover__button"]}
          title="Sort"
          aria-label="Sort"
        >
          <Icon name={IconName.SWAP_VERTICAL} size={20} />
        </Button>
      }
      title="Sort by"
    >
      {sortFields.map((field) => (
        <div key={field} className={styles["sort-popover__toggle"]}>
          <span className={styles["sort-popover__label"]}>
            {SortPopoverLabel[field]}
          </span>
          <Toggle
            options={[
              {
                value: SortDirection.ASC,
                icon: IconName.ARROW_UPWARD,
                label: "Ascending",
              },
              {
                value: "none",
                icon: IconName.DASH,
                label: "None",
              },
              {
                value: SortDirection.DESC,
                icon: IconName.ARROW_DOWNWARD,
                label: "Descending",
              },
            ]}
            variant={ToggleVariant.NEUTRAL}
            value={toggleValue(field)}
            onChange={onInternalChange(field)}
            ariaLabel={`Sort by ${SortPopoverLabel[field]}`}
          />
        </div>
      ))}
    </Popover>
  );
}
