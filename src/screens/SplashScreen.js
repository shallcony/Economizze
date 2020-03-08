import React, { Component } from 'react';
import { AppLoading } from 'expo';
import * as Font from 'expo-font';
import { StyleSheet, View, Text, Dimensions, Image, ImageBackground } from 'react-native';
import * as theme from '../../theme';
import EcoIconButton from '../components/EcoIconButton'

const { width, height } = Dimensions.get('window');

class SplashScreen extends Component {

  async componentDidMount() {
    await Font.loadAsync({
      'spartan-regular': require('../assets/fonts/Spartan-Regular.ttf'),
      'spartan-medium': require('../assets/fonts/Spartan-Medium.ttf'),
      'spartan-semibold': require('../assets/fonts/Spartan-SemiBold.ttf'),
      'spartan-bold': require('../assets/fonts/Spartan-Bold.ttf'),
      'spartan-extrabold': require('../assets/fonts/Spartan-ExtraBold.ttf'),
    });

    this.setState({ fontLoaded: true });
  }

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
        <View style={styles.container}>
          <View style={{ flex: 1, justifyContent: 'center', alignItems: "center" }}>
            <View style={styles.pageTitle}>
              <Text style={styles.hiTxt}>Olá,</Text>

              <Text style={styles.welcomeTxt}>Bem-Vindo</Text>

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


              <Text style={styles.title}>ECONOMIZZE</Text>

              <Text style={styles.descriptionTxt}>
                Encontre os melhores preços nos supermercados mais próximos de
                você e economize.
            </Text>
            </View>
          </View>

          <View style={{ bottom: 25, alignSelf: 'center' }}>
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
    backgroundColor: '#FFF',
    paddingHorizontal: 20,
    alignContent: 'center',
  },

  pageTitle:{
    flex: 1, 
    width: width, 
    marginTop: 40,
    paddingHorizontal: 20
  },

  hiTxt: {
    fontSize: width * 0.085, 
    color: theme.colors.title, 
    fontFamily: 'spartan-extrabold', 
    alignSelf: 'flex-start'
  },

  welcomeTxt: {
    fontSize: width * 0.085, 
    color: "#3CF1AD", 
    fontFamily: 'spartan-extrabold'
  },

  title: {
    fontFamily: 'spartan-bold', 
    fontSize: 16, 
    color: theme.colors.title
  },

  descriptionTxt: {
    textAlign: 'center',
    fontSize: 14, 
    color: theme.colors.caption, 
    textAlign: "center", 
    marginTop: 10, 
    fontFamily: 'spartan-regular',
    paddingHorizontal: 20 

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