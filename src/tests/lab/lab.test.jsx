import { render, screen } from "@testing-library/react";
import { afterAll, beforeAll, beforeEach, expect } from "vitest";
import Status from "./Status";
import userEvent from "@testing-library/user-event";
import HeroesFromAPI from "./Heroes";
import { server } from "../../mocks/server";

describe("Status component", () => {
  beforeEach(() => {
    render(<Status />);
  });
  test('should render "🔴 Offline" and the toggle button on initial render', () => {
    const status = screen.queryByText(/offline/i);
    expect(status).toBeInTheDocument();
  });

  test('should switch to "🟢 Online" when button is clicked once', async () => {
    const user = userEvent.setup();
    const button = screen.queryByRole("button");
    await user.click(button);
    const status = screen.queryByText(/online/i);
    expect(status).toBeInTheDocument();
  });

  test('should switch back to "🔴 Offline" when button is clicked twice', async () => {
    const user = userEvent.setup();
    const button = screen.queryByRole("button");
    await user.click(button);
    await user.click(button);
    const status = screen.queryByText(/offline/i);
    expect(status).toBeInTheDocument();
  });
});

describe("HeroesFromAPI component", () => {
  beforeEach(() => {
    render(<HeroesFromAPI />);
  });
  beforeAll(() => {
    server.listen();
  });
  afterAll(() => {
    server.close();
  });
  
  test('should display "No heroes available" when API returns an empty list', () => {
    const noHeroes = screen.queryByText(/no heroes/i);
    expect(noHeroes).toBeInTheDocument();
  });

  test("should render a list of heroes after successful API fetch", async () => {
    const heroesList = await screen.findByRole("list");
    expect(heroesList).toBeInTheDocument();
    // Will fail when the API returns error
    // If we change the status to 200 in the server.js file this test will pass
    const heroItems = await screen.findAllByRole("listitem");
    expect(heroItems).toHaveLength(3);
  });

  test("BONUS: should display an error message when API request fails with status 500", async () => {
    // this test will pass with the current server.js configuration with status 500 error
      const errorMessage =await screen.findByText(/failed/i);
      expect(errorMessage).toBeInTheDocument();
  });
});
