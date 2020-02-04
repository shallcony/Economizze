//import liraries
import React, { Component } from 'react';
import { AppLoading, Font } from 'expo';
import { StyleSheet } from 'react-native';
import { Item, Input, } from 'native-base';
import Icon from 'react-native-vector-icons/Ionicons';
import * as theme from '../../theme';

// create a component
class EcoSearch extends Component {
  render() {
    return (
        <Item style={{backgroundColor: "#F5F5F5", borderColor: '#F1F1F1', borderRadius: 5, height: 45, paddingHorizontal: 5}} >
          <Icon active name='ios-search' color={theme.colors.secundary} size={22} />
          <Input style={styles.search} placeholderTextColor={"#839CA2"} placeholder={this.props.placeholder}/>
          <Icon onPress={this.props.onPress} type="Ionicons" active name='ios-barcode' color={theme.colors.secundary} size={22} />
        </Item>
    );
  }
}

// define your styles
const styles = StyleSheet.create({
  search: {
    fontFamily: 'montserrat-regular',
    fontSize: 16,
    color: theme.colors.title,
  },
});

//make this component available to the app
export default EcoSearch;
