import styled from 'styled-components';

import { colors, gutter } from '../../theme';

export const CartDropdownContainer = styled.div`
  position: absolute;
  top: 100%;
  right: ${gutter};
  z-index: 5;
  width: min(360px, calc(100vw - 32px));
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px;
  background-color: ${colors.paper};
  border: 1px solid ${colors.ink};
`;

export const EmptyMessage = styled.span`
  padding: 32px 0;
  text-align: center;
  color: ${colors.muted};
`;

export const CartItems = styled.div`
  max-height: min(320px, 50vh);
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
`;

export const Subtotal = styled.div`
  display: flex;
  justify-content: space-between;
  padding-top: 16px;
  border-top: 1px solid ${colors.line};
  font-weight: 600;
`;
