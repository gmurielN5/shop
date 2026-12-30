import styled from 'styled-components';

export const CartIconContainer = styled.button`
  width: 44px;
  height: 44px;
  padding: 0;
  border: none;
  background: none;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  svg {
    width: 28px;
    height: 28px;
  }
`;

export const ItemCount = styled.span`
  position: absolute;
  bottom: 9px;
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
`;
