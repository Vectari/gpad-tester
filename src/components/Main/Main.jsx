import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import styled from "styled-components";
import { Theme } from "../../styles/Theme";

const TabsBar = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 12px 16px 0;
  background-color: #f3f4f6;
`;

const StyledUl = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  width: 100%;
  max-width: 1280px;

  @media (max-width: 765px) {
    justify-content: center;
  }

  a {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 16px;
    font-size: 0.9rem;
    color: #1c1f23;
    background-color: ${Theme.white};
    border: 1px solid #d7dae0;
    border-radius: 10px;
  }

  a.active {
    color: ${Theme.white};
    background-color: ${Theme.interface};
    border-color: ${Theme.interface};
  }
`;

const StatusDot = styled.span`
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background-color: ${(props) =>
    props.$connected ? Theme.connected : Theme.disconnected};
`;

const PLAYERS = [
  { number: 1, path: "/" },
  { number: 2, path: "/main/two" },
  { number: 3, path: "/main/three" },
  { number: 4, path: "/main/four" },
];

export function Main() {
  const { pathname } = useLocation();
  const [connected, setConnected] = useState([false, false, false, false]);

  useEffect(() => {
    const interval = setInterval(() => {
      const gamepads = navigator.getGamepads();
      const next = PLAYERS.map((_, i) => Boolean(gamepads[i]?.connected));
      // Re-render only when a connection status changes
      setConnected((prev) =>
        prev.every((value, i) => value === next[i]) ? prev : next,
      );
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <TabsBar>
        <StyledUl>
          {PLAYERS.map(({ number, path }, i) => {
            const status = connected[i] ? "Connected" : "Not found";
            return (
              <li key={number}>
                <NavLink
                  to={path}
                  className={pathname === path ? "active" : ""}
                  title={status}
                  aria-label={`Gamepad #${number}: ${status}`}
                  end
                >
                  <StatusDot $connected={connected[i]} />
                  Gamepad #{number}
                </NavLink>
              </li>
            );
          })}
        </StyledUl>
      </TabsBar>
      <Outlet />
    </>
  );
}
