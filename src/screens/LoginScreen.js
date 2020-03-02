import React from 'react'
import { AppLoading } from 'expo';
import * as Font from 'expo-font';
import { StyleSheet, View, Text, Alert, Dimensions, Platform } from 'react-native'
import EcoButton from '../components/EcoButton';
import EcoLoadingButton from '../components/EcoLoadingButton';
import EcoInputPassword from '../components/EcoInputPassword';
import BackButton from '../components/BackButton';
import * as theme from '../../theme';
import EcoInput from '../components/EcoInput';
import Reflux from 'reflux'
import UserStore from '../stores/UserStore'
import { UserActions } from '../stores/EcoActions'
import { Host, FacebookID, Header } from '../../Host'
import * as Facebook from 'expo-facebook';
import AnimateLoadingButton from 'react-native-animate-loading-button';

const { width, height } = Dimensions.get('window');

export default class LoginScreen extends Reflux.Component {

  constructor(props) {
    super(props);
    this.navigateToSignUp = this.navigateToSignUp.bind(this);
    this.navigateToNumberVerification = this.navigateToNumberVerification.bind(this);
    this.navigateToForgotPass = this.navigateToForgotPass.bind(this);
    this._login = this._login.bind(this)
    this._facebookLogin = this._facebookLogin.bind(this)
    this._loginError = this._loginError.bind(this)
    this.navigateToHome = this.navigateToHome.bind(this)
    this.state = {
      email: '',
      password: '',
      fontLoaded: false,
      loginText: 'Entrar',
      facebookText: 'Entrar com o Facebook',
      loading: false
    }
    this.store = UserStore
  }

  _loginError(err) {
      Alert.alert('Ops! Houve um problema no login', err.message)
      this.loadingButton.showLoading(false);
      this.setState({
        loading: false,
        facebookText: 'Entrar com o Facebook'
      })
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

  async _facebookLogin() {
    const cb = this.navigateToHome
    try {
      this.setState({
        loading: true,
        facebookText: 'Entrando...'
      })
      await Facebook.initializeAsync(FacebookID)
      const {
        type,
        token,
      } = await Facebook.logInWithReadPermissionsAsync({
        permissions: ['public_profile', 'user_birthday', 'email', 'user_hometown', 'user_gender', 'user_location'],
      });
      if (type === 'success') {
        //const cb = this.navigateToHome
        // Get the user's name using Facebook's Graph API
        fetch(`https://graph.facebook.com/me?fields=name,email,birthday,hometown,gender,location&access_token=${token}`)
        .then(u => u.json())
        .then(user => {
          //console.log(user)
          fetch(`${Host}auth/login`, {
            headers: Header,
            method: 'POST',
            body: JSON.stringify({
              name: user.name,
              email: user.email,
              password: user.id,
              facebook_id: user.id,
              gender: user.gender,
              city: user.location.name,
              birth_date: user.birthday
            })
          }).then(r => r.json())
          .then(response => {cb(response)})
          .catch(this._loginError)
        }).catch(this._loginError)
      } else {
        this.setState({
          loading: false,
          facebookText: 'Entrar com o Facebook'
        })
      }
    } catch ({ message }) {
      alert(`Facebook Login Error: ${message}`);
    }
  }

  _login() {
    if( this.state.email.length == 0 || this.state.password.length == 0 ) {
      Alert.alert(
        'Ops! Alguém está desatento por aqui',
        'Precisamos do seu login e senha para acessar sua conta.'
      )
    } else {
      this.loadingButton.showLoading(true);
      const user = {
        email: this.state.email,
        password: this.state.password
      }
      this.setState({
        loading: true
      })
      fetch(`${Host}auth/login`, {
        method: 'POST',
        headers: Header,  
        body: JSON.stringify(user)
      }).then(response => response.json()).then(json => {
        if(json.statusCode == 401) {
          Alert.alert('Login ou senha incorretos', 'Verifique se as informações digitadas estão corretas e tente novamente')
          this.loadingButton.showLoading(false);
          this.setState({
            loginText: 'Entrar',
            loading: false
          })
        } else {
          this.navigateToHome(json)
        }
      })
      .catch(this._loginError)
    }
  }

  navigateToHome(loginResult) {
    const token = loginResult.access_token
    const user = loginResult.data
    UserActions.loginAction(user, token)
    const { navigate } = this.props.navigation
    navigate('Home')
  }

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
            <EcoInput text="Email" autoCapitalize={'none'} textContentType={'emailAddress'} keyboardType={'email-address'} onChangeText={(_email) => this.setState({email: _email})} />
          </View>

          <View style={{ paddingHorizontal: 20 }}>
            <EcoInputPassword secureTextEntry={true} text="Senha" onChangeText={(_p) => this.setState({password: _p})} />
          </View>
          <Text style={styles.ForgotPass} onPress={this.navigateToForgotPass}>Esqueceu sua senha?</Text>

          <View style={{ alignSelf: 'center', marginTop: 20 }}>
            <EcoButton text={this.state.loginText} onPress={this._login}/>
          </View>
          <View style={{ alignSelf: 'center', marginTop: 5 }}>
            <EcoButton text={this.state.facebookText} disabled={this.state.loading} onPress={this._facebookLogin}/>
          </View>

          <View style={{ alignSelf: 'center', marginTop: 5 }}>
            <AnimateLoadingButton
              ref={c => (this.loadingButton = c)}
              width={width - 40}
              height={50}
              title="BUTTON"
              titleFontSize={16}
              titleColor="rgb(255,255,255)"
              backgroundColor="rgb(29,18,121)"
              borderRadius={6}
              onPress={this._login}
            />
          </View>

          <View style={{ flex: 1, justifyContent: 'flex-end', width: width - 40, alignSelf: 'center', bottom: 15 }}>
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
    fontSize: 14,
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
