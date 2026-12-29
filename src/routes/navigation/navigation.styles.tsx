import styled, { css } from 'styled-components';
import { Link } from 'react-router-dom';

import { colors, gutter, media } from '../../theme';

export const PageContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

export const NavigationContainer = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 72px;
  padding: 0 ${gutter};
  background-color: ${colors.paper};

  ${media.small} {
    min-height: 60px;
  }
`;

export const LogoContainer = styled(Link)`
  flex-shrink: 1;
  min-width: 100px;

  img {
    width: 188px;
    height: auto;
  }

  ${media.small} {
    img {
      width: 140px;
    }
  }
`;

export const NavLinks = styled.nav`
  display: flex;
  align-items: center;
  gap: 12px;

  ${media.small} {
    gap: 0;
  }
`;

const navItemStyles = css`
  padding: 10px 12px;
  font-size: 15px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;

  &:hover {
    color: ${colors.accent};
  }

  ${media.small} {
    padding: 10px 8px;
    font-size: 14px;
  }
`;

export const NavLink = styled(Link)`
  ${navItemStyles}
`;

export const NavButton = styled.button`
  border: none;
  background: none;
  ${navItemStyles}
`;
