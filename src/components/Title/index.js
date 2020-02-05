import React, { Component } from 'react';
import {
    Container, MenuTitle, MenuTitleBg
} from './styles';

export default class Title extends Component {
    render() {
        return (
            <Container>
                <MenuTitle >{this.props.MenuTitle}</MenuTitle>
                <MenuTitleBg />
            </Container>
        );
    }
}