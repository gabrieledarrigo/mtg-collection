import { describe, it, expect, jest, beforeEach } from "@jest/globals";
import { render, screen } from "@testing-library/react";
import * as navigation from "next/navigation";
import * as hook from "@app/hooks/useUpdateSearchParams";
import { AppliedFilters } from "./AppliedFilters";

jest.mock("next/navigation");
jest.mock("@app/hooks/useUpdateSearchParams");

describe("AppliedFilters", () => {
  const setSearchParams = jest.fn();

  function withSearchParams(
    params?: string | string[][],
  ): navigation.ReadonlyURLSearchParams {
    return new URLSearchParams(params) as navigation.ReadonlyURLSearchParams;
  }

  beforeEach(() => {
    jest.spyOn(hook, "useUpdateSearchParams").mockReturnValue(setSearchParams);
  });

  it("renders a closable badge button for each applied search param representing a filter", () => {
    const searchParams = withSearchParams([
      ["color", "W"],
      ["condition", "NEAR_MINT"],
    ]);

    jest.spyOn(navigation, "useSearchParams").mockReturnValue(searchParams);

    render(<AppliedFilters />);

    expect(
      screen.getByRole("button", { name: "Color: White" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Condition: Near mint" }),
    ).toBeInTheDocument();
  });

  it("does not render any badge button if no filters are specified in the search params", () => {
    const searchParams = withSearchParams();

    jest.spyOn(navigation, "useSearchParams").mockReturnValue(searchParams);

    render(<AppliedFilters />);

    expect(screen.queryAllByRole("button")).toHaveLength(0);
  });

  it("does not render a badge for search params that are not filters", () => {
    const searchParams = withSearchParams([
      ["page", "2"],
      ["view", "table"],
      ["search", "goblin"],
      ["sort", "name.asc"],
    ]);

    jest.spyOn(navigation, "useSearchParams").mockReturnValue(searchParams);

    render(<AppliedFilters />);

    expect(screen.queryAllByRole("button")).toHaveLength(0);
  });

  it("removes the filter from the search params when a user clicks on a badge", () => {
    const searchParams = withSearchParams([
      ["color", "W"],
      ["condition", "NEAR_MINT"],
    ]);

    jest.spyOn(navigation, "useSearchParams").mockReturnValue(searchParams);

    render(<AppliedFilters />);

    const buttonElement = screen.getByRole("button", {
      name: "Condition: Near mint",
    });
    buttonElement.click();

    expect(setSearchParams).toHaveBeenCalledWith({
      condition: null,
    });
  });

  it("renders a clear all button when the filters are two or more", () => {
    const searchParams = withSearchParams([
      ["color", "W"],
      ["condition", "NEAR_MINT"],
    ]);

    jest.spyOn(navigation, "useSearchParams").mockReturnValue(searchParams);

    render(<AppliedFilters />);

    const buttonElement = screen.getByRole("button", { name: "Clear all" });

    expect(buttonElement).toBeInTheDocument();
  });

  it("does not render a clear all button when there are less than two filters", () => {
    const searchParams = withSearchParams([["color", "W"]]);

    jest.spyOn(navigation, "useSearchParams").mockReturnValue(searchParams);

    render(<AppliedFilters />);

    const buttonElement = screen.queryByRole("button", { name: "Clear all" });

    expect(buttonElement).not.toBeInTheDocument();
  });

  it("removes all filters from the search params when a user clicks on the clear all button", () => {
    const searchParams = withSearchParams([
      ["color", "W"],
      ["condition", "NEAR_MINT"],
    ]);

    jest.spyOn(navigation, "useSearchParams").mockReturnValue(searchParams);

    render(<AppliedFilters />);

    const buttonElement = screen.getByRole("button", { name: "Clear all" });
    buttonElement.click();

    expect(setSearchParams).toHaveBeenCalledWith({
      color: null,
      condition: null,
    });
  });

  it("keeps the other values of a filter when a user removes one of them", () => {
    const searchParams = withSearchParams([
      ["color", "W"],
      ["color", "U"],
    ]);

    jest.spyOn(navigation, "useSearchParams").mockReturnValue(searchParams);

    render(<AppliedFilters />);

    screen.getByRole("button", { name: "Color: White" }).click();

    expect(setSearchParams).toHaveBeenCalledWith({ color: ["U"] });
  });
});
