import React from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { Text, Icon } from 'native-base';
import { LinearGradient } from 'expo';
import * as theme from '../../theme';
import StarRating from 'react-native-star-rating';

export default class EcoRating extends React.Component{

	constructor(props) {
		super(props);
		this.state = {
		  starCount: 3.5
		};
	  }
	
	  onStarRatingPress(rating) {
		this.setState({
		  starCount: rating
		});
	  }

	render(){
		return(
			<View style={{flexDirection: 'row'}}>
				<StarRating
					disabled={false}
					starSize={this.props.size}
					emptyStarColor={theme.colors.caption}
					fullStarColor={theme.colors.active}
					maxStars={5}
					rating={this.state.starCount}
					selectedStar={(rating) => this.onStarRatingPress(rating)}
				/>
				<Text style={{margin: -2, paddingLeft: 8, color: theme.colors.caption, fontSize: 14, fontWeight: 'bold'}}>{this.state.starCount}</Text>
			</View> 
		)
	}

}

const styles = StyleSheet.create({
    icon: {
    flex: 1,
    alignItems: 'center',
		justifyContent: 'center',
    }
});