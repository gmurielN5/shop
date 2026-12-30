import styled from 'styled-components';
import { Link } from 'react-router';

import { colors, media } from '../../theme';

// Fixed columns, so a lone card is never wider than one column
export const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 40px 20px;

  ${media.medium} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${media.small} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const ProductCartContainer = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;

  /* Keep the Add to cart button above the card's link */
  > button {
    position: relative;
    z-index: 1;
  }
`;

export const ImageTile = styled.div<{ $tint: string }>`
  height: clamp(300px, 32vw, 420px);
  padding: 24px;
  overflow: hidden;
  background-color: ${({ $tint }) => $tint};

  /* Product shots are on white, so multiply sits them on the tint */
  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    mix-blend-mode: multiply;
    transition: transform 500ms ease;
  }

  ${ProductCartContainer}:hover & img {
    transform: scale(1.05);
  }
`;

export const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 0;

  h3 {
    &::first-letter {
      text-transform: uppercase;
    }
  }
`;

/* Covers the whole card so the image and name open the product page */
export const ProductLink = styled(Link)`
  &::after {
    content: '';
    position: absolute;
    inset: 0;
  }

  &:focus-visible {
    outline: none;
  }

  &:focus-visible::after {
    outline: 2px solid ${colors.ink};
    outline-offset: 4px;
  }

  ${ProductCartContainer}:hover & {
    text-decoration: underline;
    text-underline-offset: 4px;
  }
`;
