//import liraries
import React, { Component } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import * as theme from '../../theme';

// create a component
class BackButton extends Component {
	render() {
		return (
			<TouchableOpacity onPress={ this.props.onPress }>
				<Icon name="md-arrow-round-back" color={theme.colors.title} size={24} style={{ paddingLeft: 20 }} />
	    	</TouchableOpacity>
		);
	}
}

// define your styles
const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
		backgroundColor: '#2c3e50',
	},
});

//make this component available to the app
export default BackButton;
