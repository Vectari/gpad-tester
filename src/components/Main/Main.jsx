import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import styled from "styled-components";
import { Theme } from "../../styles/Theme";

const StyledUl = styled.ul`
  display: grid;
  grid-template-columns: repeat(4, auto);
  justify-content: center;
  border-radius: 0 0 0.5rem 0.5rem;
  font-size: 1.1rem;
  background-color: ${Theme.interface};

  @media (max-width: 765px) {
    grid-template-columns: repeat(2, auto);
  }

  a {
    display: block;
    width: 11rem;
    height: 100%;
    padding: 1rem;
    color: ${Theme.logo};
    border-top: 3px solid ${Theme.interface};
    transition: all 0.2s ease-in-out;
  }

  a.active {
    border-top-color: ${Theme.primary};
  }
`;

const StyledConnected = styled.p`
  color: ${Theme.connected};
`;

const StyledNotFound = styled.p`
  color: ${Theme.disconnected};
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
      <StyledUl>
        {PLAYERS.map(({ number, path }, i) => (
          <li key={number}>
            <NavLink
              to={path}
              className={pathname === path ? "active" : ""}
              end
            >
              Gamepad #{number}
              {connected[i] ? (
                <StyledConnected>Connected</StyledConnected>
              ) : (
                <StyledNotFound>Not found</StyledNotFound>
              )}
            </NavLink>
          </li>
        ))}
      </StyledUl>
      <Outlet />
    </>
  );
}
