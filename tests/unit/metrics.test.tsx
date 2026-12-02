import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Metrics } from "@/components/sections/Metrics";
import { Services } from "@/components/sections/Services";
import { getContent } from "@/content";

const pt = getContent("pt");
const en = getContent("en");

describe("Metrics", () => {
  it("renders the three fixed values and the live contributions", () => {
    render(<Metrics metrics={pt.metrics} contributions={3329} locale="pt" title={pt.ui.metricsTitle} />);
    for (const v of ["1.868", "−70%", "19/20", "3.300+"]) {
      expect(screen.getByText(v)).toBeInTheDocument();
    }
  });

  it("shows the context of every metric", () => {
    render(<Metrics metrics={pt.metrics} contributions={3329} locale="pt" title={pt.ui.metricsTitle} />);
    for (const m of pt.metrics) expect(screen.getByText(m.context)).toBeInTheDocument();
  });

  it("falls back to the floor when contributions are unknown", () => {
    render(<Metrics metrics={en.metrics} contributions={undefined} locale="en" title={en.ui.metricsTitle} />);
    expect(screen.getByText("3,300+")).toBeInTheDocument();
  });
});

describe("Services", () => {
  it("lists the four services with their text", () => {
    render(<Services services={pt.services} title={pt.ui.servicesTitle} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
    expect(screen.getByRole("heading", { name: "Agentes de IA" })).toBeInTheDocument();
  });
});
