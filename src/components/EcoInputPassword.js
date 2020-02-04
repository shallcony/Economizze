import React from 'react'
import { TextInput, StyleSheet, Animated } from 'react-native'
import { Container, Header, Content, Item, Input, Icon, Label } from 'native-base'
import * as theme from '../../theme';

export default class EcoInputPassword extends React.Component {

    constructor(props){
        super(props)
    }

    state = {
      isFocused: false,
      icon: "eye-off",
      password: true,
  };

  handleFocus = () => this.setState({ isFocused: true });
  handleBlur = () => this.setState({ isFocused: false });

  componentWillMount() {
    this._animatedIsFocused = new Animated.Value(0);
  }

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

    render(){
      const inputStyle = {
        borderBottomColor: this._animatedIsFocused.interpolate({
          inputRange: [0, 1],
          outputRange: [theme.colors.gray, '#D0D5DF'],
        }),
        borderBottomWidth: this._animatedIsFocused.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 1.8],
        }),
      };
        return (
          <Item floatingLabel style={inputStyle}>
            <Label style={{color: theme.colors.caption, marginTop: -2}}>{this.props.text}</Label>
            <Input onFocus={this.handleFocus} onBlur={this.handleBlur} secureTextEntry={this.state.password} style={{color: theme.colors.title, fontFamily: 'montserrat-semibold'}} />
            <Icon style={{color: theme.colors.caption}} name={this.state.icon} onPress={() => this._changeIcon()} />
          </Item>
        );
    }    

}

const styles = StyleSheet.create({

})