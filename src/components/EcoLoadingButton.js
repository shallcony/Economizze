import React, { PureComponent } from 'react';
import { View } from 'react-native';
import AnimateLoadingButton from 'react-native-animate-loading-button';

export default class EcoLoadingButton extends PureComponent {

  render() {
    return (
      <View style={{backgroundColor: 'rgb(255,255,255)', justifyContent: 'center' }}>
		<AnimateLoadingButton
			ref={c => (this.loadingButton = c)}
			width={300}
			height={50}
			title="BUTTON"
			titleFontSize={16}
			titleColor="rgb(255,255,255)"
			backgroundColor="rgb(29,18,121)"
			borderRadius={4}
			onPress={this.props.onPress}
		/>
      </View>
    );
  }
}