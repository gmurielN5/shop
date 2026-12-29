import styled from 'styled-components';

import { colors } from '../../theme';

export const SignInContainer = styled.div`
  h2 {
    font-size: 40px;
    margin-bottom: 8px;
  }

  > span {
    color: ${colors.muted};
  }

  form {
    margin-top: 28px;
  }
`;

export const ButtonsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;

  button {
    flex: 1 1 auto;
  }
`;
