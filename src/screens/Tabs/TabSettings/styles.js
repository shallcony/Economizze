import styled from 'styled-components/native';
import { Dimensions } from 'react-native';
import { getStatusBarHeight } from 'react-native-iphone-x-helper';

import * as theme from '../../../../theme';

const { height, width } = Dimensions.get('window');

export const Container = styled.ScrollView.attrs({
    showsVerticalScrollIndicator: false
})`
    flex: 1;
    padding-top: ${getStatusBarHeight};
    background: #FFF;
    padding-left: 20px;
    padding-right: 20px;
`;

export const Header = styled.View`
    align-items: center;
    justify-content: space-between;
    margin-top: 20px;
    margin-bottom: 20px;
`;

export const HeaderTitle = styled.Text`
    font-size: 20px;
    color: ${theme.colors.title};
    font-family: 'montserrat-bold';
`;

export const HeaderView = styled.View`
    width: ${width - 40};
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
`;

export const Avatar = styled.Image`
    width: 25px;
    height: 25px;
    border-radius: 50px;
`;
