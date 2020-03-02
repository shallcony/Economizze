import styled from 'styled-components/native';
import { getStatusBarHeight } from 'react-native-iphone-x-helper';
import * as theme from '../../../theme';

export const HeaderContainer = styled.View`
    flex: 1;
    margin-top: ${getStatusBarHeight??25.33};
    top: 20px;
    left: 20px;
    position: absolute;
    z-index: 5;
`;

export const Title = styled.Text`
    font-family: 'montserrat-bold';
    font-size: 22px;
    color: ${theme.colors.title}
`;

export const ColorfulTitle = styled.Text`
    color: ${theme.colors.active}
`;

export const HeaderDescription = styled.Text`
    font-family: 'montserrat-regular';
    font-size: 15px;
    color: ${theme.colors.caption};
`;