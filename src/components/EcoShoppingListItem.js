import React from 'react'
import Reflux from 'reflux'
import { TouchableOpacity, View, Text, StyleSheet, Dimensions, ActivityIndicator } from 'react-native'
import Icon from 'react-native-vector-icons/Ionicons'
import * as theme from './../../theme'
import { Host } from '../../Host'
import UserStore from '../stores/UserStore'
import { FlatList } from 'react-native-gesture-handler'
import { SmallBadge } from './../appearance/styles'

const { width } = Dimensions.get('window')

export default class EcoShoppingListItem extends Reflux.Component {

    constructor(props) {
        super(props)
        this.state = {
            loading: true,
            products: null
        }
        this.store = UserStore
    }

    async componentDidMount() {
        const location = this.state.user.last_location
        console.log(this.state.accessToken)
        await fetch(`${Host}products/better-price/?name=${this.props.item.name}&latitude=${location[1]}&longitude=${location[0]}`, {
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                Authorization: `Bearer ${this.state.accessToken}`
            },
        })
        .then(r => r.json())
        .then(_products => {
            this.setState({
                products: _products,
                loading: false
            })
        })
        .catch(err => {
            console.log(err)
            this.setState({
                products: [],
                loading: false
            })
        })
    }

    render() {
        let priceText = ''
        if( this.state.loading ) {
            priceText = 'Buscando preços...'
        }
        if( this.state.products ) {
            if( this.state.products.length == 0 ) {
                priceText = 'Não encontramos este produto'
            }
        }
        return (
            <TouchableOpacity onPress={ () => {
                console.log('procurar preço individual!')
            }}>
                <View style={{flexDirection: 'column'}}>
                    <View style={styles.listItem}>
                        <View style={{marginRight: 9, paddingVertical: 10, width: 20}}>
                            {
                                this.state.loading ? <ActivityIndicator color={theme.colors.active} size="small" /> :
                                <Icon color={theme.colors.gray} name="md-pricetag" size={ width * 0.06 }/>
                            }
                        </View>
                        <View>
                            <Text style={styles.listItemTitle}>
                                {this.props.item.name}
                            </Text>
                            {
                                this.state.products == null || this.state.products.length == 0 ?
                                    <Text style={styles.listItemOptions}>
                                        {priceText}
                                    </Text>
                                :
                                    <View>
                                        <FlatList
                                            horizontal={true}
                                            showsHorizontalScrollIndicator={false}
                                            data={this.state.products}
                                            renderItem={
                                                ({item}) => <View style={{flexDirection: 'row'}}>

                                                                <Text style={SmallBadge}>
                                                                    { item.establishment? `${item.establishment.name.split(' ')[0]} `:'?'}
                                                                    R$ {item.unit_price}/{item.metric}
                                                                </Text>
                                                            </View>
                                            }
                                            keyExtractor={item => item._id}
                                        />
                                    </View>
                            }

                        </View>
                    </View>
                </View>
            </TouchableOpacity>
        )
    }

}

const styles = StyleSheet.create({
    listItemOptions: {
        color: theme.colors.caption,
        fontFamily: 'montserrat-regular',
        fontSize: 12
    },
    listItemTitle: {
        textTransform: 'capitalize',
        color: theme.colors.active,
        fontFamily: 'montserrat-regular'
    },
    listItem: {
        flexDirection: 'row',
        height: 70,
        marginBottom: 10,
        borderRadius: 6,
        borderColor: 'gray',
        borderWidth: 0.17,
        paddingVertical: 13,
        paddingHorizontal: 15,
        width: width - 40
    }
})
