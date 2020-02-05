import React, { Component } from 'react';

import { HeaderContainer, Title, HeaderDescription, ColorfulTitle } from './styles';

export default class Header extends Component {
    render() {
        return (
            <HeaderContainer>
                <Title>Lista de <ColorfulTitle>compras</ColorfulTitle></Title>
                <HeaderDescription>Crie e gerencie suas listas</HeaderDescription>
            </HeaderContainer>
        );
    }
}