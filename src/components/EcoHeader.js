//import liraries
import React, { Component } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import * as theme from '../../theme';

const { height, width } = Dimensions.get('window');

// create a component
class EcoHeader extends Component {
    render() {
        return (
            <View style={styles.header}>
                <TouchableOpacity onPress={this.props.iconPress}>
                    <Icon name={this.props.leftIcon} color={this.props.leftColor} size={this.props.leftSize} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{this.props.headerTitle}</Text>
                <Icon name={this.props.rightIcon} color={this.props.rightColor} size={this.props.rightSize} />
            </View>
        );
    }
}

// define your styles
const styles = StyleSheet.create({
    header: {
        backgroundColor: "#FFFFFF",
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: width,
        height: 80,
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
        alignItems: 'flex-end',
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.20,
        shadowRadius: 1.41,
        
    },
    headerTitle: {
        fontSize: 15,
        fontFamily: 'montserrat-semibold',
        color: theme.colors.title,
    },
});

//make this component available to the app
export default EcoHeader;
