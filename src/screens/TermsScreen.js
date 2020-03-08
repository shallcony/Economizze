import React from 'react'
import { AppLoading } from 'expo'
import * as Font from 'expo-font'
import { StyleSheet, View, Text, Dimensions, Platform, ScrollView, } from 'react-native'
import BackButton from '../components/BackButton'
import * as theme from '../../theme'

const { width, height } = Dimensions.get('window');

export default class AccountScreen extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      fontLoaded: false,
    }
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
    headerLeft: () => (
      <BackButton color={theme.colors.title} onPress={() => navigation.goBack(null)} />
    ),
  });

  render() {
    if (this.state.fontLoaded) {
      return (
        <View style={styles.container}>
          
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
    paddingHorizontal: 20,
    alignContent: 'center'
  },
});
