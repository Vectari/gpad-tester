import styled, { keyframes } from "styled-components";
import { Theme } from "../../styles/Theme";

export const TesterSection = styled.section`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 16px 16px;
  margin-bottom: 2rem;
  background-color: #f3f4f6;
  color: #1c1f23;

  /* The waiting screen keeps room for the whole tester, so the text below
     does not jump when a gamepad connects (layout shift). On narrow screens
     the tester is tall, so the text simply starts off screen. */
  min-height: 100vh;

  /* Height of the connected tester: the drawing plus everything around it */
  @media (min-width: 1101px) {
    min-height: calc(clamp(300px, 100vh - 330px, 440px) + 225px);
  }
`;

export const InfoBar = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
  max-width: 1280px;
  margin-bottom: 8px;
`;

export const GamepadId = styled.p`
  flex: 1;
  min-width: 0;
  font-size: 0.85rem;
  color: #5b616b;
  text-align: right;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const TesterGrid = styled.div`
  display: grid;
  grid-template-columns: 340px minmax(0, 1fr) 300px;
  grid-template-areas: "left pad right";
  flex-grow: 1;
  gap: 14px;
  width: 100%;
  max-width: 1280px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-areas:
      "pad pad"
      "left right";
  }

  @media (max-width: 765px) {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas:
      "pad"
      "left";
  }
`;

export const Column = styled.div`
  grid-area: ${(props) => props.$area};
  display: flex;
  flex-direction: column;
  gap: 14px;

  @media (max-width: 765px) {
    display: ${(props) => (props.$hideOnMobile ? "none" : "flex")};
  }
`;

export const Card = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex-grow: ${(props) => (props.$grow ? 1 : 0)};
  padding: 14px 16px;
  background-color: ${Theme.white};
  border: 1px solid #e1e4e8;
  border-radius: 14px;

  h2 {
    font-size: 1rem;
  }
`;

export const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`;

export const SmallButton = styled.button`
  font: inherit;
  font-size: 0.8rem;
  padding: 6px 10px;
  background-color: ${Theme.white};
  color: #1c1f23;
  border: 1px solid #c9ced6;
  border-radius: 8px;

  &:hover {
    background-color: #eceef1;
  }

  ${(props) =>
    props.$active
      ? "&, &:hover { color: #ffffff; background-color: #2c2c2c; border-color: #2c2c2c; }"
      : ""}
`;

export const PrimaryButton = styled.button`
  font: inherit;
  font-weight: 500;
  height: 42px;
  background-color: ${Theme.interface};
  color: ${Theme.white};
  border: 1px solid ${Theme.interface};
  border-radius: 10px;

  &:hover {
    background-color: #454545;
  }
`;

export const PadCard = styled(Card)`
  grid-area: pad;
  align-items: center;
  justify-content: space-between;
`;

export const PadGraphic = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;

  /* The graphic grows and shrinks with the height of the window */
  svg {
    width: 100%;
    height: clamp(300px, calc(100vh - 330px), 440px);
  }

  @media (max-width: 765px) {
    svg {
      height: auto;
      /* The tall Joy-Con drawing is lower, so it stays smaller than the
         drawing on the waiting screen (LCP) */
      max-height: ${({ $tall }) => ($tall ? "300px" : "360px")};
    }
  }
`;

export const VariantSwitch = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: #5b616b;
`;

export const ButtonsGrid = styled.div`
  display: grid;
  /* A Joy-Con pair has 22 buttons, 11 columns keep them in two rows */
  grid-template-columns: repeat(${({ $columns = 9 }) => $columns}, minmax(0, 1fr));
  gap: 6px;
  width: 100%;

  /* Narrower tiles need smaller text, so "Capture" fits */
  > div b {
    font-size: ${({ $columns }) => ($columns > 9 ? "0.75rem" : null)};
  }

  @media (max-width: 765px) {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
`;

