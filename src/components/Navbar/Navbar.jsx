import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import styled from "styled-components";
import { Theme } from "../../styles/Theme";
import { FaCheckCircle, FaHome, FaInfoCircle, FaTools } from "react-icons/fa";
import { GrGamepad } from "react-icons/gr";
import { RiCrosshair2Line } from "react-icons/ri";

const StyledNav = styled.nav`
  display: flex;
  justify-content: center;
  background-color: ${Theme.interface};
  border-bottom: 1px solid ${Theme.secondary};
  width: 100%;
`;

const MenuWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: 1100px;
  padding: 0.6rem 2rem;

  @media (max-width: 765px) {
    flex-direction: column;
    gap: 0.8rem;
    padding: 1rem;
  }
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 1.3rem;
  font-weight: 600;
  color: ${Theme.logo};
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 3rem;

  @media (max-width: 765px) {
    gap: 1.2rem;
  }

  a {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    color: ${Theme.white};
    text-decoration: none;
    font-size: 1.1rem;
    border-bottom: 3px solid transparent;
    transition: all 0.2s ease-in-out;

    &.active {
      border-bottom-color: ${Theme.primary};
    }
  }
`;

const SpanText = styled.span`
  @media (max-width: 900px) {
    display: none;
  }
`;

export function Navbar() {
  const location = useLocation();
  const [activeLink, setActiveLink] = useState("");

  useEffect(() => {
    setActiveLink(location.pathname);
  }, [location]);

  return (
    <StyledNav>
      <MenuWrapper>
        <Logo>
          <GrGamepad />
          <span>GPadTester.com</span>
        </Logo>

        <NavLinks>
          <NavLink
            to="/"
            className={
              activeLink === "/" || activeLink.startsWith("/main")
                ? "active"
                : ""
            }
            aria-label="Main"
          >
            <FaHome />
            <SpanText>Main</SpanText>
          </NavLink>

          <NavLink
            to="/calibration"
            className={activeLink === "/calibration" ? "active" : ""}
            aria-label="Calibration"
          >
            <RiCrosshair2Line />
            <SpanText>Calibration</SpanText>
          </NavLink>

          <NavLink
            to="/ps-controller-test"
            className={activeLink === "/ps-controller-test" ? "active" : ""}
            aria-label="PlayStation Test"
          >
            <FaCheckCircle />
            <SpanText>PS Test</SpanText>
          </NavLink>

          <NavLink
            to="/guides"
            className={activeLink.startsWith("/guides") ? "active" : ""}
            aria-label="Guides"
          >
            <FaTools />
            <SpanText>Guides</SpanText>
          </NavLink>

          <NavLink
            to="/about"
            className={activeLink === "/about" ? "active" : ""}
            aria-label="About"
          >
            <FaInfoCircle />
            <SpanText>About</SpanText>
          </NavLink>
        </NavLinks>
      </MenuWrapper>
    </StyledNav>
  );
}
