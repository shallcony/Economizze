import styled from 'styled-components/native';
import * as theme from '../../../theme';

export const Menu = styled.TouchableOpacity`
    margin-bottom: 8px;
`;

export const MenuItem = styled.View`
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
`;

export const MenuContent = styled.View`
`;

export const MenuTitle = styled.Text`
    font-size: 14px;
    color: ${theme.colors.secundary};
    font-family: 'montserrat-medium';
`;

export const MenuDescription = styled.Text`
    font-size: 13px;
    color: ${theme.colors.caption};
    font-family: 'montserrat-regular';
`;
