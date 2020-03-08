import React from 'react'
import { AppLoading } from 'expo';
import * as Font from 'expo-font';
import { StyleSheet, View, Text, Alert, Dimensions, Platform } from 'react-native'
import EcoButton from '../components/EcoButton';
import EcoInputPassword from '../components/EcoInputPassword';
import BackButton from '../components/BackButton';
import * as theme from '../../theme';
import EcoInput from '../components/EcoInput';
import Reflux from 'reflux'
import UserStore from '../stores/UserStore'
import { UserActions } from '../stores/EcoActions'
import { Host, FacebookID, Header } from '../../Host'
import * as Facebook from 'expo-facebook';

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
      this.setState({
        loading: false,
        facebookText: 'Entrar com o Facebook'
      })
  }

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
      const user = {
        email: this.state.email,
        password: this.state.password
      }
      this.setState({
        loginText: 'Entrando...',
        loading: true
      })
      fetch(`${Host}auth/login`, {
        method: 'POST',
        headers: Header,  
        body: JSON.stringify(user)
      }).then(response => response.json()).then(json => {
        if(json.statusCode == 401) {
          Alert.alert('Login ou senha incorretos', 'Verifique se as informações digitadas estão corretas e tente novamente')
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
            <Text style={[styles.description, styles.padding]}>Entre para economizar</Text>
          </View>

          <View style={styles.padding}>
            <EcoInput text="Email" autoCapitalize={'none'} textContentType={'emailAddress'} keyboardType={'email-address'} onChangeText={(_email) => this.setState({email: _email})} />
          </View>

          <View>
            <EcoInputPassword secureTextEntry={true} text="Senha" onChangeText={(_p) => this.setState({password: _p})} />
          </View>
          <Text style={styles.forgotPass} onPress={this.navigateToForgotPass}>Esqueceu sua senha?</Text>

          <View style={styles.button}>
            <EcoButton disabled={this.state.loading} text={this.state.loginText} onPress={this._login}/>
          </View>

          <View style={styles.singUp}>
            <Text style={styles.singUpTxt}>Não tem uma conta? <Text style={styles.singUpLink} onPress={this.navigateToSignUp}>Cadastre-se</Text></Text>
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
    paddingHorizontal: theme.sizes.padding,
    alignContent: 'center'
  },

  padding: {
    marginBottom: 25
  },

  pageTittle: {
    color: theme.colors.title,
    marginTop: Platform.OS === 'ios' ? 80 : 80,
  },

  title: {
    fontSize: width * 0.090,
    color: theme.colors.title,
    fontFamily: 'spartan-extrabold',

  },

  description: {
    color: theme.colors.caption,
    fontSize: theme.sizes.base,
    marginTop: 10,
    fontFamily: 'spartan-medium',
  },

  forgotPass: {
    textAlign: "right",
    fontSize: 13,
    marginTop: 10,
    fontFamily: 'spartan-regular',
    color: theme.colors.caption,
  },

  singUp: {
    flex: 1, 
    justifyContent: 'flex-end', 
    alignSelf: 'center', 
    bottom: 15
  },

  button: {
    marginTop: 40
  },

  singUpTxt: {
    color: theme.colors.caption,
    fontFamily: 'spartan-regular',
    alignSelf: 'center',
    fontSize: 13,
  },

  singUpLink: {
    color: theme.colors.active,
    fontFamily: 'spartan-medium'
  },
});