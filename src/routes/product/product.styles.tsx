import styled from 'styled-components';

import { colors, gutter, media } from '../../theme';

export const ProductContainer = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: 24px ${gutter} 72px;
`;

export const Breadcrumbs = styled.nav`
  margin-bottom: 24px;

  ol {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 0;
    padding: 0;
    list-style: none;
    color: ${colors.muted};
  }

  li + li::before {
    content: '/';
    margin-right: 8px;
  }

  a {
    display: inline-block;
    text-underline-offset: 4px;

    &:hover {
      color: ${colors.accent};
      text-decoration: underline;
    }
  }

  [aria-current] {
    color: ${colors.ink};
  }
`;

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

  h1 {
    font-size: clamp(44px, 5vw, 72px);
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

export const MoreFrom = styled.section`
  margin-top: clamp(56px, 8vw, 112px);

  h2 {
    margin-bottom: 24px;
    font-size: clamp(28px, 2.6vw, 36px);
  }
`;

export const Missing = styled.div`
  padding: 48px 0;

  h1 {
    font-size: clamp(44px, 5vw, 72px);
    margin-bottom: 12px;
  }

  a {
    display: inline-block;
    margin-top: 16px;
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 5px;
  }
`;
