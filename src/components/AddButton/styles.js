import styled from 'styled-components/native';
import * as theme from '../../../theme';

export const Button = styled.TouchableOpacity`
  width: 60px;
  height: 60px;
  border-radius: 40px;
  bottom: 20px;
  background: ${theme.colors.active};
  align-items: center;
  justify-content: center;
`;