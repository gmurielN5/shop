import styled from 'styled-components';

import { colors } from '../../theme';

export const CartItemContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;

  img {
    width: 72px;
    height: 72px;
    object-fit: contain;
    flex-shrink: 0;
  }
`;

export const ItemDetails = styled.div`
  display: flex;
  flex-direction: column;

  span:first-child {
    font-weight: 600;

    &::first-letter {
      text-transform: uppercase;
    }
  }

  span:last-child {
    color: ${colors.muted};
  }
`;
