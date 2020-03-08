import React from 'react'
import { StyleSheet, Animated } from 'react-native'
import { Item, Input, Label } from 'native-base'
import * as theme from '../../theme';

export default class EcoInput extends React.Component {

  render() {
    return (
      <Item 
        floatingLabel style={styles.inputStyle}>
        <Label style={{ color: theme.colors.caption, marginTop: -2 }}>{this.props.text}</Label>
        <Input {...this.props}
          style={{ color: theme.colors.title, fontFamily: 'spartan-semibold' }} />
      </Item>
    );
  }

}

const styles = StyleSheet.create({
  inputStyle: {
    borderColor: theme.colors.gray,
  }
})