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
                <View style={{flexDirection: 'row', alignItems: 'center', flex: 1,}}>
                    <Image resizeMode="center" style={{width: 50, height: 50}} source={this.props.source}/>
                    <View style={{marginLeft: 12,}}>
                        <Text style={{ fontSize: 14, fontFamily: 'spartan-medium', color: theme.colors.title, flexWrap: 'wrap'}}>{this.props.title}</Text>
                        <Text style={{ fontSize: 12, fontFamily: 'spartan-regular', color: theme.colors.caption}}>{this.props.category}</Text>
                    </View>
                    <Text style={{ fontSize: 12, fontFamily: 'spartan-semibold', color: theme.colors.title,}}>R$9,75</Text>
                </View>
                </View>
            </TouchableOpacity>
        );
    }
}

// define your styles
const styles = StyleSheet.create({
    productContainer: {
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        borderBottomColor: theme.colors.gray, 
        borderBottomWidth: 1, 
        paddingBottom: 15, 
        marginTop: 15,
        backgroundColor: '#fff'
    }
});

//make this component available to the app
export default EcoProduct;
