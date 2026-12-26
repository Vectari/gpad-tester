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

export const Step = styled.button`
  font: inherit;
  font-size: 0.9rem;
  width: 100%;
  display: flex;
  justify-content: space-between;
  gap: 8px;
  padding: 9px 12px;
  text-align: left;
  color: inherit;
  background-color: ${(props) => (props.$active ? "#eceef1" : "transparent")};
  border: 1px solid ${(props) => (props.$active ? "#80868f" : "transparent")};
  border-radius: 8px;

  span:last-child {
    font-weight: 700;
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
  grid-template-columns: repeat(auto-fill, minmax(78px, 1fr));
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
  height: 54px;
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
