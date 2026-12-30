import styled from 'styled-components';

import { colors, media } from '../../theme';

export const CheckoutItemContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 20px 0;
  border-top: 1px solid ${colors.line};

  ${media.small} {
    gap: 14px;
  }
`;

export const ImageContainer = styled.div`
  flex-shrink: 0;
  width: 120px;
  height: 120px;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  ${media.small} {
    width: 80px;
    height: 80px;
  }
`;

export const Details = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

export const Name = styled.span`
  display: block;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.3;

  &::first-letter {
    text-transform: uppercase;
  }
`;

export const Quantity = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid ${colors.line};
`;

export const Arrow = styled.button`
  width: 40px;
  height: 44px;
  padding: 0;
  border: none;
  background: none;
  font-size: 20px;
  cursor: pointer;

  &:hover {
    color: ${colors.accent};
  }
`;

export const Value = styled.span`
  min-width: 24px;
  text-align: center;
  font-variant-numeric: tabular-nums;
`;

export const RemoveButton = styled.button`
  padding: 8px 0;
  border: none;
  background: none;
  color: ${colors.muted};
  text-decoration: underline;
  text-underline-offset: 4px;
  cursor: pointer;

  &:hover {
    color: ${colors.accent};
  }
`;
