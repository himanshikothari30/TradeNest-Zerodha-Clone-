import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

import Hero from "../Hero";

describe("Hero Component", () => {
  test("renders the hero section with correct content", () => {
    render(<Hero />);

    const heroImage = screen.getByAltText("Home Hero");

    expect(heroImage).toBeInTheDocument();
    expect(heroImage).toHaveAttribute(
      "src",
      "media/images/homeHero.png"
    );

    expect(
      screen.getByText("Invest in everything")
    ).toBeInTheDocument();
  });
});