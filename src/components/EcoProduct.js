//import liraries
import React, { Component } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from "react-native";
import Icon from 'react-native-vector-icons/Ionicons';
import * as theme from '../../theme';

const { width, height } = Dimensions.get('window');

// create a component
class EcoProduct extends Component {
    render() {
        return (
            <TouchableOpacity>
                <View style={styles.productContainer}>
                  <View style={styles.productIcon}>
                    <Icon type="Ionicons" color={theme.colors.active} name="md-pricetag" size={20}/>
                  </View>
                  <View style={{flexDirection: 'column'}}>
                    <Text style={styles.productTitle}>{ this.props.product.name }</Text>
                    <Text style={styles.productDescription}>R$ { this.props.product.unit_price }/{this.props.product.metric}</Text>
                    <Text style={styles.productEstablishment}>{ this.props.product.establishment.name }</Text>
                  </View>
                </View>
            </TouchableOpacity>
        );
    }
}

// define your styles
const styles = StyleSheet.create({
    productContainer: {
        width: width / 2.4,
        flex: 1,
        flexDirection: 'row',
        paddingHorizontal: 7
    },
    productEstablishment: {
        color: '#B6B6B6',
        fontSize: 10
    },
    productIcon: {
      width: 20
    },
    productInfo: {
        flex: 1,
        paddingLeft: 10,
        paddingTop: 10
    },
    productTitle: {
        flex: 1,
        flexWrap: 'wrap',
        fontFamily: 'montserrat-bold',
        color: theme.colors.title,
        fontSize: 11
    },
    productDescription: {
        marginTop: 2,
        color: theme.colors.active,
        fontFamily: 'montserrat-regular',
        fontSize: 14
    }
});

//make this component available to the app
export default EcoProduct;
