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

  it("should render the title once the popover is open", async () => {
    const user = userEvent.setup();

    render(<SortPopover onChange={jest.fn()} />);

    await user.click(screen.getByRole("button", { name: "Sort" }));

    const title = screen.getByRole("heading", { name: "Sort by" });

    expect(title).toBeInTheDocument();
  });

  it("should show an Asc, None and Desc button for every sort field when the sort button is clicked", async () => {
    const user = userEvent.setup();

    render(<SortPopover onChange={jest.fn()} />);

    await user.click(screen.getByRole("button", { name: "Sort" }));

    for (const field of Object.values(SortField)) {
      const toggle = screen.getByRole("group", {
        name: `Sort by ${SortPopoverLabel[field]}`,
      });

      expect(
        within(toggle).getByRole("button", { name: "Ascending" }),
      ).toBeInTheDocument();
      expect(
        within(toggle).getByRole("button", { name: "None" }),
      ).toBeInTheDocument();
      expect(
        within(toggle).getByRole("button", { name: "Descending" }),
      ).toBeInTheDocument();
    }
  });

  it("should select None for every field when there are no sort criteria", async () => {
    const user = userEvent.setup();

    render(<SortPopover onChange={jest.fn()} />);

    await user.click(screen.getByRole("button", { name: "Sort" }));

    for (const field of Object.values(SortField)) {
      const toggle = screen.getByRole("group", {
        name: `Sort by ${SortPopoverLabel[field]}`,
      });

      expect(
        within(toggle).getByRole("button", { name: "None" }),
      ).toHaveAttribute("data-pressed");
      expect(
        within(toggle).getByRole("button", { name: "Ascending" }),
      ).not.toHaveAttribute("data-pressed");
      expect(
        within(toggle).getByRole("button", { name: "Descending" }),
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

    await user.click(screen.getByRole("button", { name: /Sort/ }));

    const nameToggle = screen.getByText("Name").parentElement!;
    const setToggle = screen.getByText("Set").parentElement!;
    const quantityToggle = screen.getByText("Quantity").parentElement!;

    expect(
      within(nameToggle).getByRole("button", { name: "Ascending" }),
    ).toHaveAttribute("data-pressed");
    expect(
      within(nameToggle).getByRole("button", { name: "None" }),
    ).not.toHaveAttribute("data-pressed");

    expect(
      within(setToggle).getByRole("button", { name: "Descending" }),
    ).toHaveAttribute("data-pressed");
    expect(
      within(setToggle).getByRole("button", { name: "None" }),
    ).not.toHaveAttribute("data-pressed");

    expect(
      within(quantityToggle).getByRole("button", { name: "Descending" }),
    ).toHaveAttribute("data-pressed");
    expect(
      within(quantityToggle).getByRole("button", { name: "None" }),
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

    await user.click(screen.getByRole("button", { name: /Sort/ }));

    const quantityToggle = screen.getByText("Quantity").parentElement!;

    expect(
      within(quantityToggle).getByRole("button", { name: "None" }),
    ).toHaveAttribute("data-pressed");
  });

  it.each(Object.values(SortField))(
    "should call onChange with the ascending direction when Asc is clicked on %s",
    async (field) => {
      const user = userEvent.setup();
      const onChange = jest.fn();

      render(<SortPopover onChange={onChange} />);

      await user.click(screen.getByRole("button", { name: "Sort" }));

      const toggle = screen.getByRole("group", {
        name: `Sort by ${SortPopoverLabel[field]}`,
      });
      await user.click(
        within(toggle).getByRole("button", { name: "Ascending" }),
      );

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

      const toggle = screen.getByRole("group", {
        name: `Sort by ${SortPopoverLabel[field]}`,
      });
      await user.click(
        within(toggle).getByRole("button", { name: "Descending" }),
      );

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

      await user.click(screen.getByRole("button", { name: /Sort/ }));

      const toggle = screen.getByRole("group", {
        name: `Sort by ${SortPopoverLabel[field]}`,
      });
      await user.click(within(toggle).getByRole("button", { name: "None" }));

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

    await user.click(screen.getByRole("button", { name: /Sort/ }));

    const quantityToggle = screen.getByText("Quantity").parentElement!;
    await user.click(
      within(quantityToggle).getByRole("button", { name: "Descending" }),
    );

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

    await user.click(screen.getByRole("button", { name: /Sort/ }));

    const nameToggle = screen.getByText("Name").parentElement!;
    await user.click(
      within(nameToggle).getByRole("button", { name: "Ascending" }),
    );

    expect(onChange).not.toHaveBeenCalled();
  });

  it("should keep the popover open after a direction is selected", async () => {
    const user = userEvent.setup();

    render(<SortPopover onChange={jest.fn()} />);

    await user.click(screen.getByRole("button", { name: "Sort" }));

    const nameToggle = screen.getByText("Name").parentElement!;
    await user.click(
      within(nameToggle).getByRole("button", { name: "Ascending" }),
    );

    expect(screen.getByText("Name")).toBeInTheDocument();
  });
});
