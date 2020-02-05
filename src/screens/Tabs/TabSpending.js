import React, { Component } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Modal, TouchableHighlight, Alert } from "react-native";
import { getStatusBarHeight } from 'react-native-iphone-x-helper';
import { AppLoading, Font } from 'expo';
import Icon from 'react-native-vector-icons/Ionicons';
import * as theme from '../../../theme';
import LottieView from "lottie-react-native";
import Header from '../../components/Header';
import EcoListItem from "../../components/EcoListItem";
import AddButton from "../../components/AddButton/index";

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
                <Header />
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
                    // OR find more Lottie files @ https://lottiefiles.com/featured
                    // Just click the one you like, place that file in the 'assets' folder to the left, and replace the above 'require' statement
                    /></View>
                <View style={{ zIndex: 1, alignItems: "center" }}>
                    <Text style={{ fontSize: 15, fontFamily: 'montserrat-semibold', color: theme.colors.secundary, marginBottom: 5 }}>Vamos economizar!</Text>
                    <Text style={{ textAlign: "center", fontSize: 13, fontFamily: 'montserrat-regular', color: theme.colors.caption }}>Crie listas com produtos que você deseja compar e compare todos os preços.</Text>
                </View>
                <View style={{ justifyContent: 'flex-start', alignItems: 'flex-end', }}>
                    <AddButton />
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
    }
});