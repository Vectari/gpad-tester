import { Link } from "react-router-dom";
import styled from "styled-components";
import { Theme } from "../../styles/Theme";

const PromoLink = styled(Link)`
  padding: 6px 14px;
  font-size: 0.85rem;
  font-weight: 500;
  color: ${Theme.white};
  background-color: #1d4ed8;
  border-radius: 8px;

  &:hover {
    background-color: #1e40af;
  }

  @media (max-width: 765px) {
    display: none;
  }
`;

// Shown only when a PlayStation controller is connected
export function FullTestPromo() {
  return (
    <PromoLink to="/ps-controller-test">
      Full PlayStation test: triggers, lights, touchpad, motion and more →
    </PromoLink>
  );
}
