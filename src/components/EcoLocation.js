import React, { Component } from 'react'
import { AppLoading } from 'expo';
import * as Font from 'expo-font';
import { Text, StyleSheet, View, TouchableOpacity } from 'react-native'
import Icon from 'react-native-vector-icons/Ionicons';
import Reflux from 'reflux'
import UserStore from '../stores/UserStore'
import * as theme from '../../theme'
import { getGeoLocation } from '../services/GeoLocation'

export default class EcoLocation extends Reflux.Component {

  constructor(props) {
    super(props);
    this.state = {
      fontLoaded: false
    };
    this.store = UserStore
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

  render() {
    if (this.state.fontLoaded) {
      return (
        <TouchableOpacity activeOpacity={0.6} style={{ alignSelf: 'center', alignItems: 'center', marginBottom: 15 }}>
          <Text style={{ color: theme.colors.caption, marginBottom: 2, fontSize: 12, fontFamily: 'montserrat-regular' }}>Sua localização</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ color: theme.colors.active, fontFamily: 'montserrat-regular', paddingRight: 5, fontSize: 11 }}>
              {this.state.humanLocation}
            </Text>
            <TouchableOpacity onPress={getGeoLocation}>
              <Icon type="Ionicons" color={theme.colors.active} name="md-sync" size={20} />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      )
    } else
      return (
        <AppLoading />
      )
  }

}

const styles = StyleSheet.create({

});