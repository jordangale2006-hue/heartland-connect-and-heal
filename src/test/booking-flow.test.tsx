import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import BlogArticleContent from "@/components/BlogArticleContent";
import Header from "@/components/Header";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import BookAppointment from "@/pages/BookAppointment";
import { SCHEDULING_URL } from "@/lib/booking";

afterEach(cleanup);

describe("scheduler-only booking", () => {
  it("sends header booking directly to the existing scheduler", () => {
    render(<MemoryRouter><Header /></MemoryRouter>);
    expect(screen.getByRole("link", { name: "Book Appointment" })).toHaveAttribute("href", SCHEDULING_URL);
  });

  it("sends floating mobile booking directly to the scheduler without a dialog provider", () => {
    render(<MemoryRouter><StickyMobileCTA /></MemoryRouter>);
    expect(screen.getByRole("link", { name: "Book Appointment" })).toHaveAttribute("href", SCHEDULING_URL);
  });

  it.each([
    "[[CTA|Request a first visit|/book]]",
    "[Request Appointment](/book)",
  ])("routes legacy stored article booking directly without changing the article: %s", (content) => {
    render(<MemoryRouter><BlogArticleContent content={content} /></MemoryRouter>);
    expect(screen.getByRole("link", { name: "Book Appointment" })).toHaveAttribute("href", SCHEDULING_URL);
  });

  it("keeps condition links internal when normalizing article booking", () => {
    render(<MemoryRouter><BlogArticleContent content="[Learn about OCD](/conditions/ocd)" /></MemoryRouter>);
    expect(screen.getByRole("link", { name: "Learn about OCD" })).toHaveAttribute("href", "/conditions/ocd");
  });

  it("opens the same scheduler on /book without an appointment request form", () => {
    const { container } = render(<HelmetProvider><MemoryRouter><BookAppointment /></MemoryRouter></HelmetProvider>);
    expect(screen.getByTitle("Book Appointment — OptiMantra scheduler")).toHaveAttribute("src", SCHEDULING_URL);
    expect(container.querySelector("main form")).toBeNull();
    expect(screen.getByRole("link", { name: "Book Appointment" })).toHaveAttribute("href", SCHEDULING_URL);
  });
});