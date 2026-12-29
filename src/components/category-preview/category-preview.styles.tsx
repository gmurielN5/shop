import styled from 'styled-components';
import { Link } from 'react-router-dom';

import { colors, gutter } from '../../theme';

export const CategoryPreviewContainer = styled.section`
  max-width: 1440px;
  margin: 0 auto;
  padding: clamp(32px, 5vw, 64px) ${gutter};
`;

export const Heading = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px 24px;
  margin-bottom: 24px;
`;

export const Title = styled(Link)`
  font-size: clamp(38px, 4.6vw, 60px);
  &::first-letter {
    text-transform: uppercase;
  }
  display: inline-block;
`;

export const ViewAll = styled(Link)`
  padding: 8px 0;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 5px;

  &:hover {
    color: ${colors.accent};
  }
`;
