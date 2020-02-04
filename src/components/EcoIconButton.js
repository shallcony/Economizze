//import liraries
import React from "react";
import { TouchableOpacity, Text, StyleSheet, Dimensions, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

// create a component
export default class EcoIconButton extends React.Component {
	render() {
		return (
			<TouchableOpacity onPress={ this.props.onPress }>
				<LinearGradient
					colors={['#38F8D2', '#42E97B',]}
					start={[1, 0]}
					end={[0.2, 0]}
					style={styles.button}>
						<View style={styles.iconContainer}>
							<Icon color={this.props.iconColor} name={this.props.iconName} size={this.props.iconSize} style={styles.icon} />
						</View>
					<View style={{flex: 1}}>
						<Text style={styles.buttonTxt}>
							{ this.props.text }
						</Text>
					</View>
				</LinearGradient>
			</TouchableOpacity>
		);
	}
}

// define your styles
const styles = StyleSheet.create({
	button: {
		width: width - 40,
		height: width * 0.14,
		borderRadius: 100,
		alignItems: 'center',
		flexDirection: 'row-reverse'
	},
	iconContainer: {
		width: width * 0.09,
		height: width * 0.09,
		marginRight: 10,
		borderRadius: 18,
		backgroundColor: '#FFFFFF',
		justifyContent: 'center',
		alignItems: 'center',
		overflow: 'hidden'
	},
	buttonTxt: {
		color: '#FFFFFF',
		fontSize: 15,
		color: '#FFFFFF',
		fontFamily: 'montserrat-semibold',
		textAlign: 'center',
		marginLeft: 35,
	}
});