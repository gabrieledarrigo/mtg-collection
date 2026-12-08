import {
  describe,
  it,
  expect,
  jest,
  beforeEach,
  beforeAll,
  afterAll,
} from "@jest/globals";
import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  FilterBar,
  FilterBarProps,
  SEARCH_DEBOUNCE_DELAY,
} from "../FilterBar/FilterBar";
import { Color, ColorLabel, ViewToggle } from "@app/lib/types";
import * as navigation from "next/navigation";
import * as hook from "@app/hooks/useUpdateSearchParams";

jest.mock("next/navigation");
jest.mock("@app/hooks/useUpdateSearchParams");

describe("FilterBar", () => {
  const searchParams =
    new URLSearchParams() as navigation.ReadonlyURLSearchParams;

  const setSearchParams = jest.fn();

  function withSearchParams(
    params: string | string[][],
  ): navigation.ReadonlyURLSearchParams {
    return new URLSearchParams(params) as navigation.ReadonlyURLSearchParams;
  }

  const availableSets: FilterBarProps["availableSets"] = [
    {
      setCode: "mmq",
      setName: "Mercadian Masques",
    },
    {
      setCode: "leg",
      setName: "Legends",
    },
  ];

  let user: ReturnType<typeof userEvent.setup>;

  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  beforeEach(() => {
    jest.spyOn(navigation, "useSearchParams").mockReturnValue(searchParams);
    jest.spyOn(hook, "useUpdateSearchParams").mockReturnValue(setSearchParams);

    user = userEvent.setup({
      advanceTimers: (ms) => jest.advanceTimersByTime(ms),
    });
  });

  it("should render a select input to filter by set", () => {
    render(<FilterBar availableSets={availableSets} />);

    const input = screen.getByRole("combobox", {
      name: "Select one or more sets",
    });

    expect(input).toBeInTheDocument();
  });

  it("should add a setCode to the search params when a user selects a set", async () => {
    render(<FilterBar availableSets={availableSets} />);

    const input = screen.getByRole("combobox", {
      name: "Select one or more sets",
    });
    await user.click(input);

    const option = await screen.findByText("Mercadian Masques");
    await user.click(option);

    expect(setSearchParams).toHaveBeenCalledWith({
      setCode: ["mmq"],
    });
  });

  it("should render a search input", () => {
    render(<FilterBar availableSets={availableSets} />);

    const searchInput = screen.getByRole("searchbox");

    expect(searchInput).toBeInTheDocument();
  });

  it("should update the search params with the given user search", async () => {
    render(<FilterBar availableSets={availableSets} />);

    const searchInput = screen.getByRole("searchbox");
    await user.type(searchInput, "Brainstorm");

    act(() => {
      jest.advanceTimersByTime(SEARCH_DEBOUNCE_DELAY);
    });

    expect(setSearchParams).toHaveBeenCalledWith({ search: "Brainstorm" });
  });

  it("should render a checkbox for each Color", () => {
    render(<FilterBar availableSets={availableSets} />);

    const checkBoxes = screen.getAllByRole("checkbox");

    expect(checkBoxes).toHaveLength(5);

    for (const color of Object.values(Color)) {
      const checkbox = screen.getByRole("checkbox", {
        name: `Filter by ${ColorLabel[color]}`,
      });

      expect(checkbox).toBeInTheDocument();
    }
  });

  it("should add a color to the search params when a user checks a checkbox", async () => {
    render(<FilterBar availableSets={availableSets} />);

    for (const color of Object.values(Color)) {
      const checkbox = screen.getByRole("checkbox", {
        name: `Filter by ${ColorLabel[color]}`,
      });

      await user.click(checkbox);

      expect(setSearchParams).toHaveBeenCalledWith({ color: [color] });
    }
  });

  it("should render a toggle with a grid and table option", () => {
    render(<FilterBar availableSets={availableSets} />);

    const gridToggle = screen.getByRole("button", { name: "Grid view" });
    const tableToggle = screen.getByRole("button", { name: "Table view" });

    expect(gridToggle).toBeInTheDocument();
    expect(tableToggle).toBeInTheDocument();
  });

  it("should select the grid toggle by default", () => {
    render(<FilterBar availableSets={availableSets} />);

    const gridToggle = screen.getByRole("button", { name: "Grid view" });

    expect(gridToggle).toHaveAttribute("aria-pressed");
  });

  it("should select the table toggle when the search parameter view is equal to table", () => {
    const withTableView = withSearchParams([["view", ViewToggle.TABLE]]);

    jest.spyOn(navigation, "useSearchParams").mockReturnValue(withTableView);

    render(<FilterBar availableSets={availableSets} />);

    const tableToggle = screen.getByRole("button", { name: "Table view" });

    expect(tableToggle).toHaveAttribute("aria-pressed");
  });

  it("should select the toggle clicked by the user", () => {
    render(<FilterBar availableSets={availableSets} />);

    const gridToggle = screen.getByRole("button", { name: "Grid view" });
    const tableToggle = screen.getByRole("button", { name: "Table view" });

    expect(gridToggle).toHaveAttribute("aria-pressed");

    tableToggle.click();

    expect(tableToggle).toHaveAttribute("aria-pressed");
  });

  it("should render a sort button", () => {
    render(<FilterBar availableSets={availableSets} />);

    const sortButton = screen.getByRole("button", { name: "Sort" });

    expect(sortButton).toBeInTheDocument();
  });

  it("should show the sort directions from the search params", async () => {
    const withSort = withSearchParams([
      ["sort", "name.asc"],
      ["sort", "quantity.desc"],
    ]);

    jest.spyOn(navigation, "useSearchParams").mockReturnValue(withSort);

    render(<FilterBar availableSets={availableSets} />);

    await user.click(screen.getByRole("button", { name: /Sort/ }));

    const nameRow = screen.getByText("Name").parentElement!;
    const quantityRow = screen.getByText("Quantity").parentElement!;

    expect(
      within(nameRow).getByRole("button", { name: "Ascending" }),
    ).toHaveAttribute("data-pressed");
    expect(
      within(quantityRow).getByRole("button", { name: "Descending" }),
    ).toHaveAttribute("data-pressed");
  });

  it("should add a sort to the search params when there is none", async () => {
    render(<FilterBar availableSets={availableSets} />);

    await user.click(screen.getByRole("button", { name: /Sort/ }));

    const nameRow = screen.getByText("Name").parentElement!;
    await user.click(
      within(nameRow).getByRole("button", { name: "Ascending" }),
    );

    expect(setSearchParams).toHaveBeenCalledWith({ sort: ["name.asc"] });
  });

  it("should keep the existing sorts when a new one is added", async () => {
    const withSort = withSearchParams([["sort", "name.asc"]]);

    jest.spyOn(navigation, "useSearchParams").mockReturnValue(withSort);

    render(<FilterBar availableSets={availableSets} />);

    await user.click(screen.getByRole("button", { name: /Sort/ }));

    const quantityRow = screen.getByText("Quantity").parentElement!;
    await user.click(
      within(quantityRow).getByRole("button", { name: "Descending" }),
    );

    expect(setSearchParams).toHaveBeenCalledWith({
      sort: ["name.asc", "quantity.desc"],
    });
  });

  it("should replace the direction of a field that is already sorted", async () => {
    const withSort = withSearchParams([
      ["sort", "name.asc"],
      ["sort", "quantity.desc"],
    ]);

    jest.spyOn(navigation, "useSearchParams").mockReturnValue(withSort);

    render(<FilterBar availableSets={availableSets} />);

    await user.click(screen.getByRole("button", { name: /Sort/ }));

    const nameRow = screen.getByText("Name").parentElement!;
    await user.click(
      within(nameRow).getByRole("button", { name: "Descending" }),
    );

    expect(setSearchParams).toHaveBeenCalledWith({
      sort: ["name.desc", "quantity.desc"],
    });
  });

  it("should remove only the sort set to None", async () => {
    const withSort = withSearchParams([
      ["sort", "name.asc"],
      ["sort", "quantity.desc"],
    ]);

    jest.spyOn(navigation, "useSearchParams").mockReturnValue(withSort);

    render(<FilterBar availableSets={availableSets} />);

    await user.click(screen.getByRole("button", { name: /Sort/ }));

    const nameRow = screen.getByText("Name").parentElement!;
    await user.click(within(nameRow).getByRole("button", { name: "None" }));

    expect(setSearchParams).toHaveBeenCalledWith({ sort: ["quantity.desc"] });
  });

  it("should remove the sort param when the last sort is set to None", async () => {
    const withSort = withSearchParams([["sort", "name.asc"]]);

    jest.spyOn(navigation, "useSearchParams").mockReturnValue(withSort);

    render(<FilterBar availableSets={availableSets} />);

    await user.click(screen.getByRole("button", { name: /Sort/ }));

    const nameRow = screen.getByText("Name").parentElement!;
    await user.click(within(nameRow).getByRole("button", { name: "None" }));

    expect(setSearchParams).toHaveBeenCalledWith({ sort: null });
  });
});
