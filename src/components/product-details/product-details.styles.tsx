import styled from 'styled-components';

import { colors, media } from '../../theme';

export const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: clamp(32px, 5vw, 80px);
  align-items: start;

  ${media.medium} {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }
`;

export const ImagePanel = styled.div<{ $tint: string }>`
  aspect-ratio: 1;
  padding: clamp(24px, 5vw, 64px);
  background-color: ${({ $tint }) => $tint};

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    mix-blend-mode: multiply;
  }
`;

export const Details = styled.div`
  position: sticky;
  top: 96px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;

  > a {
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 5px;

    &:hover {
      color: ${colors.accent};
    }
  }

  button {
    width: 100%;
    max-width: 420px;
    margin-top: 12px;
  }

  ${media.medium} {
    position: static;
  }
`;

export const Price = styled.p`
  font-size: 24px;
`;

export const InCart = styled.p`
  color: ${colors.muted};

  a {
    color: ${colors.ink};
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 4px;

    &:hover {
      color: ${colors.accent};
    }
  }
`;
