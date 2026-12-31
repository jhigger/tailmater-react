import * as React from "react";
import {
  Button,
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
} from "@tailmater/react";

import { Demo } from "./Showcase";

// With this, the first question is already there before the page has loaded its JavaScript.
const questions = [
  { name: "place", required: true, choices: [{ value: "lake" }, { value: "sea" }] },
  { name: "bring", choices: [{ value: "food" }, { value: "tent" }, { value: "games" }] },
  { name: "wish" },
];

export function QuestionnaireDemo() {
  const [answers, setAnswers] = React.useState<string[]>();
  const resultRef = React.useRef<HTMLParagraphElement>(null);

  // The button that people pressed is gone, so the focus needs a new place.
  React.useEffect(() => {
    if (answers) resultRef.current?.focus();
  }, [answers]);

  return (
    <Demo title="Questionnaire" className="min-h-[420px] w-[400px] max-w-full">
      {answers ? (
        <div className="flex flex-col items-start gap-4">
          <p ref={resultRef} tabIndex={-1} className="outline-none">
            Thanks! Your answers: {answers.join(", ")}
          </p>
          <Button variant="outline" onClick={() => setAnswers(undefined)}>
            Start again
          </Button>
        </div>
      ) : (
        <Questionnaire
          aria-label="Plan a trip"
          items={questions}
          shortcuts="letters"
          onSubmit={(event) => {
            event.preventDefault();
            setAnswers([...new FormData(event.currentTarget).values()].map(String));
          }}
        >
          <QuestionnaireProgress />
          <QuestionnaireItem name="place" required>
            <QuestionnaireTitle>Where do you want to go?</QuestionnaireTitle>
            <QuestionnaireDescription>You can still change it later</QuestionnaireDescription>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="lake">
                The lake
                <QuestionnaireChoiceDescription>
                  Two hours by train, quiet
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
              <QuestionnaireChoice value="sea">
                The sea
                <QuestionnaireChoiceDescription>
                  Three hours by car, more to do
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>
          <QuestionnaireItem name="bring" multiple>
            <QuestionnaireTitle>What can you bring?</QuestionnaireTitle>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="food">Food</QuestionnaireChoice>
              <QuestionnaireChoice value="tent">A tent</QuestionnaireChoice>
              <QuestionnaireChoice value="games">Games</QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireInput aria-label="Something else" placeholder="Something else" />
            <QuestionnaireError />
          </QuestionnaireItem>
          <QuestionnaireItem name="wish">
            <QuestionnaireTitle id="wish-title">Is there anything else?</QuestionnaireTitle>
            <QuestionnaireInput aria-labelledby="wish-title" />
            <QuestionnaireError>Write something or skip this question.</QuestionnaireError>
          </QuestionnaireItem>
          <QuestionnaireActions>
            <QuestionnairePrevious />
            <QuestionnaireSkip />
            <QuestionnaireNext />
            <QuestionnaireSubmit />
          </QuestionnaireActions>
        </Questionnaire>
      )}
    </Demo>
  );
}
