import styled from 'styled-components/native';
import { Dimensions } from 'react-native';
import * as theme from '../../../theme';

const { height, width } = Dimensions.get('window');

export const Container = styled.View`

`;

export const MenuTitleContainer = styled.View`
    flex: 1;
`;

export const Card = styled.View`
    background: ${theme.colors.active};
    border-radius: 4px;
    padding: 15px;
    justify-content: space-between;
    margin-bottom: 20px;
`;

export const CardContent = styled.View`
`;

export const CardTitle = styled.Text`
    font-size: ${width * 0.042};
    font-family: 'montserrat-semibold';
    color: #FFF;
    margin-bottom: 5px;
`;

export const CardDescription = styled.Text`
    font-size: ${width * 0.038};
    font-family: 'montserrat-regular';
    margin-bottom: 20px;
    color: #F9F9FB;
`;

export const CardButton = styled.TouchableOpacity`
    background: rgba(255, 255, 255, 0.45);
    height: ${height * 0.05};
    width: 120px;
    align-items: center; 
    justify-content: center;
    border-radius: 2px;
    align-self: flex-end;
`;

export const CardButtonText = styled.Text`
    font-size: 15px;
    color: #FFF;
    font-family: 'montserrat-semibold'
`;

