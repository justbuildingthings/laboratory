import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import RootLayout from "../app/layout";
import Home from "../app/page";

describe("application shell", () => {
  it("renders the home page inside the root document", () => {
    const markup = renderToStaticMarkup(
      <RootLayout><Home /></RootLayout>,
    );

    expect(markup).toContain('<html lang="en">');
    expect(markup).toContain("<h1>Laboratory</h1>");
  });
});
