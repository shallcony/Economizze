import styled from 'styled-components/native';
import * as theme from '../../../theme';

export const Container = styled.View`
  
`;

export const MenuTitle = styled.Text`
    font-size: 16px;
    color: ${theme.colors.title};
    font-family: 'montserrat-bold';
    margin-bottom: ${props => props.smallSpacing ? 20 : 10};
    z-index: 1 ;
`;

export const MenuTitleBg = styled.View`
    background: ${theme.colors.active};
    height: 4px;
    bottom: ${props => props.smallSpacing ? 28 : 18};
    width: 80px;
`;