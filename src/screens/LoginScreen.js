import React from 'react'
import { AppLoading } from 'expo';
import * as Font from 'expo-font';
import { StyleSheet, View, Text, Alert, Dimensions, Platform } from 'react-native'
import EcoButton from '../components/EcoButton';
import EcoInputPassword from '../components/EcoInputPassword';
import BackButton from '../components/BackButton';
import * as theme from '../../theme';
import EcoInput from '../components/EcoInput';

const { width, height } = Dimensions.get('window');

export default class LoginScreen extends React.Component {

  constructor(props) {
    super(props);
    this.navigateToSignUp = this.navigateToSignUp.bind(this);
    this.navigateToNumberVerification = this.navigateToNumberVerification.bind(this);
    this.navigateToForgotPass = this.navigateToForgotPass.bind(this);
    this.state = {
      email: '',
      password: '',
      fontLoaded: false,
    }
  }

  async componentDidMount() {
    await Font.loadAsync({
      'montserrat-regular': require('../assets/fonts/Montserrat-Regular.ttf'),
      'montserrat-medium': require('../assets/fonts/Montserrat-Medium.ttf'),
      'montserrat-semibold': require('../assets/fonts/Montserrat-SemiBold.ttf'),
      'montserrat-bold': require('../assets/fonts/Montserrat-Bold.ttf'),
    });

    this.setState({ fontLoaded: true });
  }

  static navigationOptions = ({ navigation }) => ({
    title: '',
    headerTransparent: true,
    headerLeft: () => <BackButton color={theme.colors.title} onPress={() => navigation.goBack(null)} />
  });

  navigateToSignUp() {
    const { navigate } = this.props.navigation;
    navigate('Registry'); //Uso aquela constante para mandar à página Registry 
  }

  navigateToForgotPass() {
    const { navigate } = this.props.navigation;
    navigate('ForgotPass'); //Uso aquela constante para mandar à página Forgot Password 
  }

  navigateToNumberVerification() {
    const { navigate } = this.props.navigation;
    navigate('NumberVerification'); //Uso aquela constante para mandar à página Forgot Password 
  }

  render() {
    if (this.state.fontLoaded) {
      return (
        <View style={styles.container}>
          <View style={styles.pageTittle}>
            <Text style={styles.title}>Faça login</Text>
            <Text style={styles.title}>para <Text style={[styles.title, { color: theme.colors.active }]}>continuar</Text></Text>
            <Text style={styles.description}>Entre para economizar</Text>
          </View>

          <View style={{ marginBottom: height / 20, paddingHorizontal: 20 }}>
            <EcoInput text="Email" />
          </View>

          <View style={{ paddingHorizontal: 20 }}>
            <EcoInputPassword secureTextEntry={true} text="Senha" />
          </View>
          <Text style={styles.ForgotPass} onPress={this.navigateToForgotPass}>Esqueceu sua senha?</Text>

          <View style={{ alignSelf: 'center', marginTop: 40 }}>
            <EcoButton text="Entrar" />
          </View>

          <View style={{ flex: 1, justifyContent: 'flex-end', width: width - 40, alignSelf: 'center', bottom: 20 }}>
            <Text style={styles.SingUp}>Não tem uma conta? <Text style={styles.SingUpLink} onPress={this.navigateToSignUp}>Cadastre-se</Text></Text>
          </View>
        </View>
      );
    } else {
      return (
        <AppLoading />
      )
    }
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignContent: 'center'
  },

  pageTittle: {
    color: '#3C5E68',
    fontWeight: 'bold',
    marginTop: Platform.OS === 'ios' ? 80 : 60,
    padding: 20
  },

  title: {
    fontSize: width * 0.090,
    color: theme.colors.title,
    fontFamily: 'montserrat-bold',
  },

  description: {
    color: theme.colors.caption,
    fontSize: 16,
    marginTop: 5,
    fontFamily: 'montserrat-regular',
  },

  ForgotPass: {
    textAlign: "right",
    fontSize: 13,
    fontFamily: 'montserrat-regular',
    color: theme.colors.caption,
    marginTop: 10,
    paddingHorizontal: 20
  },
  SingUp: {
    color: theme.colors.caption,
    fontFamily: 'montserrat-regular',
    alignSelf: 'center',
    fontSize: 13,
  },
  SingUpLink: {
    color: theme.colors.active,
    fontFamily: 'montserrat-medium'
  },
});
