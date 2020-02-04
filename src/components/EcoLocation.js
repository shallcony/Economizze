import React, { Component } from 'react'
import { AppLoading } from 'expo';
import * as Font from 'expo-font';
import { Animated, Text, StyleSheet, View, ScrollView, FlatList, Image, ImageBackground, Dimensions, TouchableOpacity } from 'react-native'
import Icon from 'react-native-vector-icons/Ionicons';

import * as theme from '../../theme';

export default class EcoLocation extends React.Component {

    constructor(props){
        super(props);
        this.state = {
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

    render(){
      if(this.state.fontLoaded){
        return (
          <TouchableOpacity activeOpacity={0.6} style={{alignSelf: 'center', alignItems: 'center'}}>
            <Text style={{color: theme.colors.caption, marginBottom: 2, fontSize:13, fontFamily: 'montserrat-regular'}}>Seu endereço</Text>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={{color: theme.colors.active, fontFamily: 'montserrat-regular', paddingRight: 5,}}>Colinas de pituaçu</Text>
              <Icon type="Ionicons" color={theme.colors.active} name="md-arrow-dropdown" size={20} />
            </View>
          </TouchableOpacity>
        )
      }else      
      return(
        <AppLoading/>
      )
    }

}

const styles = StyleSheet.create({

  });