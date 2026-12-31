import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "./questionnaire";

function Trip({ onAnswers }: { onAnswers?: (answers: [string, unknown][]) => void }) {
  return (
    <Questionnaire
      aria-label="Trip"
      shortcuts="letters"
      onSubmit={(event) => {
        event.preventDefault();
        onAnswers?.([...new FormData(event.currentTarget)]);
      }}
    >
      <QuestionnaireProgress />
      <QuestionnaireItem name="place" required>
        <QuestionnaireTitle>Where to?</QuestionnaireTitle>
        <QuestionnaireDescription>Choose one</QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="lake">
            The lake
            <QuestionnaireChoiceDescription>Two hours away</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="sea">The sea</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="bring" multiple>
        <QuestionnaireTitle>What do you bring?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="food">Food</QuestionnaireChoice>
          <QuestionnaireChoice value="tent">A tent</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireInput aria-label="Something else" />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  );
}

describe("Questionnaire", () => {
  it("asks for an answer, then goes to the next question and submits all", async () => {
    const user = userEvent.setup();
    const onAnswers = vi.fn();
    const { container } = render(<Trip onAnswers={onAnswers} />);
    expect(screen.getByRole("progressbar").getAttribute("aria-valuetext")).toBe("Question 1 of 2");
    expect(screen.queryByRole("button", { name: "Skip" })).toBeNull();
    await expectAccessible(container);

    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByRole("alert").textContent).toBe("Choose an answer to continue.");
    await expectAccessible(container);

    await user.click(screen.getByRole("radio", { name: /The lake/ }));
    expect(screen.queryByRole("alert")).toBeNull();
    await user.click(screen.getByRole("button", { name: "Next" }));
    const second = screen.getByRole("group", { name: "What do you bring?" });
    await waitFor(() => expect(document.activeElement).toBe(second));
    await expectAccessible(container);

    await user.click(screen.getByRole("checkbox", { name: "Food" }));
    await user.type(screen.getByRole("textbox", { name: "Something else" }), "A kite");
    await user.click(screen.getByRole("button", { name: "Submit" }));
    expect(onAnswers).toHaveBeenCalledWith([
      ["place", "lake"],
      ["bring", "food"],
      ["bring", "A kite"],
    ]);
  });

  it("selects a choice with its letter, and shows the letter", async () => {
    const user = userEvent.setup();
    render(<Trip />);
    const sea = screen.getByRole("radio", { name: "The sea" });
    expect(sea.closest("label")?.textContent).toBe("The seaB");
    screen.getByRole<HTMLInputElement>("radio", { name: /The lake/ }).focus();
    await user.keyboard("b");
    expect((sea as HTMLInputElement).checked).toBe(true);
  });

  it("fills the line up to the last question", async () => {
    const user = userEvent.setup();
    const { container } = render(<Trip />);
    const getParts = () =>
      [...container.querySelectorAll<HTMLElement>("[data-slot=questionnaire-progress-track] > *")]
        .map((part) => part.style.flexGrow)
        .join(" ");
    expect(getParts()).toBe("1 1");
    await user.click(screen.getByRole("radio", { name: "The sea" }));
    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(getParts()).toBe("2 0");
  });
});
