import { Icon, IconName } from "../Icon/Icon";
import styles from "./Badge.module.css";

export enum BadgeVariant {
  PRIMARY = "primary",
  SECONDARY = "secondary",
  NEUTRAL = "neutral",
  INFO = "info",
  SUCCESS = "success",
  DANGER = "danger",
  WARNING = "warning",
}

export type BadgeProps = {
  text: string | number;
  title?: string;
  variant?: BadgeVariant;
  onClose?: VoidFunction;
};

export function Badge({
  text,
  title,
  variant = BadgeVariant.PRIMARY,
  onClose,
}: BadgeProps) {
  const className = [
    styles.badge,
    styles[`badge--${variant}`],
    onClose ? styles["badge--closable"] : undefined,
  ]
    .join(" ")
    .trim();

  if (!onClose) {
    return (
      <span className={className} title={title}>
        {text}
      </span>
    );
  }

  return (
    <button className={className} title={title} onClick={onClose}>
      {text}

      {
        <Icon
          name={IconName.CLOSE}
          size={15}
          className={styles["badge__close"]}
        />
      }
    </button>
  );
}
