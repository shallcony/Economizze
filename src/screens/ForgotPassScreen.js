import React from 'react';
import { AppLoading } from 'expo';
import * as Font from 'expo-font';
import { StyleSheet, View, Text, Platform, Dimensions } from 'react-native';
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

          <View style={{ marginTop: width / 18 }}>
            <EcoInput
              text="Email"
            />
          </View>

          <View style={styles.button}>
            <EcoButton
              text="Redefinir Senha"
              onPress={this.submit}
            />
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
    paddingHorizontal: theme.sizes.padding
  },

  pageTittle: {
    color: '#3C5E68',
    fontWeight: 'bold',
    marginTop: 80,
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

  button: {
    flex: 1, 
    justifyContent: 'flex-end', 
    alignSelf: 'center', 
    bottom: 25
  }
});