export const ButtonTile = styled.div.attrs((props) => ({
  // Inline style, because the value changes many times per second
  style: {
    backgroundColor: `rgba(44, 44, 44, ${props.$value})`,
    color: props.$value > 0.4 ? Theme.white : "#1c1f23",
  },
}))`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 44px;
  border: 1px solid #c9ced6;
  border-radius: 8px;
  overflow: hidden;

  b {
    font-size: 0.9rem;
    line-height: 1.2;
    white-space: nowrap;
  }

  small {
    font-size: 0.65rem;
    opacity: 0.75;
  }
`;

export const TriggerRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.9rem;

  span {
    width: 26px;
  }

  > div {
    flex-grow: 1;
    height: 14px;
    background-color: #eceef1;
    border-radius: 7px;
    overflow: hidden;
  }

  > div > div {
    height: 100%;
    background-color: ${Theme.interface};
  }

  b {
    width: 2.4rem;
    text-align: right;
    font-variant-numeric: tabular-nums;
  }
`;

export const HistoryBox = styled.div`
  position: relative;
  flex: 1 1 0;
  min-height: 90px;
`;

// Absolute position keeps a long history from stretching the whole tester
export const HistoryList = styled.ul`
  position: absolute;
  inset: 0;
  overflow-y: auto;
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 6px;
`;

export const HistoryItem = styled.li`
  min-width: 2rem;
  padding: 4px 9px;
  font-size: 0.85rem;
  text-align: center;
  background-color: #eceef1;
  border-radius: 8px;
`;

export const CheckboxLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9rem;
`;

export const Hint = styled.p`
  font-size: 0.75rem;
  color: #5b616b;
`;

export const MobileInfo = styled.p`
  text-align: center;
  margin: 0.5rem 1rem 1rem;
  color: ${Theme.disconnected};
  font-size: 1.1rem;
  font-weight: bold;

  &::before {
    content: "The mobile version is limited. For a full test, use the desktop.";
  }

  @media (min-width: 769px) {
    display: none;
  }
`;

export const LoaderBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  flex-grow: 1;
  width: 100%;
  max-width: 1280px;
  padding: 1rem 1rem 1.5rem;
  text-align: center;
  background-color: ${Theme.white};
  border: 1px solid #e1e4e8;
  border-radius: 14px;

  @media (min-width: 766px) {
    justify-content: center;
  }
`;

const padFade = keyframes`
  0%,
  19% {
    opacity: 1;
  }
  25%,
  94% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
`;

// Drawings of gamepads that slowly change into each other. The first one is a
// little bigger than PadGraphic and the others are smaller than the first one,
// so Chrome does not count any later drawing as the largest paint (LCP).
export const WaitingPad = styled.div`
  width: 100%;
  max-width: 660px;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  opacity: 0.35;

  > div {
    grid-area: 1 / 1;
    display: flex;
    justify-content: center;
    opacity: 0;
    animation: ${padFade} 24s linear infinite;
  }

  > div:nth-child(1) {
    opacity: 1;
  }

  > div:nth-child(n + 2) {
    transform: scale(0.94);
  }

  > div:nth-child(2) {
    animation-delay: -18s;
  }

  > div:nth-child(3) {
    animation-delay: -12s;
  }

  > div:nth-child(4) {
    animation-delay: -6s;
  }

  @media (prefers-reduced-motion: reduce) {
    > div {
      animation: none;
    }
  }

  svg {
    flex-shrink: 0;
    width: 104%;
    height: clamp(312px, calc(100vh - 315px), 455px);
  }

  @media (max-width: 765px) {
    svg {
      height: auto;
      max-height: 375px;
    }
  }
`;

export const ConnectInfo = styled.p`
  font-size: 1.5rem;
  font-weight: bold;

  &::after {
    content: "Connect gamepad via Bluetooth and press any key";
  }

  @media (min-width: 769px) {
    &::after {
      content: "Connect gamepad via USB or Bluetooth and press any key";
    }
  }
`;

export const ConnectionIcons = styled.div`
  display: flex;
  gap: 20px;

  svg {
    width: auto;
    height: 40px;
  }

  @media (max-width: 765px) {
    display: none;
  }
`;
