import React from 'react'
import { AppLoading, Font } from 'expo';
import { StyleSheet, View, Text, Alert, Dimensions, Platform, ScrollView, Image } from 'react-native'
import { CheckBox } from 'native-base'
import EcoButton from '../components/EcoButton'
import BackButton from '../components/BackButton'
import * as theme from '../../theme'
import EcoInput from '../components/EcoInput'

const { width, height } = Dimensions.get('window');

export default class AccountScreen extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      email: '',
      password: '',
      textSignIn: 'Entrar',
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
    headerStyle: {},
    headerTransparent: true,
    headerLeft: () => (
      <BackButton color={theme.colors.title} onPress={() => navigation.goBack(null)} />
    ),
  });

  render() {
    if (this.state.fontLoaded) {
      return (
        <View style={styles.container}>
          <View style={styles.pageTittle}>
            <Text style={styles.title}>Oi, Lucas.</Text>
            <Text style={styles.title}>Suas <Text style={[styles.title, { color: theme.colors.active }]}>informações</Text></Text>
            <Text style={styles.description}>Revise ou modifique suas informações</Text>
          </View>

          <ScrollView>
            <View style={{ marginBottom: height / 20, paddingHorizontal: 20 }}>
              <EcoInput
                text="Nome"
              />
            </View>

            <View style={{ marginBottom: height / 20, paddingHorizontal: 20 }}>
              <EcoInput
                text="Email"
              />
            </View>

            <View style={{ marginBottom: height / 20, paddingHorizontal: 20 }}>
              <EcoInput
                text="Seu número"
              />
            </View>

            <View style={{ flexDirection: 'row', paddingHorizontal: 10, justifyContent: 'space-around', marginTop: 20 }}>
              <View style={{ flexDirection: 'row' }}>
                <CheckBox color={theme.colors.caption} checked={false} />
                <Text style={{ fontFamily: 'montserrat-regular', marginLeft: 20, color: theme.colors.caption }}>Masculino</Text>
              </View>

              <View style={{ flexDirection: 'row' }}>
                <CheckBox color={theme.colors.caption} checked={false} />
                <Text style={{ fontFamily: 'montserrat-regular', marginLeft: 20, color: theme.colors.caption }}>Feminino</Text>
              </View>
            </View>
          </ScrollView>

          <View style={{ flex: 1, justifyContent: 'flex-end', width: width - 40, alignSelf: 'center', bottom: 15 }}>
            <EcoButton
              text="SALVAR INFORMAÇÕES">
            </EcoButton>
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
    fontSize: width * 0.075,
    color: theme.colors.title,
    fontFamily: 'montserrat-bold',
  },

  description: {
    color: theme.colors.caption,
    fontSize: width * 0.04,
    marginTop: 5,
    fontFamily: 'montserrat-regular',
  },
});
