import React from "react";
import Reflux from 'reflux';
import { View, Text, StyleSheet, TouchableOpacity, Modal, TouchableHighlight, Alert, ScrollView } from "react-native";
import { getStatusBarHeight } from 'react-native-iphone-x-helper';
import { AppLoading, Font } from 'expo';
import Icon from 'react-native-vector-icons/Ionicons';
import * as theme from '../../../theme';
import { Host } from '../../../Host';
import LottieView from "lottie-react-native";
import { HeaderContainer, Title, HeaderDescription, ColorfulTitle } from '../../components/Header/styles';
import DialogInput from 'react-native-dialog-input'
import UserStore from '../../stores/UserStore'
import ShoppingListStore from '../../stores/ShoppingListStore'
import { ShoppingListActions } from '../../stores/EcoActions'

export default class TabSpending extends Reflux.Component {

    constructor(props) {
        super(props)
        this.createShoppingList = this.createShoppingList.bind(this)
        this.stores = [UserStore, ShoppingListStore]
    }

    /*async componentDidMount() {
        await Font.loadAsync({
            'montserrat-regular': require('../../assets/fonts/Montserrat-Regular.ttf'),
            'montserrat-medium': require('../../assets/fonts/Montserrat-Medium.ttf'),
            'montserrat-semibold': require('../../assets/fonts/Montserrat-SemiBold.ttf'),
            'montserrat-bold': require('../../assets/fonts/Montserrat-Bold.ttf'),
        });
        this.setState({ fontLoaded: true });
    }*/

    componentDidMount() {
        if( this.animation ) {
            this.animation.play();    
        }
    }

    resetAnimation = () => {
        this.animation.reset();
        this.animation.play();
    };

    async createShoppingList(inputText) {
        if( inputText.length <= 0 ) {
            Alert.alert('O caso da lista inominável', 'Ora, ora. Alguém aqui esqueceu de inserir um nome para essa lista, não é?')
        } else {
            const list = await fetch(`${Host}shopping-lists/create`,{
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.state.accessToken}`
                },
                body: JSON.stringify({
                    title: inputText
                })
            }).then(result => result.json())
            .catch(err => console.log(err))
            ShoppingListActions.loadLists(this.state.accessToken)
            ShoppingListActions.hideDialog()
        }
    }

    loadShoppingLists() {
        let components = []
        if( this.state.shoppingLists.length > 0 ) {
            for( const c of this.state.shoppingLists ) {
                components.push(
                    <View key={c._id}>
                        <TouchableOpacity onPress={() => this.navigateToList(c._id)}>
                            <Text>{c.title}</Text>
                        </TouchableOpacity>
                    </View>
                )
            }
        }
        return components;
    }


    render() {
        return (
            <View style={styles.container}>
                <DialogInput isDialogVisible={this.state.showDialog}
                    title="Criar lista de compras"
                    message="Através das listas encontraremos os melhores preços para você. Como pretende chamar esta lista?"
                    hintInput="Ex.: Churrasco da sexta"
                    cancelText="Cancelar"
                    submitText="Criar"
                    closeDialog={() => {ShoppingListActions.hideDialog()}}
                    submitInput={this.createShoppingList}
                />
                <HeaderContainer>
                    <Title>Lista de <ColorfulTitle>compras</ColorfulTitle></Title>
                    <HeaderDescription>Crie e gerencie suas listas</HeaderDescription>
                </HeaderContainer>
                {
                    this.state.shoppingLists.length == 0 ?
                    <>
                    <View style={styles.animationContainer}>
                    <LottieView
                            ref={animation => {
                                this.animation = animation;
                            }}
                            style={{
                                width: 300,
                                height: 300,
                            }}
                            source={require('../../assets/animations/list-empty.json')}
                        />
                    </View>
                    <View style={{ alignItems: "center" }}>
                        <Text style={{ fontSize: 15, fontFamily: 'montserrat-semibold', color: theme.colors.secundary, marginBottom: 5 }}>
                            Vamos economizar!
                        </Text>
                        <Text style={{ textAlign: "center", fontSize: 13, fontFamily: 'montserrat-regular', color: theme.colors.caption }}>
                            Crie listas com produtos que você deseja comprar e compare todos os preços.
                        </Text>
                    </View>
                    </>                    
                    : 
                    <ScrollView style={styles.shoppingListContainer}>
                        {this.loadShoppingLists()}
                    </ScrollView>
                }
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF',
        flexDirection: 'column'
    },
    animationContainer: {
        alignSelf: "center",
        marginTop: 50
    },
    shoppingListContainer: {
        alignSelf: 'flex-start',
        flexDirection: 'column',
        position: 'relative',
        marginTop: 130,
        marginLeft: 20
    }
});