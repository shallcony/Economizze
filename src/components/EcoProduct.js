//import liraries
import React, { Component } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from "react-native";
import * as theme from '../../theme';

const { width, height } = Dimensions.get('window');

// create a component
class EcoProduct extends Component {
    render() {
        return (
            <TouchableOpacity>
                <View style={styles.productContainer}>
                    <View style={{ flex: 2 }}>
                        <Image source={this.props.imageUri}
                            style={{ flex: 1, width: null, height: null, resizeMode: 'center' }}
                        />
                    </View>
                    <View style={styles.productInfo}>
                        <Text style={styles.productTitle}>{this.props.title}</Text>
                        <Text style={styles.productDescription}>{this.props.description}</Text>
                    </View>
                </View>
            </TouchableOpacity>
        );
    }
}

// define your styles
const styles = StyleSheet.create({
    productContainer: {
        width: width / 2.5,
        height: 200, marginLeft: 20, 
        borderRadius: 12, 
        overflow: 'hidden',   
    },
    productInfo: {
        flex: 1,
        paddingLeft: 10, 
        paddingTop: 10
    },
    productTitle: {
        fontFamily: 'montserrat-bold',
        color: theme.colors.title,
        fontSize: 14
    },
    productDescription: {
        marginTop: 2,
        color: '#B6B6B6', 
        fontFamily: 'montserrat-regular', 
        fontSize: 14
    }
});

//make this component available to the app
export default EcoProduct;
