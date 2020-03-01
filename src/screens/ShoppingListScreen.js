import React from 'react'
import Reflux from 'reflux'
import { Dimensions, StyleSheet, View, FlatList, TouchableOpacity, Text } from 'react-native'
import Icon from 'react-native-vector-icons/Ionicons'
import { HeaderContainer, Title, ColorfulTitle } from '../components/Header/styles'
import UserStore from '../stores/UserStore'
import { ActivityIndicator } from 'react-native'
import * as theme from '../../theme'
import { Host } from '../../Host'

const {width} = Dimensions.get('window')

export default class ShoppingListScreen extends Reflux.Component{
    
    constructor(props) {
        super(props)
        this.state = {
            items: null
        }
        this.store = UserStore
    }

    async componentDidMount() {
        const id = this.props.navigation.state.params.listId
        const items = await fetch(`${Host}shopping-list-products/${id}`, {
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.state.accessToken}`
            }
        }).then(r => r.json())
        .catch(err => console.log(err))
        if( items !== null && items !== undefined ) {
            this.setState({
                items: items
            })
        } else {
            this.setState({
                items: []
            })
        }

    }

    render() {
        return (
            <View style={{flex: 1, flexDirection: 'column'}}>
                <HeaderContainer>
                    <Title>Lista: <ColorfulTitle>{this.props.navigation.state.params.title}</ColorfulTitle></Title>
                </HeaderContainer>
                <View style={{marginTop: 100}}>
                {
                    this.state.items == null ? <ActivityIndicator size="large" color={theme.colors.active}/> :
                    <FlatList 
                        style={styles.shoppingListContainer}
                        data={this.state.items}
                        renderItem={({item}) => 
                            
                            <TouchableOpacity onPress={ () => {
                                console.log('procurar preço individual!')
                            }}>
                                <View style={styles.listItem}>
                                    <Icon color={theme.colors.gray} style={{marginRight: 9}} name="md-pricetag" size={ width * 0.06 }/>
                                    <Text style={{textTransform: 'capitalize', color: theme.colors.caption, fontFamily: 'montserrat-regular'}}>{item.name}</Text>
                                </View>
                            </TouchableOpacity>
                        }
                        keyExtractor={item => item._id}
                    />
                }
                </View>
            </View>
        )
    }

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF',
        flexDirection: 'column'
    },
    shoppingListContainer: {
        alignSelf: 'flex-start',
        flexDirection: 'column',
        position: 'relative',
        marginLeft: 20
    },
    listItem: {
        flexDirection: 'row',
        height: 60,
        marginBottom: 10,
        borderRadius: 6,
        borderColor: 'gray',
        borderWidth: 0.17,
        paddingVertical: 19,
        paddingHorizontal: 15,
        width: width - 40
    }
})