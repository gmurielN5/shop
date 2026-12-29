import styled from 'styled-components';

import { colors, gutter } from '../../theme';

export const FooterContainer = styled.footer`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px 48px;
  margin-top: auto;
  padding: 40px ${gutter};
  background-color: ${colors.footer};
  color: ${colors.paper};

  p {
    max-width: 52ch;
  }
`;

export const SourceLink = styled.a`
  padding: 8px 0;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 5px;

  &:focus-visible {
    outline-color: ${colors.paper};
  }
`;
