import styled, { css, keyframes } from 'styled-components';

import { colors } from '../../theme';

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const buttonStyles = css`
  min-height: 48px;
  padding: 10px 24px;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.25;
  background-color: ${colors.ink};
  color: ${colors.paper};
  border: 1px solid ${colors.ink};
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: background-color 180ms ease, border-color 180ms ease,
    color 180ms ease;

  &:hover:not(:disabled) {
    background-color: ${colors.accent};
    border-color: ${colors.accent};
    color: ${colors.paper};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.55;
  }
`;

export const BaseButton = styled.button`
  ${buttonStyles}
`;

export const InvertedButton = styled.button`
  ${buttonStyles}
  background-color: transparent;
  color: ${colors.ink};
`;

export const LoadingSpinner = styled.div`
  width: 24px;
  height: 24px;
  border: 3px solid ${colors.line};
  border-radius: 50%;
  border-top-color: ${colors.accent};
  animation: ${spin} 1s linear infinite;
`;
