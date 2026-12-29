import styled from 'styled-components';

import Button from '../button/button.component';
import { colors } from '../../theme';

export const FormContainer = styled.form`
  margin-top: 28px;

  h2 {
    font-size: 32px;
  }
`;

export const Hint = styled.p`
  margin-top: 12px;
  color: ${colors.muted};
`;

export const CardField = styled.div`
  margin-top: 20px;
  padding: 14px;
  background-color: ${colors.paper};
  border: 1px solid ${colors.inputBorder};
`;

export const Status = styled.p<{ $isError: boolean }>`
  margin-top: 16px;
  font-weight: 600;
  color: ${({ $isError }) => ($isError ? colors.error : colors.success)};
`;

export const PaymentButton = styled(Button)`
  width: 100%;
  margin-top: 20px;
`;
