import styled from 'styled-components';

import { colors } from '../../theme';

export const Group = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 20px;
`;

export const FormInputLabel = styled.label`
  font-size: 15px;
  font-weight: 600;
`;

export const Input = styled.input`
  width: 100%;
  height: 48px;
  padding: 0 14px;
  font: inherit;
  color: ${colors.ink};
  background-color: ${colors.paper};
  border: 1px solid ${colors.inputBorder};
  border-radius: 0;

  &:focus {
    outline: 2px solid ${colors.ink};
    outline-offset: -1px;
  }
`;
