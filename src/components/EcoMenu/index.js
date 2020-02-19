import React, { Component } from 'react';
import * as theme from '../../../theme';

import {
    Menu, MenuItem, MenuContent, MenuDescription, MenuTitle
} from './styles';

import Icon from 'react-native-vector-icons/Ionicons';

export default class EcoMenu extends Component {

    render() {
        return (
            <Menu onPress={this.props.onPress} activeOpacity={0.6}>
                <MenuItem>
                    <MenuContent>
                        <MenuTitle>{this.props.title}</MenuTitle>
                        <MenuDescription>{this.props.MenuDescription}</MenuDescription>
                    </MenuContent>
                    <Icon name="ios-arrow-forward" size={16} color={theme.colors.caption} />
                </MenuItem>
            </Menu>
        );
    }
}