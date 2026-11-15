import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import Grammar from "@/pages/Grammar";
import { questionsFor, normaliseAnswer } from "@/data/grammarCurriculum";

vi.mock("@/contexts/UserContext", () => ({ useUser: () => ({ user: null }) }));
vi.mock("@/lib/coins", () => ({ awardCoins: vi.fn() }));
vi.mock("@/lib/activityLog", () => ({ logActivity: vi.fn() }));

beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe("Grammar practice", () => {
  it("records a complete session once and restores its score after remount", () => {
    const renderPage = () => render(<MemoryRouter><Grammar /></MemoryRouter>);
    const page = renderPage();
    fireEvent.click(screen.getAllByRole("button", { name: /Open lesson/ })[0]);
    fireEvent.click(screen.getByRole("button", { name: /Practise this topic/ }));
    const questions = questionsFor("Present Simple");
    for (const question of questions) {
      if (question.options) {
        const option = screen.getAllByRole("button").find(b => b.textContent?.endsWith(question.correctAnswer));
        if (!option) throw new Error("Correct option unavailable");
        fireEvent.click(option);
      } else {
        fireEvent.change(screen.getByRole("textbox", { name: "Your corrected sentence" }), { target: { value: question.correctAnswer } });
        fireEvent.click(screen.getByRole("button", { name: "Check answer" }));
      }
      fireEvent.click(screen.getByRole("button", { name: /Next question|See results/ }));
    }
    const stored = JSON.parse(localStorage.getItem("grammar-progress-v1") ?? "{}");
    expect(stored["Present Simple"].attempts).toBe(questions.length);
    expect(stored["Present Simple"].correct).toBe(questions.length);
    expect(stored["Present Simple"].sessions).toBe(1);
    page.unmount();
    renderPage();
    expect(screen.getByText("100%")).toBeInTheDocument();
  });

  it("accepts equivalent sentence punctuation but rejects an incorrect verb", () => {
    expect(normaliseAnswer("  She studies every day. ")).toBe(normaliseAnswer("she studies every day"));
    expect(normaliseAnswer("She study every day")).not.toBe(normaliseAnswer("She studies every day"));
  });
});