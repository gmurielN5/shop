import styled from 'styled-components';
import { Link } from 'react-router-dom';

import { gutter, media } from '../../theme';

export const DirectoryItemContainer = styled(Link)<{
  $color: string;
}>`
  position: relative;
  flex: 0 0 100%;
  height: clamp(420px, calc(100vh - 190px), 760px);
  overflow: hidden;
  background-color: ${({ $color }) => $color};

  &:focus-visible {
    outline-offset: -6px;
  }

  ${media.small} {
    display: flex;
    flex-direction: column;
    height: auto;
  }
`;

export const Photo = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  /* Keeps the hands clear of the title on the left */
  object-position: 20% center;

  ${media.small} {
    order: 1;
    height: auto;
    aspect-ratio: 4 / 5;
    object-position: 48% center;
  }
`;

export const Body = styled.div`
  position: absolute;
  top: clamp(24px, 5vw, 64px);
  left: ${gutter};
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: clamp(20px, 2.5vw, 36px);

  h2 {
    font-size: clamp(56px, 8.4vw, 136px);
    line-height: 0.95;
    text-transform: capitalize;
  }

  span {
    font-size: 18px;
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 6px;
  }

  ${media.small} {
    position: static;
    padding: 24px 16px 20px;

    h2 {
      font-size: 60px;
    }
  }
`;
