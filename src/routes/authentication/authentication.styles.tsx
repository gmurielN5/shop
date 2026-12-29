import styled from 'styled-components';

import { gutter } from '../../theme';

export const AuthenticationContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  gap: 56px clamp(40px, 8vw, 112px);
  max-width: 1040px;
  margin: 0 auto;
  padding: clamp(32px, 6vw, 80px) ${gutter};
`;
