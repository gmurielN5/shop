import styled from 'styled-components';

import { LoadingSpinner } from '../button/button.styles';

export const SpinnerOverlay = styled.div<{ $height: string }>`
  height: ${({ $height }) => $height};
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const SpinnerContainer = styled(LoadingSpinner)`
  width: 48px;
  height: 48px;
`;
