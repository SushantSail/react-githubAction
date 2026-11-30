// @vitest-environment jsdom

import { afterEach, expect, test } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import App from "./App.jsx";

afterEach(cleanup);

test("shows the empty state when there are no tasks", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", { name: "To-Do List" }),
  ).toBeInTheDocument();
  expect(screen.getByText("No tasks added yet.")).toBeInTheDocument();
});

test("adds a task and clears the input", async () => {
  const user = userEvent.setup();
  render(<App />);

  const input = screen.getByPlaceholderText("Add a new task");
  await user.type(input, "Buy groceries");
  await user.click(screen.getByRole("button", { name: "Add" }));

  expect(screen.getByText("Buy groceries")).toBeInTheDocument();
  expect(input).toHaveValue("");
  expect(screen.queryByText("No tasks added yet.")).not.toBeInTheDocument();
});

test("does not add an empty or whitespace-only task", async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole("button", { name: "Add" }));
  const input = screen.getByPlaceholderText("Add a new task");
  await user.type(input, "   ");
  await user.click(screen.getByRole("button", { name: "Add" }));

  expect(screen.getByText("No tasks added yet.")).toBeInTheDocument();
});

test("deletes a task", async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.type(screen.getByPlaceholderText("Add a new task"), "Wash dishes");
  await user.click(screen.getByRole("button", { name: "Add" }));
  await user.click(screen.getByRole("button", { name: "Delete Wash dishes" }));

  expect(screen.queryByText("Wash dishes")).not.toBeInTheDocument();
  expect(screen.getByText("No tasks added yet.")).toBeInTheDocument();
});

test("resets all tasks", async () => {
  const user = userEvent.setup();
  render(<App />);

  const input = screen.getByPlaceholderText("Add a new task");
  await user.type(input, "First task");
  await user.click(screen.getByRole("button", { name: "Add" }));
  await user.type(input, "Second task");
  await user.click(screen.getByRole("button", { name: "Add" }));
  await user.click(screen.getByRole("button", { name: "Reset" }));

  expect(screen.queryByText("First task")).not.toBeInTheDocument();
  expect(screen.queryByText("Second task")).not.toBeInTheDocument();
  expect(screen.getByText("No tasks added yet.")).toBeInTheDocument();
});
