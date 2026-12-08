import { describe, it, expect, jest } from "@jest/globals";
import { Badge, BadgeVariant } from "./Badge";
import { render, screen } from "@testing-library/react";

describe("Badge", () => {
  it.each([
    BadgeVariant.PRIMARY,
    BadgeVariant.SECONDARY,
    BadgeVariant.NEUTRAL,
    BadgeVariant.INFO,
    BadgeVariant.SUCCESS,
    BadgeVariant.DANGER,
    BadgeVariant.WARNING,
  ])("should render with variant %s", (variant) => {
    render(<Badge text="Test Badge" variant={variant} />);

    const badgeElement = screen.getByText("Test Badge");

    expect(badgeElement).toBeInTheDocument();
    expect(badgeElement).toHaveClass(`badge--${variant}`);
  });

  it("should render the optional title", () => {
    render(<Badge text="Test Badge" title="Test Badge title" />);

    const badgeElement = screen.getByTitle("Test Badge title");

    expect(badgeElement).toBeInTheDocument();
  });

  it("should render a clickable button with a close icon", () => {
    const onClose = jest.fn();

    render(
      <Badge
        text="Closable"
        variant={BadgeVariant.PRIMARY}
        onClose={onClose}
      />,
    );

    const buttonElement = screen.getByRole("button", {
      name: "Closable",
    });

    buttonElement.click();

    expect(buttonElement).toBeInTheDocument();
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("should not render a button without onClose", () => {
    render(<Badge text="Static" variant={BadgeVariant.PRIMARY} />);

    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
