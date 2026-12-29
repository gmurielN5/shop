import styled from 'styled-components';

import { media } from '../../theme';

export const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 40px 20px;

  ${media.small} {
    grid-template-columns: 1fr;
  }
`;

export const ProductCartContainer = styled.article`
  display: flex;
  flex-direction: column;
  min-width: 0;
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
    font-size: 17px;
    font-weight: 600;

    &::first-letter {
      text-transform: uppercase;
    }
  }
`;
