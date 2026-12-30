import styled from 'styled-components';

import { colors } from '../../theme';
import { SignInContainer } from '../sign-in-form/sign-in-form.styles';

export const SignUpContainer = styled(SignInContainer)`
  button {
    width: 100%;
  }
`;

export const ErrorMessage = styled.p`
  margin-bottom: 16px;
  color: ${colors.error};
  font-weight: 600;
`;
