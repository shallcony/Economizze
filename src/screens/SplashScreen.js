import React, { Component } from 'react';
import { AppLoading } from 'expo';
import * as Font from 'expo-font';
import { StyleSheet, View, Text, Dimensions, Image, ImageBackground } from 'react-native';
import * as theme from '../../theme';
import LottieView from "lottie-react-native";
import EcoIconButton from '../components/EcoIconButton'

const { width, height } = Dimensions.get('window');

class SplashScreen extends Component {

  async componentDidMount() {
    await Font.loadAsync({
      'montserrat-regular': require('../assets/fonts/Montserrat-Regular.ttf'),
      'montserrat-medium': require('../assets/fonts/Montserrat-Medium.ttf'),
      'montserrat-semibold': require('../assets/fonts/Montserrat-SemiBold.ttf'),
      'montserrat-bold': require('../assets/fonts/Montserrat-Bold.ttf'),
    });

    this.setState({ fontLoaded: true });
  }

  static navigationOptions = {
    headerShown: false,
  };

  constructor(props) {
    super(props);
    this.state = {
      fontLoaded: false
    };
    this.navigateToLogin = this.navigateToLogin.bind(this);
  }

  navigateToLogin() {
    const { navigate } = this.props.navigation;
    navigate('Login'); //Uso aquela constante para mandar à página Forgot Password 
  }

  render() {
    if (this.state.fontLoaded) {
      return (
        <View style={{ flex: 1, backgroundColor: "#FFFFFF", }}>
          <View style={{ flex: 1, justifyContent: 'center', alignItems: "center" }}>
            <View style={{ width: width, flex: 1, justifyContent: 'flex-start', paddingHorizontal: 20, marginTop: 40 }}>
              <Text style={{
                fontSize: width * 0.085, color: theme.colors.title, fontFamily: 'montserrat-bold', alignSelf: 'flex-start'
              }}>
                Olá,
            </Text>

              <Text style={{
                fontSize: width * 0.085, color: "#37EBAC", fontFamily: 'montserrat-bold'
              }}>
                Bem-Vindo
            </Text>

            </View>

            <View style={{ justifyContent: "center", alignItems: "center", position: 'absolute', }}>

              <Image
                style={{ width: width - 20, }}
                resizeMode='contain'
                source={require('../assets/images/dots.png')}
              />

              <Image
                style={{ width: width - 40, position: 'absolute', zIndex: -1 }}
                resizeMode='contain'
                source={require('../assets/images/welcome.png')}
              />


              <Text style={{
                fontFamily: 'montserrat-semibold', fontSize: width * 0.060, marginTop: 20, color: theme.colors.title
              }}>
                ECONOMIZZE
            </Text>

              <Text style={{ color: theme.colors.caption, textAlign: "center", marginTop: 10, fontFamily: 'montserrat-regular', paddingHorizontal: 20, }}>
                Encontre os melhores preços nos supermercados mais próximos de
                você e economize.
            </Text>
            </View>
          </View>

          <View style={{ bottom: 20, alignSelf: 'center' }}>
            <EcoIconButton onPress={this.navigateToLogin} iconType="Ionicons" text="Quero Economizar" iconName='md-arrow-round-forward' iconSize={24} iconColor={theme.colors.active}></EcoIconButton>
          </View>
        </View>
      );
    } else
      return (
        <AppLoading />
      )
  }

}

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
    alignContent: 'center',
  },
  welcomeTxt: {
    color: '#3C5E68',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 10,
    fontFamily: 'montserrat-regular'
  },
  descriptionTxt: {
    color: '#839CA2',
    fontSize: 16,
    textAlign: 'center',

  },
  logo: {
    alignSelf: 'center',
    marginTop: 10,
  },
  bottom: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  animationContainer: {
    justifyContent: "center",
    alignItems: "center",
    zIndex: -10
  }
});