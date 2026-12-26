import styled from "styled-components";
import { Theme } from "../../styles/Theme";

const FaqWrapper = styled.section`
  max-width: 820px;
  margin: 2.5rem auto;

  h2 {
    margin-bottom: 1rem;
    text-align: center;
  }

  details {
    margin-bottom: 0.6rem;
    border: 1px solid #e2e2e2;
    border-radius: 0.6rem;
    background: #fafafa;
    transition: border-color 0.2s ease;

    &:hover,
    &[open] {
      border-color: ${Theme.primary};
    }
  }

  summary {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding: 1rem 1.2rem;
    font-size: 1.1rem;
    font-weight: 500;
    list-style: none;
    cursor: pointer;

    &::-webkit-details-marker {
      display: none;
    }

    &::after {
      content: "+";
      font-size: 1.5rem;
      line-height: 1;
      color: ${Theme.secondary};
    }
  }

  details[open] summary::after {
    content: "−";
  }

  p {
    padding: 0 1.2rem 1.1rem;
    line-height: 1.7;
  }
`;

const QUESTIONS = [
  {
    question: "How do I know if my controller has stick drift?",
    answer:
      "Release both sticks and watch the axis values. If a value stays high, keeps changing, or your character moves without any input, that stick has a problem.",
  },
  {
    question: "Is a resting value of 0.14 normal?",
    answer:
      "I would not call it healthy. Treat it as a warning sign. Some games ignore it, others already move your character, and the problem can get worse at any time.",
  },
  {
    question: "Can calibration fix stick drift?",
    answer:
      "Calibration can correct the center position and range, for example after a stick replacement. It cannot repair a worn or dirty analog module.",
  },
  {
    question: "Why is my controller not detected?",
    answer:
      "Press any button after connecting it, because the browser only shows a controller after input. If nothing happens, try another USB cable (some only charge), another port or another browser. On Linux use USB.",
  },
  {
    question: "Why does a button not respond?",
    answer:
      "The cause can be physical, such as a spilled drink, or electrical, such as a bad contact or a damaged button ribbon cable. Opening the controller shows whether cleaning is enough or a part has to be replaced.",
  },
  {
    question: "Which controllers can I calibrate here?",
    answer:
      "PS4 DualShock 4, PS5 DualSense and DualSense Edge. Calibration needs Windows and a browser with HID support, such as Chrome or Edge.",
  },
  {
    question: "Why is there no vibration on my PS5 controller?",
    answer: "The PS5 vibration test is not supported on Windows.",
  },
  {
    question: "Do I need to install anything?",
    answer:
      "No. The tester runs in your browser. Connect the controller and press a button.",
  },
];

export function Faq() {
  return (
    <FaqWrapper>
      <h2>Frequently Asked Questions</h2>
      {QUESTIONS.map(({ question, answer }) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </FaqWrapper>
  );
}
