import styled from 'styled-components';

import { colors } from '../../theme';

export const DirectoryContainer = styled.section`
  overflow: hidden;
`;

export const DirectoryWrapper = styled.div<{ $index: number }>`
  display: flex;
  transform: ${({ $index }) => `translate3d(${-$index * 100}%, 0, 0)`};
  transition: transform 900ms cubic-bezier(0.65, 0, 0.2, 1);
`;

export const SlideNav = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
`;

export const SlideButton = styled.button<{ $active: boolean }>`
  min-height: 56px;
  padding: 0 8px;
  border: none;
  border-bottom: 1px solid ${colors.ink};
  background-color: ${({ $active }) =>
    $active ? colors.ink : colors.paper};
  color: ${({ $active }) => ($active ? colors.paper : colors.ink)};
  font-weight: 600;
  text-transform: capitalize;
  cursor: pointer;
  transition: background-color 300ms ease, color 300ms ease;

  &:focus-visible {
    outline-color: ${({ $active }) => ($active ? colors.paper : colors.ink)};
    outline-offset: -5px;
  }
`;
