import React from 'react';
import Reflux from 'reflux';
import Icon from 'react-native-vector-icons/Ionicons';
import { withNavigation } from 'react-navigation'
import { Button } from './styles';
import ShoppingListStore from '../../stores/ShoppingListStore'
import { ShoppingListActions } from '../../stores/EcoActions'

class AddButton extends Reflux.Component {

    constructor(props) {
        super(props);
        this.navigateToScan = this.navigateToScan.bind(this)
        this.navigateToShoppingListScan = this.navigateToShoppingListScan.bind(this)
        this.selectNavigation = this.selectNavigation.bind(this)
        this.store = ShoppingListStore
    }

    navigateToScan() {
        const { navigate } = this.props.navigation
        navigate('Scan'); //Uso aquela constante para mandar à página Registry 
    }

    navigateToShoppingListScan() {
        const { navigate } = this.props.navigation
        navigate('DetectFood')
    }

    selectNavigation() {
        switch(this.props.navigation.state.index) {
            //Tela de lista de compras
            case 3: 
                //Página de detecção de produto
                //this.navigateToShoppingListScan()
                ShoppingListActions.showDialog()
            break
            /*default:
                this.navigateToScan()
                */
        }
    }

    render() {
        return (
            <Button onPress={this.selectNavigation} activeOpacity={0.6}>
                {
                    this.props.navigation.state.index == 3 ? 
                    <Icon name="md-add" size={22} color="#FFF" /> : <Icon name="md-qr-scanner" size={22} color="#FFF" />
                }
            </Button>
        )
    }
}

export default withNavigation(AddButton)