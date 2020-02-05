import React from 'react';
import { AppLoading } from 'expo';
import * as Font from 'expo-font';
import { StyleSheet, View, Text, Image, Platform, Dimensions } from 'react-native';
import EcoButton from '../components/EcoButton';
import BackButton from '../components/BackButton';
import * as theme from '../../theme';
import EcoInput from '../components/EcoInput';

const { width, height } = Dimensions.get('window');

export default class ForgotPassScreen extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      email: '',
      fontLoaded: false
    };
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
    headerLeft: () => <BackButton onPress={() => navigation.goBack(null)} />
  });

  render() {
    if (this.state.fontLoaded) {
      return (
        <View style={styles.container}>
          <View style={styles.pageTittle}>
            <Text style={styles.title}>Redefina</Text>
            <Text style={styles.title}>para <Text style={[styles.title, { color: theme.colors.active }]}>continuar</Text></Text>
            <Text style={styles.description}>Esqueceu sua senha ?</Text>
          </View>

          <View style={{ marginTop: width / 18, paddingHorizontal: 20 }}>
            <EcoInput
              text="Email"
            />
          </View>

          <View style={{ flex: 1, justifyContent: 'flex-end', width: width - 40, alignSelf: 'center', bottom: 20 }}>
            <EcoButton
              text="Redefinir Senha"
              onPress={this.submit}>
            </EcoButton>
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
    backgroundColor: 'white',
    alignContent: 'center',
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
    marginTop: 10,
    fontFamily: 'montserrat-regular',
  },

  logo: {
    alignSelf: 'center',
    width: 230,
    marginTop: 60,
    height: 150,
    marginBottom: 20,
  },
});