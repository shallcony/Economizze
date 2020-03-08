import React from 'react'
import { Animated, StyleSheet } from 'react-native'
import { Item, Input, Icon, Label } from 'native-base'
import * as theme from '../../theme';

export default class EcoInputPassword extends React.Component {

  constructor(props) {
    super(props)
    this._animatedIsFocused = new Animated.Value(0);
  }

  state = {
    isFocused: false,
    icon: "eye-off",
    password: true,
  };

  handleFocus = () => this.setState({ isFocused: true });
  handleBlur = () => this.setState({ isFocused: false });

  componentDidUpdate() {
    Animated.timing(this._animatedIsFocused, {
      toValue: this.state.isFocused ? 1 : 0,
      duration: 300,
    }).start();
  }

  _changeIcon() {
    this.setState(prevState => ({
      icon: prevState.icon === 'eye' ? 'eye-off' : 'eye',
      password: !prevState.password
    }));
  }

  render() {
    return (
      <Item floatingLabel style={styles.inputStyle}>
        <Label style={{ color: theme.colors.caption, marginTop: -2 }}>{this.props.text}</Label>
        <Input {...this.props} style={{ color: theme.colors.title, fontFamily: 'spartan-semibold' }} />
        <Icon style={{ color: theme.colors.caption }} name={this.state.icon} onPress={() => this._changeIcon()} />
      </Item>
    );
  }

}

const styles = StyleSheet.create({
  inputStyle: {
    borderColor: theme.colors.gray,
  }
})