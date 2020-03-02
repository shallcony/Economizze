import React from 'react'
import Reflux from 'reflux'
import { Dimensions, StyleSheet, View, FlatList, SafeAreaView, TouchableOpacity } from 'react-native'
import { HeaderContainer, Title, ColorfulTitle } from '../components/Header/styles'
import UserStore from '../stores/UserStore'
import { ActivityIndicator } from 'react-native'
import * as theme from '../../theme'
import { Host } from '../../Host'
import Icon from 'react-native-vector-icons/Ionicons'
import EcoShoppingListItem from '../components/EcoShoppingListItem'
import DialogInput from 'react-native-dialog-input'

const { width } = Dimensions.get('window')

export default class ShoppingListScreen extends Reflux.Component{
    
    constructor(props) {
        super(props)
        this.addItem = this.addItem.bind(this)
        this.state = {
            items: null,
            showDialog: false,
            loading: false
        }
        this.store = UserStore
    }

    async componentDidMount() {
        const id = this.props.navigation.state.params.listId
        fetch(`${Host}shopping-list-products/${id}`, {
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.state.accessToken}`
            }
        }).then(r => r.json())
        .then(json => {
            this.setState({
                items: json
            })
        })
        .catch(err => {
            console.log(err)
            this.setState({
                items: []
            })
        })
    }

    async addItem(_name) {
        this.setState({
            loading: true,
            showDialog: false,
        })
        const listId = this.props.navigation.state.params.listId
        await fetch(`${Host}shopping-list-products/create`, {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.state.accessToken}`,
            },
            body: JSON.stringify({
                name: _name,
                shoppingList: listId
            })
        })
        .then(r => r.json())
        .then(json => {
            let _items = this.state.items
            _items.push(json)
            this.setState({
                items: _items,
                loading: false
            })
        })
        .catch(err => {
            console.log(err)
            this.setState({
                showDialog: false,
                loading: false
            })
        })
    }

    render() {
        return (
            <SafeAreaView style={styles.container}>
                <DialogInput isDialogVisible={this.state.showDialog}
                    title="Adicionar novo item"
                    message="Fala pra gente qual o nome deste produto"
                    hintInput="Ex.: Maçã"
                    cancelText="Cancelar"
                    submitText="Adicionar"
                    closeDialog={() => {this.setState({showDialog: false})}}
                    submitInput={this.addItem}
                />
                <HeaderContainer>
                    <Title>Lista: <ColorfulTitle>{this.props.navigation.state.params.title}</ColorfulTitle></Title>
                </HeaderContainer>
                <View style={{marginTop: 100}}>
                {
                    this.state.items === null || this.state.loading ? <ActivityIndicator size="large" color={theme.colors.active}/> :
                    <FlatList
                        style={styles.shoppingListContainer}
                        data={this.state.items}
                        renderItem={({ item }) => (
                            <EcoShoppingListItem item={item}/>
                        )}
                        keyExtractor={item => item._id}
                    />
                }
                </View>
                <TouchableOpacity style={styles.floatButton} onPress={() => this.setState({ showDialog: true })}>
                    <View>
                        <Icon style={{alignSelf: 'center'}} name="md-add" size={ width * 0.08 } />
                    </View>
                </TouchableOpacity>                
            </SafeAreaView>
        )
    }

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF',
        flexDirection: 'column',
    },
    shoppingListContainer: {
        alignSelf: 'flex-start',
        flexDirection: 'column',
        position: 'relative',
        marginLeft: 20
    },
    floatButton: {
        backgroundColor: theme.colors.active,
        height: 70, 
        width: 70, 
        position: 'absolute',
        left: width - 90,
        bottom: 30,
        justifyContent: 'center',
        borderRadius: 50
    }
})