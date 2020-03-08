//import liraries
import React from "react";
import { TouchableOpacity, Text, StyleSheet, Dimensions, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemeColors } from "react-navigation";
import * as theme from '../../theme';

const { width, height } = Dimensions.get('window');

// create a component
export default class EcoButton extends React.Component {
	render() {
		return (
			<TouchableOpacity onPress={this.props.onPress}>
				<LinearGradient
					colors={['#38F8D2', '#6DFF9F',]}
					start={[1, 0]}
					end={[0.2, 0]}
					style={styles.button}>
					<View style={{ flex: 1 }}>
						<Text style={styles.buttonTxt}>
							{this.props.text}
						</Text>
					</View>
				</LinearGradient>
				{/*<View style={styles.button}>
				<View style={{ flex: 1 }}>
						<Text style={styles.buttonTxt}>
							{this.props.text}
						</Text>
					</View>
			</View>*/}
				</TouchableOpacity>
		);
	}
}
/**
 * 
 */
// define your styles
const styles = StyleSheet.create({
	button: {
		width: width - 40,
		height: width * 0.14,
		borderRadius: 100,
		alignItems: 'center',
		flexDirection: 'row-reverse',
		backgroundColor: theme.colors.active
	},
	buttonTxt: {
		color: '#FFFFFF',
		fontSize: 15,
		color: '#FFFFFF',
		fontFamily: 'spartan-semibold',
		textAlign: 'center',
	}
});
