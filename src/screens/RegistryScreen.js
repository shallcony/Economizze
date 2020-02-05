import React from 'react';
import { StyleSheet, ScrollView, View, Text, Image, Alert, Dimensions, BackHandler, Platform } from 'react-native';
import { CheckBox } from 'native-base'
import * as theme from '../../theme';
import EcoButton from '../components/EcoButton';
import BackButton from '../components/BackButton';
import EcoInput from '../components/EcoInput';
import { AppLoading } from 'expo';
import * as Font from 'expo-font';
import EcoInputPassword from '../components/EcoInputPassword';

const { width, height } = Dimensions.get('window');

export default class RegistryScreen extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      email: '',
      name: '',
      c_password: '',
      password: '',
      fontLoaded: false,
    };
    this.submit = this.submit.bind(this);
    this.validate = this.validate.bind(this);
    this.navigateToLogin = this.navigateToLogin.bind(this);
    this.navigateToPrivacyPolicy = this.navigateToPrivacyPolicy.bind(this);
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
    headerStyle: {},
    title: '',
    headerTransparent: true,
    headerLeft: () => <BackButton color={theme.colors.title} onPress={() => navigation.goBack(null)} />
  });

  navigateToPrivacyPolicy() {
    const { navigate } = this.props.navigation;
    navigate('PrivacyPolicy'); //Uso aquela constante para mandar à página Forgot Password 
  }

  navigateToLogin() {
    const { navigate } = this.props.navigation;
    navigate('Login'); //Uso aquela constante para mandar à página Forgot Password 
  }

  validate() {
    if (this.state.email == '' || this.state.name == '' || this.state.c_password == '' || this.state.password == '') {
      Alert.alert('Ops!', 'Você precisa preencher todo o formulário para criar uma conta', [{ text: 'OK' }])
    } else {
      if (this.state.password !== this.state.c_password) {
        Alert.alert('Ops!', 'As senhas não são iguais, corrija o erro e tente novamente.', [{ text: 'OK' }])
      } else {
        this.submit()
      }
    }
  }

  submit() {
    fetch('http://192.168.0.5/api/register',
      {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: this.state.email,
          password: this.state.password,
          c_password: this.state.c_password,
          name: this.state.name
        })
      })
      .then((response) => response.json())
      .then((responseJson) => {
        if (responseJson.error) {
          if (responseJson.error.email !== undefined) {
            Alert.alert('Ops!', responseJson.error.email[0], [{ text: 'OK' }])
          }
        } else {
          const { navigate } = this.props.navigation;
          navigate('Login'); //Uso aquela constante para mandar à página home
        }
      })
      .catch((error) => {
        console.log(error)
        Alert.alert('Ops!', 'Algo de errado aconteceu ao cadastrar suas informações', [{ text: 'OK' }])
      })
  }

  render() {
    if (this.state.fontLoaded) {
      return (
        <View style={styles.container}>

          <View style={styles.pageTittle}>
            <Text style={styles.title}>Cadastre-se</Text>
            <Text style={styles.title}>para <Text style={[styles.title, { color: theme.colors.active }]}>continuar</Text></Text>
            <Text style={styles.description}>Crie uma conta para economizar</Text>
          </View>

          <ScrollView contentContainerStyle={{}}>

            <View style={{ marginBottom: 25, paddingHorizontal: 20, }}>
              <EcoInput password={false} text="Nome" />
            </View>

            <View style={{ marginBottom: 25, paddingHorizontal: 20 }}>
              <EcoInput text="Email" />
            </View>

            <View style={{ marginBottom: 25, paddingHorizontal: 20 }}>
              <EcoInputPassword secureTextEntry={true} text="Senha" />
            </View>

            <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
              <EcoInputPassword secureTextEntry={true} text="Confirmar senha" />
            </View>

            <View style={{ flexDirection: 'row', paddingHorizontal: 10, justifyContent: 'flex-start', marginTop: 15, marginBottom: 25 }}>
              <CheckBox style={{ borderRadius: 4 }} color={theme.colors.caption} checked={false} />
              <Text style={{ fontFamily: 'montserrat-regular', marginLeft: 20, color: theme.colors.caption }}>Li e aceito os <Text style={{ color: theme.colors.caption, textDecorationLine: 'underline' }} onPress={this.navigateToPrivacyPolicy} >Termos</Text> & <Text style={{ color: theme.colors.caption, textDecorationLine: 'underline' }} onPress={this.navigateToPrivacyPolicy}>Condições</Text></Text>
            </View>
          </ScrollView>

          <View style={{ justifyContent: 'flex-end', width: width - 40, alignSelf: 'center', bottom: 20, }}>
            <View style={{ marginBottom: 20 }}>
              <EcoButton
                text="CADASTRAR"
                onPress={this.submit}>
              </EcoButton>
            </View>
            <Text style={styles.SingIn}>Já tem uma conta? <Text style={styles.SingInLink} onPress={this.navigateToLogin}>Entre agora</Text></Text>
          </View>
        </View>
      );
    } else
      return (
        <AppLoading />
      )
  }

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignContent: 'center',
  },
  pageTittle: {
    color: '#3C5E68',
    fontWeight: 'bold',
    marginTop: Platform.OS === 'ios' ? 60 : 65,
    padding: 20,
    backgroundColor: 'transparent'
  },

  title: {
    fontSize: width * 0.090,
    color: theme.colors.title,
    fontFamily: 'montserrat-bold',
  },

  description: {
    color: theme.colors.caption,
    fontSize: 16,
    fontFamily: 'montserrat-regular',
    marginTop: 5
  },
  ForgotPass: {
    textAlign: "right",
    fontSize: 12,
    color: '#B6B6B6',
    marginBottom: 20,
  },
  SingIn: {
    color: theme.colors.caption,
    alignSelf: 'center',
    fontSize: 13,
    fontFamily: 'montserrat-regular'
  },
  SingInLink: {
    color: theme.colors.active,
    fontFamily: 'montserrat-medium'
  },
});