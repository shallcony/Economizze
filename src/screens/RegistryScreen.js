import React from 'react';
import { StyleSheet, ScrollView, View, Text, Alert, Dimensions, Platform, } from 'react-native';
import { CheckBox, Picker, Item, Icon } from 'native-base'
import * as theme from '../../theme';
import EcoButton from '../components/EcoButton';
import BackButton from '../components/BackButton';
import EcoInput from '../components/EcoInput';
import { AppLoading } from 'expo';
import * as Font from 'expo-font';
import EcoInputPassword from '../components/EcoInputPassword';
import DateTimePicker from '@react-native-community/datetimepicker';
import Reflux from 'reflux'
import moment from 'moment'
import { Host, Header } from '../../Host'
import UserStore from '../stores/UserStore'
import { UserActions } from '../stores/EcoActions'

const { width, height } = Dimensions.get('window');

export default class RegistryScreen extends Reflux.Component {

  constructor(props) {
    super(props);
    this.store = UserStore
    const startDate = new Date(1598051730000)
    this.state = {
      email: '',
      name: '',
      c_password: '',
      password: '',
      birth_date: '',
      fontLoaded: false,
      textSignUp: 'Criar conta',
      date: startDate,
      picker: false,
      loading: false,
      gender: ''
    };
    this.submit = this.submit.bind(this);
    this.validate = this.validate.bind(this);
    this.navigateToLogin = this.navigateToLogin.bind(this);
    this.navigateToTerms = this.navigateToTerms.bind(this);
    this.showPicker = this.showPicker.bind(this)
    this.changeBirthDate = this.changeBirthDate.bind(this)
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
    headerStyle: {},
    title: '',
    headerTransparent: true,
    headerLeft: () => <BackButton color={theme.colors.title} onPress={() => navigation.goBack(null)} />
  });

  navigateToTerms() {
    const { navigate } = this.props.navigation;
    navigate('Terms'); //Uso aquela constante para mandar à página Forgot Password 
  }

  navigateToLogin() {
    const { navigate } = this.props.navigation;
    navigate('Login'); //Uso aquela constante para mandar à página Forgot Password 
  }

  validate() {
    if (this.state.email == '' || this.state.name == '' || this.state.c_password == '' || this.state.password == ''
        || this.state.gender == ''  || this.state.birth_date == '') {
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
    this.setState({
      textSignUp: 'Criando conta...',
      loading: true
    })
    fetch(`${Host}auth/register`,
      {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: this.state.name,
          email: this.state.email,
          password: this.state.password,
          birth_date: this.state.birth_date,
          gender: this.state.gender
        })
      })
      .then((response) => response.json())
      .then((responseJson) => {
          if( responseJson.error ) {
            Alert.alert('Ops!', responseJson.message)
            this.setState({
              loading: false
            })
          } else {
            //TODO -- Autenticação automática
            this.setState({
              textSignUp: 'Fazendo login...'
            })
            fetch(`${Host}auth/login`,{
              method: 'POST',
              headers: Header,
              body: JSON.stringify({
                email: this.state.email,
                password: this.state.password
              })
            }).then(r => r.json())
            .then(token => {
              const accessToken = token.accessToken
              const user = token.data
              UserActions.loginAction(user, accessToken)
              const { navigate } = this.props.navigation;
              navigate('Home'); 
            })
          }
          this.setState({
            textSignUp: 'Criar conta'
          })
      })
      .catch((error) => {
        this.setState({
          textSignUp: 'Criar conta',
          loading: false
        })
        Alert.alert('Ops!', error.message, [{ text: 'OK' }])
      })
  }

  changeBirthDate(event, date) {
    this.setState({
      birth_date: moment(date).format('YYYY-MM-DD'),
      picker: false
    })
  }

  showPicker() {
    this.setState({
      picker: true
    })
  }

  render() {
    if (this.state.fontLoaded) {
      return (
        <View style={styles.container}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.pageTittle}>
              <Text style={styles.title}>Cadastre-se</Text>
              <Text style={styles.title}>para <Text style={[styles.title, { color: theme.colors.active }]}>continuar</Text></Text>
              <Text style={[styles.description, styles.padding]}>Crie uma conta para economizar</Text>
            </View>
            <View>
            <View style={styles.padding}>
              <EcoInput text="Nome" onChangeText={(_name) => this.setState({name: _name})}/>
            </View>

            <View style={styles.padding}>
              <EcoInput text="Email" autoCapitalize={'none'} textContentType={'emailAddress'} keyboardType={'email-address'} onChangeText={(_email) => this.setState({email: _email})}/>
            </View>

            <View style={{  }}>
              {/*<Picker
                selectedValue={this.state.gender}
                style={{height: 40, width: 200}}
                onValueChange={(itemValue, itemIndex) =>
                  this.setState({gender: itemValue})
                }>
                <Picker.Item label="Selecione o seu gênero" value="" />
                <Picker.Item label="Homem" value="male" />
                <Picker.Item label="Mulher" value="female" />
                <Picker.Item label="Outro" value="other" />
              </Picker>*/}
              <Item style={styles.padding} picker>
              <Picker
                mode="dialog"
                placeholderStyle={{ color: "#fff" }}
                iosIcon={<Icon name="arrow-down" />}
                style={{ color: theme.colors.caption, fontFamily: 'spartan-bold', }}
                selectedValue={this.state.gender}
                onValueChange={(itemValue, itemIndex) =>
                  this.setState({gender: itemValue})}
              >
                <Picker.Item label="Selecione o seu gênero" value="" />
                <Picker.Item color={theme.colors.title} label="Masculino" value="male" />
                <Picker.Item color={theme.colors.title} label="Feminino" value="female" />
                <Picker.Item color={theme.colors.title} label="Outro" value="other" />
              </Picker>
              </Item>
            </View>

            <View style={styles.padding}>
              <EcoInput text="Data de nascimento" onTouchStart={this.showPicker} value={this.state.birth_date == ''? '' : moment(this.state.birth_date).format('DD/MM/YYYY')}/>
            </View>
            {this.state.picker && 
              <DateTimePicker
                timeZoneOffsetInMinutes={0}
                value={this.state.date}
                mode="date"
                is24Hour={true}
                display="default"
                onChange={this.changeBirthDate}
              />}
            
            <View style={styles.padding}>
              <EcoInputPassword secureTextEntry={true} text="Senha" onChangeText={(_password) => this.setState({password: _password})}/>
            </View>

            <View>
              <EcoInputPassword secureTextEntry={true} text="Confirmar senha" onChangeText={(_password) => this.setState({c_password: _password})}/>
            </View>

            <View style={{ flexDirection: 'row', marginTop: 25, }}>
              <CheckBox style={{ borderRadius: 4 }} color={theme.colors.caption} checked={false} />
              <Text style={{ fontFamily: 'spartan-regular', marginLeft: 20, color: theme.colors.caption }}>Li e aceito os <Text style={{ color: theme.colors.caption, textDecorationLine: 'underline' }} onPress={this.navigateToTerms} >Termos</Text> & <Text style={{ color: theme.colors.caption, textDecorationLine: 'underline' }} onPress={this.navigateToPrivacyPolicy}>Condições</Text></Text>
            </View>
            </View>
            <View style={styles.button}>
              <View style={{ marginBottom: 20 }}>
                <EcoButton
                  disabled={this.state.loading}
                  text={this.state.textSignUp}
                  onPress={this.validate}>
                </EcoButton>
              </View>
              <Text style={styles.singInTxt}>Já tem uma conta? <Text style={styles.singInLink} onPress={this.navigateToLogin}>Entre agora</Text></Text>
            </View>
          </ScrollView>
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
    paddingHorizontal: theme.sizes.padding,
    alignContent: 'center',
  },

  padding: {
    marginBottom: 25
  },
  
  pageTittle: {
    color: '#3C5E68',
    fontWeight: 'bold',
    marginTop: Platform.OS === 'ios' ? 60 : 80,
    backgroundColor: 'transparent'
  },

  title: {
    fontSize: width * 0.090,
    color: theme.colors.title,
    fontFamily: 'spartan-extrabold',
  },

  description: {
    color: theme.colors.caption,
    fontSize: 16,
    fontFamily: 'spartan-medium',
    marginTop: 10
  },

  ForgotPass: {
    textAlign: "right",
    fontSize: 12,
    color: '#B6B6B6',
    marginBottom: 20,
  },

  button: {
    flex: 1,
    justifyContent: 'flex-end',
    bottom: 15, alignSelf: 'center',
    marginTop: 60
  },

  singInTxt: {
    color: theme.colors.caption,
    alignSelf: 'center',
    fontSize: 13,
    fontFamily: 'spartan-regular'
  },

  singInLink: {
    color: theme.colors.active,
    fontFamily: 'spartan-medium'
  },
});