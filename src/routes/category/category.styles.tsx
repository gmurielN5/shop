import styled from 'styled-components';
import { NavLink } from 'react-router-dom';

import { colors, gutter, media } from '../../theme';

export const Banner = styled.div<{ $color: string }>`
  position: relative;
  height: clamp(220px, 28vw, 400px);
  overflow: hidden;
  background-color: ${({ $color }) => $color};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 30%;
  }

  ${media.small} {
    height: auto;

    img {
      height: 200px;
    }
  }
`;

export const Title = styled.h1`
  position: absolute;
  top: clamp(20px, 4vw, 48px);
  left: ${gutter};
  font-size: clamp(56px, 7.4vw, 116px);
  line-height: 0.95;
  text-transform: capitalize;

  ${media.small} {
    position: static;
    padding: 20px 16px 12px;
  }
`;

export const CollectionNav = styled.nav`
  display: flex;
  gap: 24px;
  max-width: 1440px;
  margin: 0 auto;
  padding: 16px ${gutter} 0;
`;

export const CollectionLink = styled(NavLink)`
  padding: 10px 0;
  font-weight: 600;
  color: ${colors.muted};
  text-transform: capitalize;
  text-underline-offset: 6px;

  &:hover {
    color: ${colors.accent};
  }

  &.active {
    color: ${colors.ink};
    text-decoration: underline;
    text-decoration-thickness: 2px;
  }
`;

export const CategoryContainer = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: 24px ${gutter} 72px;
`;
