//import liraries
import React, { Component } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, ImageBackground } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons'
import * as theme from '../../theme';
import EcoRating from '../components/EcoRating';

const { width } = Dimensions.get('window');

// create a component
class EcoCard extends Component {
  render() {
    return (
      <TouchableOpacity activeOpacity={0.8} style={{ marginRight: 10 }}>
        <ImageBackground
          style={[styles.flex, styles.destination, styles.shadow]}
          imageStyle={{ borderRadius: theme.sizes.radius }}
          source={this.props.cardImage}
        >
          <View style={[styles.column, styles.destinationInfo, styles.shadow]}>
            <Text style={styles.cardTitle}>
              {this.props.title}
            </Text>
            <View style={[styles.row, { justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 5, marginBottom: 5 }]}>
              <Text style={{ color: theme.colors.caption, fontFamily: 'montserrat-regular', fontSize: 10, textTransform: 'capitalize' }}>
                {this.props.location}
              </Text>
              <Icon name="ios-arrow-forward" size={width * 0.04} color={theme.colors.caption} />
            </View>
            <View style={{ marginBottom: 40 }}>
              <EcoRating size={15} />
            </View>
          </View>
        </ImageBackground>
      </TouchableOpacity>
    );
  }
}

// define your styles
const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  column: {
    flexDirection: 'column'
  },
  row: {
    flexDirection: 'row'
  },
  destinations: {
    flex: 1,
    justifyContent: 'space-between',
  },
  destination: {
    width: width - 40,
    height: width * 0.45,
    paddingHorizontal: theme.sizes.padding,
    paddingVertical: theme.sizes.padding * 0.66,
    borderRadius: theme.sizes.radius,
    elevation: 8
  },
  cardTitle: {
    fontSize: width * 0.035,
    color: theme.colors.title,
    fontFamily: 'montserrat-bold',
    textTransform: 'capitalize'
  },
  destinationInfo: {
    position: 'absolute',
    borderRadius: theme.sizes.radius,
    paddingHorizontal: theme.sizes.padding,
    paddingVertical: theme.sizes.padding / 2,
    bottom: -theme.sizes.padding,
    right: theme.sizes.padding,
    left: theme.sizes.padding,
    backgroundColor: theme.colors.white,
  },
  shadow: {
    shadowColor: theme.colors.black,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  dots: {
    width: 10,
    height: 10,
    borderWidth: 2.5,
    borderRadius: 5,
    marginHorizontal: 6,
    backgroundColor: theme.colors.gray,
    borderColor: 'transparent',
  },
  activeDot: {
    width: 12.5,
    height: 12.5,
    borderRadius: 6.25,
    borderColor: theme.colors.active,
  }
});

//make this component available to the app
export default EcoCard;
