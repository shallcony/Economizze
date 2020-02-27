import React, { Component } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Modal, TouchableHighlight, Alert } from "react-native";
import { getStatusBarHeight } from 'react-native-iphone-x-helper';
import { AppLoading, Font } from 'expo';
import Icon from 'react-native-vector-icons/Ionicons';
import * as theme from '../../../theme';
import LottieView from "lottie-react-native";
import { HeaderContainer, Title, HeaderDescription, ColorfulTitle } from '../../components/Header/styles';

class Profile extends Component {

    async componentDidMount() {
        await Font.loadAsync({
            'montserrat-regular': require('../../assets/fonts/Montserrat-Regular.ttf'),
            'montserrat-medium': require('../../assets/fonts/Montserrat-Medium.ttf'),
            'montserrat-semibold': require('../../assets/fonts/Montserrat-SemiBold.ttf'),
            'montserrat-bold': require('../../assets/fonts/Montserrat-Bold.ttf'),
        });

        this.setState({ fontLoaded: true });
    }

    componentDidMount() {
        this.animation.play();
        // Or set a specific startFrame and endFrame with:
        // this.animation.play(30, 120);
    }

    resetAnimation = () => {
        this.animation.reset();
        this.animation.play();
    };


    render() {
        return (
            <View style={styles.container}>
                <HeaderContainer>
                    <Title>Lista de <ColorfulTitle>compras</ColorfulTitle></Title>
                    <HeaderDescription>Crie e gerencie suas listas</HeaderDescription>
                </HeaderContainer>
                <View style={styles.animationContainer}>
                    <LottieView
                        ref={animation => {
                            this.animation = animation;
                        }}
                        style={{
                            width: 300,
                            height: 300,
                        }}
                        source={require('../../assets/animations/list-empty.json')}
                    />
                </View>
                <View style={{ zIndex: 1, alignItems: "center" }}>
                    <Text style={{ fontSize: 15, fontFamily: 'montserrat-semibold', color: theme.colors.secundary, marginBottom: 5 }}>
                        Vamos economizar!
                    </Text>
                    <Text style={{ textAlign: "center", fontSize: 13, fontFamily: 'montserrat-regular', color: theme.colors.caption }}>
                        Crie listas com produtos que você deseja comprar e compare todos os preços.
                    </Text>
                </View>

            </View>
        );
    }
}
export default Profile;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF',
        paddingHorizontal: 20
    },
    animationContainer: {
        alignSelf: "center",
        marginTop: 50
    }
});