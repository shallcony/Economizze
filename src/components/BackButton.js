//import liraries
import React, { Component } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import * as theme from '../../theme';

class BackButton extends Component {
	render() {
		return (
			<TouchableOpacity onPress={this.props.onPress}>
				<Icon name="md-arrow-round-back" color={theme.colors.title} size={24} style={{ paddingLeft: 20 }} />
			</TouchableOpacity>
		);
	}
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
		backgroundColor: theme.colors.title,
	},
});

export default BackButton;
