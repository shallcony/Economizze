import React from 'react'
import { StyleSheet, Animated } from 'react-native'
import { Container, Header, Content, Item, Input, Icon, Label } from 'native-base'
import * as theme from '../../theme';

export default class EcoInput extends React.Component {

  constructor(props) {
    super(props)
    this._animatedIsFocused = new Animated.Value(0);
  }

  state = {
    isFocused: false,
  };

  handleFocus = () => this.setState({ isFocused: true });
  handleBlur = () => this.setState({ isFocused: false });

  componentDidUpdate() {
    Animated.spring(this._animatedIsFocused, {
      toValue: this.state.isFocused ? 1 : 0,
      duration: 300,
    }).start();
  }

  render() {
    const inputStyle = {
      /*borderBottomColor: this._animatedIsFocused.interpolate({
        inputRange: [0, 1],
        outputRange: [theme.colors.gray, '#D0D5DF'],
      }),
      /*borderBottomWidth: this._animatedIsFocused.interpolate({
        inputRange: [0, 1],
        outputRange: [1, 1.8],
      }),*/
    };
    return (
      <Item floatingLabel style={inputStyle}>
        <Label style={{ color: theme.colors.caption, marginTop: -2 }}>{this.props.text}</Label>
        <Input onFocus={this.handleFocus} 
          autoCompleteType={this.props.autoCompleteType} 
          keyboardType={this.props.keyboardType}
          textContentType={this.props.textContentType}
          autoCapitalize={this.props.autoCapitalize}
          onBlur={this.handleBlur} 
          editable={this.props.editable}
          onChangeText={this.props.onChangeText} 
          pointerEvents={this.props.pointerEvents}
          onTouchStart={this.props.onTouchStart}
          value={this.props.value}
          style={{ color: theme.colors.title, fontFamily: 'montserrat-semibold' }} />
      </Item>
    );
  }

}

const styles = StyleSheet.create({
  InputEmail: {
    borderWidth: 1,
    borderColor: '#F1F1F1',
    fontSize: 12,
    marginBottom: 15,
    height: 45,
  }
})