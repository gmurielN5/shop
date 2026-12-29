import styled from 'styled-components';

import { colors, gutter, media } from '../../theme';
import { ViewAll } from '../../components/category-preview/category-preview.styles';

export const CheckoutContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: clamp(32px, 5vw, 64px) ${gutter};

  h1 {
    font-size: clamp(40px, 4.6vw, 60px);
    margin-bottom: 24px;
  }
`;

export const CheckoutLayout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 380px;
  gap: 56px;
  align-items: start;

  ${media.medium} {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
`;

export const Summary = styled.aside`
  padding: 28px;
  background-color: ${colors.neutral};

  ${media.small} {
    padding: 20px;
  }
`;

export const Total = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 24px;
  font-weight: 600;
`;

export const EmptyCart = styled.div`
  font-size: 18px;
`;

export const ShopLink = styled(ViewAll)`
  display: inline-block;
  margin-top: 8px;
`;
