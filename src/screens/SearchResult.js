import React from 'react'
import Reflux from 'reflux'
import { View, ActivityIndicator, Text } from 'react-native'
import { centerOnScreen } from '../appearance/styles'
import UserStore from './../stores/UserStore'
import SearchStore from './../stores/SearchStore'
import * as theme from '../../theme'

export default class SearchResult extends Reflux.Component {

    constructor(props) {
        super(props)
        this.state = {
            results: null
        }
        this.stores = [UserStore, SearchStore]
    }

    componentDidMount() {

    }

    render() {
        if( this.state.results === null ) {
            return (
                <View style={centerOnScreen}>
                    <ActivityIndicator size="large" color={theme.colors.active} />
                </View>
            )
        }
        if( this.state.results.length ) {
            return (
                <View style={centerOnScreen}>
                    <Text>
                        Não encontramos nada associado a { this.state.categories.join(', ') } 
                        { this.state.text.length > 0 ? '' : `ou ${this.state.text}` }
                    </Text>
                </View>
            )
        }
        return (
            <View>
                
            </View>
        )
    }

}