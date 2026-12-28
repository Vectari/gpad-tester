import styled from "styled-components";
import { Theme } from "../../styles/Theme";

export const Page = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  background-color: #f3f4f6;
  color: #1c1f23;
`;

export const Content = styled.div`
  width: 100%;
  max-width: 1100px;
  display: flex;
  flex-direction: column;
  gap: 14px;

  h1 {
    font-size: 1.6rem;
  }
`;

export const Card = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  background-color: ${Theme.white};
  border: 1px solid #e1e4e8;
  border-radius: 14px;
  line-height: 1.5;
`;

export const Layout = styled.div`
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr);
  gap: 14px;
  align-items: start;

  @media (max-width: 765px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const StepList = styled.ol`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const Progress = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.85rem;
  color: #5b616b;
  white-space: nowrap;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;

  small {
    color: #5b616b;
  }
`;

export const IconBadge = styled.span`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  font-size: 1.5rem;
  color: ${Theme.white};
  background-color: ${Theme.interface};
  border-radius: 12px;
`;

export const Center = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 24px;
  padding: 8px 0;
`;

export const ControllerView = styled.div`
  display: flex;
  justify-content: center;

  svg {
    width: 100%;
    max-width: 300px;
    height: 170px;
  }
`;

export const Motor = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 130px;
  height: 130px;
  font-size: 0.85rem;
  color: ${(props) => (props.$active ? Theme.white : "#5b616b")};
  background-color: ${(props) => (props.$active ? Theme.interface : "#eceef1")};
  border-radius: 50%;
  animation: ${(props) => (props.$active ? "shake 0.12s linear infinite" : "none")};

  svg {
    font-size: 1.8rem;
  }

  @keyframes shake {
    25% {
      transform: translateX(-3px);
    }
    75% {
      transform: translateX(3px);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const LightBar = styled.div`
  width: 260px;
  height: 18px;
  border-radius: 9px;
`;

export const Dots = styled.div`
  display: flex;
  gap: 14px;
`;

export const Dot = styled.span`
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background-color: ${(props) => (props.$on ? Theme.interface : "#e1e4e8")};
`;

export const TriggerGauge = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  font-weight: 700;

  > div {
    display: flex;
    align-items: flex-end;
    width: 56px;
    height: 140px;
    overflow: hidden;
    background-color: #eceef1;
    border: 2px solid ${(props) => (props.$active ? Theme.interface : "#e1e4e8")};
    border-radius: 12px;
  }

  > div > div {
    width: 100%;
    background-color: ${Theme.interface};
  }
`;

export const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
  gap: 10px;
`;

const RESULT_COLORS = {
  passed: ["#e7f6e7", "#146c14"],
  failed: ["#fdeaea", "#a61b1b"],
  none: ["#f3f4f6", "#5b616b"],
};

export const SummaryTile = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 14px 8px;
  font-size: 0.85rem;
  text-align: center;
  background-color: ${(props) => RESULT_COLORS[props.$result][0]};
  color: ${(props) => RESULT_COLORS[props.$result][1]};
  border-radius: 12px;

  svg {
    font-size: 1.6rem;
  }
`;

export const Step = styled.button`
  font: inherit;
  font-size: 0.9rem;
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  text-align: left;
  color: inherit;
  background-color: ${(props) => (props.$active ? "#eceef1" : "transparent")};
  border: 1px solid ${(props) => (props.$active ? "#80868f" : "transparent")};
  border-radius: 8px;

  span:first-child {
    display: flex;
    color: #5b616b;
  }

  span:last-child {
    display: flex;
    margin-left: auto;
    color: ${(props) => (props.$result === "failed" ? Theme.disconnected : Theme.connected)};
  }
`;

export const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
`;

export const Button = styled.button`
  font: inherit;
  font-weight: 500;
  padding: 9px 16px;
  color: ${(props) => (props.$primary ? Theme.white : "#1c1f23")};
  background-color: ${(props) => (props.$primary ? Theme.interface : Theme.white)};
  border: 1px solid ${(props) => (props.$primary ? Theme.interface : "#c9ced6")};
  border-radius: 10px;

  &:disabled {
    opacity: 0.45;
    cursor: default;
  }
`;

export const Note = styled.p`
  font-size: 0.85rem;
  color: #5b616b;
`;

export const Warning = styled.p`
  padding: 10px 12px;
  color: #8a3b06;
  background-color: #fff4e5;
  border-radius: 8px;
`;

export const Check = styled.span`
  padding: 4px 10px;
  font-size: 0.85rem;
  border-radius: 8px;
  color: ${(props) => (props.$done ? Theme.white : "#1c1f23")};
  background-color: ${(props) => (props.$done ? Theme.connected : "#eceef1")};
`;

export const Meter = styled.div`
  height: 14px;
  width: 100%;
  overflow: hidden;
  background-color: #eceef1;
  border-radius: 7px;

  div {
    height: 100%;
    background-color: ${Theme.interface};
  }
`;

export const Tiles = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(66px, 1fr));
  gap: 8px;
`;

const TILE_COLORS = {
  idle: ["#ffffff", "#1c1f23"],
  partial: ["#fde68a", "#1c1f23"],
  done: ["#15803d", "#ffffff"],
  pressed: ["#2c2c2c", "#ffffff"],
};

export const Tile = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 48px;
  font-weight: 700;
  color: ${(props) => TILE_COLORS[props.$state][1]};
  background-color: ${(props) => TILE_COLORS[props.$state][0]};
  border: 1px solid #c9ced6;
  border-radius: 8px;

  small {
    font-weight: 400;
    font-size: 0.7rem;
  }
`;

export const Canvas = styled.canvas`
  width: 100%;
  max-width: 560px;
  aspect-ratio: 16 / 9;
  background-color: #eceef1;
  border: 1px solid #c9ced6;
  border-radius: 10px;
`;

export const SensorGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  font-variant-numeric: tabular-nums;

  @media (max-width: 765px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const TriggerGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 220px));
  justify-content: center;
  gap: 16px;
`;

export const TriggerPanel = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 14px 10px;
  border: 2px solid
    ${(props) =>
      props.$done ? Theme.connected : props.$active ? Theme.interface : "#e1e4e8"};
  border-radius: 14px;
  background-color: ${(props) => (props.$active ? "#f7f8fa" : Theme.white)};

  > b {
    font-size: 1.2rem;
  }
`;
