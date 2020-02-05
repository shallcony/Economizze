import React, { Component } from 'react';

import {
    Container, Card, CardTitle, CardDescription, CardContent, CardButton, CardButtonText
} from './styles';

export default class ContributionCard extends Component {
    render() {
        return (
            <Container>
                <Card>
                    <CardContent>
                        <CardTitle>Torne-se um contribuidor</CardTitle>
                        <CardDescription>Ajude o economize a manter os preços atualizados para milhares de pessoas.</CardDescription>
                    </CardContent>
                    <CardButton activeOpacity={0.6}>
                        <CardButtonText onPress={this.props.onPress}>Enviar Nota</CardButtonText>
                    </CardButton>
                </Card>
            </Container>
        );
    }
}