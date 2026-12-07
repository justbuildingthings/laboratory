import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { App } from "./App";
import { LanguageProvider } from "./lib/i18n";

describe("App", () => {
  it("shows the home page at /", () => {
    render(
      <LanguageProvider>
        <MemoryRouter initialEntries={["/"]}>
          <App />
        </MemoryRouter>
      </LanguageProvider>,
    );
    expect(screen.getByText("Laboratory")).toBeInTheDocument();
    expect(screen.getByText("The app is running.")).toBeInTheDocument();
  });
});
