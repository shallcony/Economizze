import React, { Component } from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import { withNavigation } from 'react-navigation'
import { Button } from './styles';

class AddButton extends Component {

    constructor(props) {
        super(props);
        this.navigateToScan = this.navigateToScan.bind(this)
        this.navigateToShoppingListScan = this.navigateToShoppingListScan.bind(this)
        this.selectNavigation = this.selectNavigation.bind(this)
    }

    navigateToScan() {
        const { navigate } = this.props.navigation
        navigate('Scan'); //Uso aquela constante para mandar à página Registry 
    }

    navigateToShoppingListScan() {
        const { navigate } = this.props.navigation
        navigate('DetectFood')
        console.log('Finalizou função')
    }

    selectNavigation() {
        switch(this.props.navigation.state.index) {
            //Tela de lista de compras
            case 3:
                this.navigateToShoppingListScan()
            break
            default:
                this.navigateToScan()
        }
    }

    render() {

        return (
            <Button onPress={this.selectNavigation} activeOpacity={0.6}>
                <Icon name="md-qr-scanner" size={22} color="#FFF" />
            </Button>
        );
    }
}

export default withNavigation(AddButton)