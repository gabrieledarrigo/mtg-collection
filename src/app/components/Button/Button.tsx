"use client";

import { Button as BaseButton } from "@base-ui/react";
import styles from "./Button.module.css";

export enum ButtonVariant {
  PRIMARY = "primary",
  SECONDARY = "secondary",
  NEUTRAL = "neutral",
  ICON = "icon",
}

export type ButtonProps = {
  variant?: ButtonVariant;
  children: React.ReactNode;
} & React.ComponentProps<"button">;

export function Button({
  variant = ButtonVariant.PRIMARY,
  onClick,
  disabled = false,
  title,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <BaseButton
      className={`${styles.button} ${styles[`button--${variant}`]} ${disabled ? styles["button--disabled"] : ""} ${className ?? ""}`}
      onClick={onClick}
      title={title}
      disabled={disabled}
      {...rest}
    >
      {children}
    </BaseButton>
  );
}
