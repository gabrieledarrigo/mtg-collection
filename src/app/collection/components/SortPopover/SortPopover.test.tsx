import { describe, it, expect, jest } from "@jest/globals";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SortPopover, SortPopoverLabel } from "./SortPopover";
import { SortDirection, SortField } from "@app/lib/types";

describe("SortPopover", () => {
  it("should render the sort button", () => {
    render(<SortPopover onChange={jest.fn()} />);

    const sortButton = screen.getByRole("button", { name: "Sort" });

    expect(sortButton).toBeInTheDocument();
  });

  it("should not show the sort fields until the sort button is clicked", () => {
    render(<SortPopover onChange={jest.fn()} />);

    for (const field of Object.values(SortField)) {
      expect(
        screen.queryByText(SortPopoverLabel[field]),
      ).not.toBeInTheDocument();
    }
  });

  it("should show an Asc, None and Desc button for every sort field when the sort button is clicked", async () => {
    const user = userEvent.setup();

    render(<SortPopover onChange={jest.fn()} />);

    await user.click(screen.getByRole("button", { name: "Sort" }));

    for (const field of Object.values(SortField)) {
      const row = screen.getByText(SortPopoverLabel[field]).parentElement!;

      expect(
        within(row).getByRole("button", { name: "Asc" }),
      ).toBeInTheDocument();
      expect(
        within(row).getByRole("button", { name: "None" }),
      ).toBeInTheDocument();
      expect(
        within(row).getByRole("button", { name: "Desc" }),
      ).toBeInTheDocument();
    }
  });

  it("should select None for every field when there are no sort criteria", async () => {
    const user = userEvent.setup();

    render(<SortPopover onChange={jest.fn()} />);

    await user.click(screen.getByRole("button", { name: "Sort" }));

    for (const field of Object.values(SortField)) {
      const row = screen.getByText(SortPopoverLabel[field]).parentElement!;

      expect(within(row).getByRole("button", { name: "None" })).toHaveAttribute(
        "data-pressed",
      );
      expect(
        within(row).getByRole("button", { name: "Asc" }),
      ).not.toHaveAttribute("data-pressed");
      expect(
        within(row).getByRole("button", { name: "Desc" }),
      ).not.toHaveAttribute("data-pressed");
    }
  });

  it("should select the direction of each field from the sort criteria", async () => {
    const user = userEvent.setup();

    render(
      <SortPopover
        sortCriteria={{
          [SortField.name]: SortDirection.ASC,
          [SortField.set]: SortDirection.DESC,
          [SortField.quantity]: SortDirection.DESC,
        }}
        onChange={jest.fn()}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Sort" }));

    const nameRow = screen.getByText("Name").parentElement!;
    const setRow = screen.getByText("Set").parentElement!;
    const quantityRow = screen.getByText("Quantity").parentElement!;

    expect(
      within(nameRow).getByRole("button", { name: "Asc" }),
    ).toHaveAttribute("data-pressed");
    expect(
      within(nameRow).getByRole("button", { name: "None" }),
    ).not.toHaveAttribute("data-pressed");

    expect(
      within(setRow).getByRole("button", { name: "Desc" }),
    ).toHaveAttribute("data-pressed");
    expect(
      within(setRow).getByRole("button", { name: "None" }),
    ).not.toHaveAttribute("data-pressed");

    expect(
      within(quantityRow).getByRole("button", { name: "Desc" }),
    ).toHaveAttribute("data-pressed");
    expect(
      within(quantityRow).getByRole("button", { name: "None" }),
    ).not.toHaveAttribute("data-pressed");
  });

  it("should select None for the fields missing from the sort criteria", async () => {
    const user = userEvent.setup();

    render(
      <SortPopover
        sortCriteria={{ [SortField.name]: SortDirection.ASC }}
        onChange={jest.fn()}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Sort" }));

    const quantityRow = screen.getByText("Quantity").parentElement!;

    expect(
      within(quantityRow).getByRole("button", { name: "None" }),
    ).toHaveAttribute("data-pressed");
  });

  it.each(Object.values(SortField))(
    "should call onChange with the ascending direction when Asc is clicked on %s",
    async (field) => {
      const user = userEvent.setup();
      const onChange = jest.fn();

      render(<SortPopover onChange={onChange} />);

      await user.click(screen.getByRole("button", { name: "Sort" }));

      const row = screen.getByText(SortPopoverLabel[field]).parentElement!;
      await user.click(within(row).getByRole("button", { name: "Asc" }));

      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange).toHaveBeenCalledWith({
        field,
        direction: SortDirection.ASC,
      });
    },
  );

  it.each(Object.values(SortField))(
    "should call onChange with the descending direction when Desc is clicked on %s",
    async (field) => {
      const user = userEvent.setup();
      const onChange = jest.fn();

      render(<SortPopover onChange={onChange} />);

      await user.click(screen.getByRole("button", { name: "Sort" }));

      const row = screen.getByText(SortPopoverLabel[field]).parentElement!;
      await user.click(within(row).getByRole("button", { name: "Desc" }));

      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange).toHaveBeenCalledWith({
        field,
        direction: SortDirection.DESC,
      });
    },
  );

  it.each(Object.values(SortField))(
    "should call onChange with a null direction when None is clicked on %s",
    async (field) => {
      const user = userEvent.setup();
      const onChange = jest.fn();

      render(
        <SortPopover
          sortCriteria={{ [field]: SortDirection.ASC }}
          onChange={onChange}
        />,
      );

      await user.click(screen.getByRole("button", { name: "Sort" }));

      const row = screen.getByText(SortPopoverLabel[field]).parentElement!;
      await user.click(within(row).getByRole("button", { name: "None" }));

      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange).toHaveBeenCalledWith({ field, direction: null });
    },
  );

  it("should only report the field that changed, not the other criteria", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();

    render(
      <SortPopover
        sortCriteria={{ [SortField.name]: SortDirection.ASC }}
        onChange={onChange}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Sort" }));

    const quantityRow = screen.getByText("Quantity").parentElement!;
    await user.click(within(quantityRow).getByRole("button", { name: "Desc" }));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith({
      field: SortField.quantity,
      direction: SortDirection.DESC,
    });
  });

  it("should not call onChange when clicking the direction that is already selected", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();

    render(
      <SortPopover
        sortCriteria={{ [SortField.name]: SortDirection.ASC }}
        onChange={onChange}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Sort" }));

    const nameRow = screen.getByText("Name").parentElement!;
    await user.click(within(nameRow).getByRole("button", { name: "Asc" }));

    expect(onChange).not.toHaveBeenCalled();
  });

  it("should keep the popover open after a direction is selected", async () => {
    const user = userEvent.setup();

    render(<SortPopover onChange={jest.fn()} />);

    await user.click(screen.getByRole("button", { name: "Sort" }));

    const nameRow = screen.getByText("Name").parentElement!;
    await user.click(within(nameRow).getByRole("button", { name: "Asc" }));

    expect(screen.getByText("Name")).toBeInTheDocument();
  });
});
