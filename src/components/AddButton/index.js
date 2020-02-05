import React, { Component } from 'react';
import Icon from 'react-native-vector-icons/Ionicons';

import { Button } from './styles';

export default class AddButton extends Component {

    constructor(props) {
        super(props);
        this.navigateToScan = this.navigateToScan.bind(this);
    }

    navigateToScan() {
        const { navigate } = this.props.navigation;
        navigate('Scan'); //Uso aquela constante para mandar à página Registry 
    }

    render() {

        return (
            <Button onPress={this.navigateToScan} activeOpacity={0.6}>
                <Icon name="md-qr-scanner" size={22} color="#FFF" />
            </Button>
        );
    }
}