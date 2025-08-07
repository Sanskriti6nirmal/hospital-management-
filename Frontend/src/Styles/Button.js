import styled from "styled-components";

export const Button = styled.button`
  display: inline-block;
  font-weight: 500;
  line-height: 1.5;
  text-align: center;
  cursor: pointer;
  user-select: none;
  padding: 0.75rem 1.75rem;
  font-size: 0.95rem;
  border-radius: 9999px; /* fully rounded */
  border: none;
  transition: all 0.2s ease-in-out;

  background: ${(props) => props.bg || "#10B981"}; /* default green */
  color: ${(props) => props.color || "#fff"};

  &:hover {
    filter: brightness(0.9);
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
    filter: brightness(0.85);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;
